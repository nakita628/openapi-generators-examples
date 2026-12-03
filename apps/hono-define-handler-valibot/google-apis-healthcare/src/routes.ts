import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ImageConfigSchema = v.pipe(
  v.partial(
    v.object({
      additionalInfoTypes: v.pipe(
        v.array(v.string()),
        v.description(
          'Additional InfoTypes to redact in the images in addition to those used by `text_redaction_mode`. Can only be used when `text_redaction_mode` is set to `REDACT_SENSITIVE_TEXT`, `REDACT_SENSITIVE_TEXT_CLEAN_DESCRIPTORS` or `TEXT_REDACTION_MODE_UNSPECIFIED`.',
        ),
      ),
      excludeInfoTypes: v.pipe(
        v.array(v.string()),
        v.description(
          'InfoTypes to skip redacting, overriding those used by `text_redaction_mode`. Can only be used when `text_redaction_mode` is set to `REDACT_SENSITIVE_TEXT` or `REDACT_SENSITIVE_TEXT_CLEAN_DESCRIPTORS`.',
        ),
      ),
      textRedactionMode: v.pipe(
        v.picklist([
          'TEXT_REDACTION_MODE_UNSPECIFIED',
          'REDACT_ALL_TEXT',
          'REDACT_SENSITIVE_TEXT',
          'REDACT_NO_TEXT',
          'REDACT_SENSITIVE_TEXT_CLEAN_DESCRIPTORS',
        ]),
        v.description('Determines how to redact text from image.'),
      ),
    }),
  ),
  v.description('Specifies how to handle de-identification of image pixels.'),
)

export type ImageConfig = v.InferOutput<typeof ImageConfigSchema>

export const CleanTextTagSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Inspect text and transform sensitive text. Configurable using `TextConfig`. Supported [Value Representations] (http://dicom.nema.org/medical/dicom/2018e/output/chtml/part05/sect_6.2.html#table_6.2-1): AE, LO, LT, PN, SH, ST, UC, UT, DA, DT, AS',
  ),
)

export type CleanTextTag = v.InferOutput<typeof CleanTextTagSchema>

export const DeleteTagSchema = v.pipe(v.partial(v.object({})), v.description('Delete tag.'))

export type DeleteTag = v.InferOutput<typeof DeleteTagSchema>

export const KeepTagSchema = v.pipe(v.partial(v.object({})), v.description('Keep tag unchanged.'))

export type KeepTag = v.InferOutput<typeof KeepTagSchema>

export const RecurseTagSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Recursively apply DICOM de-id to tags nested in a sequence. Supported [Value Representation] (http://dicom.nema.org/medical/dicom/2018e/output/chtml/part05/sect_6.2.html#table_6.2-1): SQ',
  ),
)

export type RecurseTag = v.InferOutput<typeof RecurseTagSchema>

export const RegenUidTagSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Replace UID with a new generated UID. Supported [Value Representation] (http://dicom.nema.org/medical/dicom/2018e/output/chtml/part05/sect_6.2.html#table_6.2-1): UI',
  ),
)

export type RegenUidTag = v.InferOutput<typeof RegenUidTagSchema>

export const RemoveTagSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Replace with empty tag.'),
)

export type RemoveTag = v.InferOutput<typeof RemoveTagSchema>

export const ResetTagSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Reset tag to a placeholder value.'),
)

export type ResetTag = v.InferOutput<typeof ResetTagSchema>

export const ActionSchema = v.pipe(
  v.partial(
    v.object({
      cleanImageTag: v.pipe(
        ImageConfigSchema,
        v.description(
          "Inspect image and transform sensitive burnt-in text. Doesn't apply to elements nested in a sequence, which revert to `Keep`. Supported [tags](http://dicom.nema.org/medical/dicom/2018e/output/chtml/part06/chapter_6.html): PixelData",
        ),
      ),
      cleanTextTag: v.pipe(
        CleanTextTagSchema,
        v.description(
          'Inspect text and transform sensitive text. Configurable via TextConfig. Supported Value Representations: AE, LO, LT, PN, SH, ST, UC, UT, DA, DT, AS',
        ),
      ),
      deleteTag: v.pipe(DeleteTagSchema, v.description('Delete tag.')),
      keepTag: v.pipe(KeepTagSchema, v.description('Keep tag unchanged.')),
      queries: v.pipe(
        v.array(v.string()),
        v.description(
          'Select all tags with the listed tag IDs, names, or Value Representations (VRs). Examples: ID: "00100010" Keyword: "PatientName" VR: "PN"',
        ),
      ),
      recurseTag: v.pipe(
        RecurseTagSchema,
        v.description(
          'Recursively apply DICOM de-id to tags nested in a sequence. Supported [Value Representation] (http://dicom.nema.org/medical/dicom/2018e/output/chtml/part05/sect_6.2.html#table_6.2-1): SQ',
        ),
      ),
      regenUidTag: v.pipe(
        RegenUidTagSchema,
        v.description(
          'Replace UID with a new generated UID. Supported [Value Representation] (http://dicom.nema.org/medical/dicom/2018e/output/chtml/part05/sect_6.2.html#table_6.2-1): UI',
        ),
      ),
      removeTag: v.pipe(RemoveTagSchema, v.description('Replace with empty tag.')),
      resetTag: v.pipe(ResetTagSchema, v.description('Reset tag to a placeholder value.')),
    }),
  ),
  v.description('Specifies a selection of tags and an `Action` to apply to each one.'),
)

export type Action = v.InferOutput<typeof ActionSchema>

export const ActivateConsentRequestSchema = v.pipe(
  v.partial(
    v.object({
      consentArtifact: v.pipe(
        v.string(),
        v.description(
          "Required. The resource name of the Consent artifact that contains documentation of the user's consent, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}/consentArtifacts/{consent_artifact_id}`. If the draft Consent had a Consent artifact, this Consent artifact overwrites it.",
        ),
      ),
      expireTime: v.pipe(
        v.string(),
        v.description('Timestamp in UTC of when this Consent is considered expired.'),
      ),
      ttl: v.pipe(
        v.string(),
        v.description('The time to live for this Consent from when it is marked as active.'),
      ),
    }),
  ),
  v.description(
    'Activates the latest revision of the specified Consent by committing a new revision with `state` updated to `ACTIVE`. If the latest revision of the given Consent is in the `ACTIVE` state, no new revision is committed. A FAILED_PRECONDITION error occurs if the latest revision of the given consent is in the `REJECTED` or `REVOKED` state.',
  ),
)

export type ActivateConsentRequest = v.InferOutput<typeof ActivateConsentRequestSchema>

export const AnalyzeEntitiesRequestSchema = v.pipe(
  v.partial(
    v.object({
      documentContent: v.pipe(
        v.string(),
        v.description('document_content is a document to be annotated.'),
      ),
      licensedVocabularies: v.pipe(
        v.array(v.picklist(['LICENSED_VOCABULARY_UNSPECIFIED', 'ICD10CM', 'SNOMEDCT_US'])),
        v.description(
          'A list of licensed vocabularies to use in the request, in addition to the default unlicensed vocabularies.',
        ),
      ),
    }),
  ),
  v.description('The request to analyze healthcare entities in a document.'),
)

export type AnalyzeEntitiesRequest = v.InferOutput<typeof AnalyzeEntitiesRequestSchema>

export const EntitySchema = v.pipe(
  v.partial(
    v.object({
      entityId: v.pipe(
        v.string(),
        v.description(
          'entity_id is a first class field entity_id uniquely identifies this concept and its meta-vocabulary. For example, "UMLS/C0000970".',
        ),
      ),
      preferredTerm: v.pipe(
        v.string(),
        v.description(
          'preferred_term is the preferred term for this concept. For example, "Acetaminophen". For ad hoc entities formed by normalization, this is the most popular unnormalized string.',
        ),
      ),
      vocabularyCodes: v.pipe(
        v.array(v.string()),
        v.description(
          'Vocabulary codes are first-class fields and differentiated from the concept unique identifier (entity_id). vocabulary_codes contains the representation of this concept in particular vocabularies, such as ICD-10, SNOMED-CT and RxNORM. These are prefixed by the name of the vocabulary, followed by the unique code within that vocabulary. For example, "RXNORM/A10334543".',
        ),
      ),
    }),
  ),
  v.description('The candidate entities that an entity mention could link to.'),
)

export type Entity = v.InferOutput<typeof EntitySchema>

export const FeatureSchema = v.pipe(
  v.partial(
    v.object({
      confidence: v.pipe(
        v.number(),
        v.description(
          "The model's confidence in this feature annotation. A number between 0 and 1.",
        ),
      ),
      value: v.pipe(
        v.string(),
        v.description(
          'The value of this feature annotation. Its range depends on the type of the feature.',
        ),
      ),
    }),
  ),
  v.description('A feature of an entity mention.'),
)

export type Feature = v.InferOutput<typeof FeatureSchema>

export const LinkedEntitySchema = v.pipe(
  v.partial(
    v.object({
      entityId: v.pipe(
        v.string(),
        v.description(
          'entity_id is a concept unique identifier. These are prefixed by a string that identifies the entity coding system, followed by the unique identifier within that system. For example, "UMLS/C0000970". This also supports ad hoc entities, which are formed by normalizing entity mention content.',
        ),
      ),
    }),
  ),
  v.description(
    'EntityMentions can be linked to multiple entities using a LinkedEntity message lets us add other fields, e.g. confidence.',
  ),
)

export type LinkedEntity = v.InferOutput<typeof LinkedEntitySchema>

export const TextSpanSchema = v.pipe(
  v.partial(
    v.object({
      beginOffset: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The unicode codepoint index of the beginning of this span.'),
      ),
      content: v.pipe(v.string(), v.description('The original text contained in this span.')),
    }),
  ),
  v.description('A span of text in the provided document.'),
)

export type TextSpan = v.InferOutput<typeof TextSpanSchema>

export const EntityMentionSchema = v.pipe(
  v.partial(
    v.object({
      certaintyAssessment: v.pipe(
        FeatureSchema,
        v.description(
          'The certainty assessment of the entity mention. Its value is one of: LIKELY, SOMEWHAT_LIKELY, UNCERTAIN, SOMEWHAT_UNLIKELY, UNLIKELY, CONDITIONAL',
        ),
      ),
      confidence: v.pipe(
        v.number(),
        v.description(
          "The model's confidence in this entity mention annotation. A number between 0 and 1.",
        ),
      ),
      linkedEntities: v.pipe(
        v.array(LinkedEntitySchema),
        v.description(
          'linked_entities are candidate ontological concepts that this entity mention may refer to. They are sorted by decreasing confidence.',
        ),
      ),
      mentionId: v.pipe(
        v.string(),
        v.description('mention_id uniquely identifies each entity mention in a single response.'),
      ),
      subject: v.pipe(
        FeatureSchema,
        v.description(
          'The subject this entity mention relates to. Its value is one of: PATIENT, FAMILY_MEMBER, OTHER',
        ),
      ),
      temporalAssessment: v.pipe(
        FeatureSchema,
        v.description(
          'How this entity mention relates to the subject temporally. Its value is one of: CURRENT, CLINICAL_HISTORY, FAMILY_HISTORY, UPCOMING, ALLERGY',
        ),
      ),
      text: v.pipe(
        TextSpanSchema,
        v.description('text is the location of the entity mention in the document.'),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'The semantic type of the entity: UNKNOWN_ENTITY_TYPE, ALONE, ANATOMICAL_STRUCTURE, ASSISTED_LIVING, BF_RESULT, BM_RESULT, BM_UNIT, BM_VALUE, BODY_FUNCTION, BODY_MEASUREMENT, COMPLIANT, DOESNOT_FOLLOWUP, FAMILY, FOLLOWSUP, LABORATORY_DATA, LAB_RESULT, LAB_UNIT, LAB_VALUE, MEDICAL_DEVICE, MEDICINE, MED_DOSE, MED_DURATION, MED_FORM, MED_FREQUENCY, MED_ROUTE, MED_STATUS, MED_STRENGTH, MED_TOTALDOSE, MED_UNIT, NON_COMPLIANT, OTHER_LIVINGSTATUS, PROBLEM, PROCEDURE, PROCEDURE_RESULT, PROC_METHOD, REASON_FOR_NONCOMPLIANCE, SEVERITY, SUBSTANCE_ABUSE, UNCLEAR_FOLLOWUP.',
        ),
      ),
    }),
  ),
  v.description('An entity mention in the document.'),
)

export type EntityMention = v.InferOutput<typeof EntityMentionSchema>

export const EntityMentionRelationshipSchema = v.pipe(
  v.partial(
    v.object({
      confidence: v.pipe(
        v.number(),
        v.description("The model's confidence in this annotation. A number between 0 and 1."),
      ),
      objectId: v.pipe(
        v.string(),
        v.description('object_id is the id of the object entity mention.'),
      ),
      subjectId: v.pipe(
        v.string(),
        v.description('subject_id is the id of the subject entity mention.'),
      ),
    }),
  ),
  v.description('Defines directed relationship from one entity mention to another.'),
)

export type EntityMentionRelationship = v.InferOutput<typeof EntityMentionRelationshipSchema>

export const AnalyzeEntitiesResponseSchema = v.pipe(
  v.partial(
    v.object({
      entities: v.pipe(
        v.array(EntitySchema),
        v.description(
          'The union of all the candidate entities that the entity_mentions in this response could link to. These are UMLS concepts or normalized mention content.',
        ),
      ),
      entityMentions: v.pipe(
        v.array(EntityMentionSchema),
        v.description(
          'entity_mentions contains all the annotated medical entities that were mentioned in the provided document.',
        ),
      ),
      relationships: v.pipe(
        v.array(EntityMentionRelationshipSchema),
        v.description(
          'relationships contains all the binary relationships that were identified between entity mentions within the provided document.',
        ),
      ),
    }),
  ),
  v.description('Includes recognized entity mentions and relationships between them.'),
)

export type AnalyzeEntitiesResponse = v.InferOutput<typeof AnalyzeEntitiesResponseSchema>

export const CloudHealthcareSourceSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Full path of a Cloud Healthcare API resource.')),
    }),
  ),
  v.description('Cloud Healthcare API resource.'),
)

export type CloudHealthcareSource = v.InferOutput<typeof CloudHealthcareSourceSchema>

export const AnnotationSourceSchema = v.pipe(
  v.partial(
    v.object({
      cloudHealthcareSource: v.pipe(
        CloudHealthcareSourceSchema,
        v.description('Cloud Healthcare API resource.'),
      ),
    }),
  ),
  v.description('AnnotationSource holds the source information of the annotation.'),
)

export type AnnotationSource = v.InferOutput<typeof AnnotationSourceSchema>

export const VertexSchema = v.pipe(
  v.partial(
    v.object({
      x: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('X coordinate.'),
      ),
      y: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Y coordinate.'),
      ),
    }),
  ),
  v.description('A 2D coordinate in an image. The origin is the top-left.'),
)

export type Vertex = v.InferOutput<typeof VertexSchema>

export const BoundingPolySchema = v.pipe(
  v.partial(
    v.object({
      label: v.pipe(v.string(), v.description('A description of this polygon.')),
      vertices: v.pipe(
        v.array(VertexSchema),
        v.description('List of the vertices of this polygon.'),
      ),
    }),
  ),
  v.description('A bounding polygon for the detected image annotation.'),
)

export type BoundingPoly = v.InferOutput<typeof BoundingPolySchema>

export const ImageAnnotationSchema = v.pipe(
  v.partial(
    v.object({
      boundingPolys: v.pipe(
        v.array(BoundingPolySchema),
        v.description('The list of polygons outlining the sensitive regions in the image.'),
      ),
      frameIndex: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          '0-based index of the image frame. For example, an image frame in a DICOM instance.',
        ),
      ),
    }),
  ),
  v.description('Image annotation.'),
)

export type ImageAnnotation = v.InferOutput<typeof ImageAnnotationSchema>

export const ResourceAnnotationSchema = v.pipe(
  v.partial(
    v.object({
      label: v.pipe(v.string(), v.description('A description of the annotation record.')),
    }),
  ),
  v.description('Resource level annotation.'),
)

export type ResourceAnnotation = v.InferOutput<typeof ResourceAnnotationSchema>

export const FindingSchema = v.partial(
  v.object({
    end: v.pipe(
      v.string(),
      v.description('Zero-based ending index of the found text, exclusively.'),
    ),
    infoType: v.pipe(
      v.string(),
      v.description(
        'The type of information stored in this text range. For example, HumanName, BirthDate, or Address.',
      ),
    ),
    quote: v.pipe(
      v.string(),
      v.description(
        'The snippet of the sensitive text. This field is only populated during deidentification if `store_quote` is set to true in DeidentifyConfig.',
      ),
    ),
    start: v.pipe(
      v.string(),
      v.description('Zero-based starting index of the found text, inclusively.'),
    ),
  }),
)

export type Finding = v.InferOutput<typeof FindingSchema>

export const DetailSchema = v.pipe(
  v.partial(v.object({ findings: v.array(FindingSchema) })),
  v.description('Contains multiple sensitive information findings for each resource slice.'),
)

export type Detail = v.InferOutput<typeof DetailSchema>

export const SensitiveTextAnnotationSchema = v.pipe(
  v.partial(
    v.object({
      details: v.pipe(
        v.record(v.string(), DetailSchema),
        v.description(
          'Maps from a resource slice. For example, FHIR resource field path to a set of sensitive text findings. For example, Appointment.Narrative text1 --> {findings_1, findings_2, findings_3}',
        ),
      ),
    }),
  ),
  v.description('A TextAnnotation specifies a text range that includes sensitive information.'),
)

export type SensitiveTextAnnotation = v.InferOutput<typeof SensitiveTextAnnotationSchema>

export const AnnotationSchema = v.pipe(
  v.partial(
    v.object({
      annotationSource: v.pipe(AnnotationSourceSchema, v.description('Details of the source.')),
      customData: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Additional information for this annotation record, such as annotator and verifier information or study campaign.',
        ),
      ),
      imageAnnotation: v.pipe(
        ImageAnnotationSchema,
        v.description('Annotations for images. For example, bounding polygons.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Resource name of the Annotation, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/annotationStores/{annotation_store_id}/annotations/{annotation_id}`.',
        ),
      ),
      resourceAnnotation: v.pipe(
        ResourceAnnotationSchema,
        v.description('Annotations for resource. For example, classification tags.'),
      ),
      textAnnotation: v.pipe(
        SensitiveTextAnnotationSchema,
        v.description(
          'Annotations for sensitive texts. For example, a range that describes the location of sensitive text.',
        ),
      ),
    }),
  ),
  v.description('An annotation record.'),
)

export type Annotation = v.InferOutput<typeof AnnotationSchema>

export const AnnotationConfigSchema = v.pipe(
  v.partial(
    v.object({
      annotationStoreName: v.pipe(
        v.string(),
        v.description(
          'The name of the annotation store, in the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/annotationStores/{annotation_store_id}`). * The destination annotation store must be in the same project as the source data. De-identifying data across multiple projects is not supported. * The destination annotation store must exist when using DeidentifyDicomStore or DeidentifyFhirStore. DeidentifyDataset automatically creates the destination annotation store.',
        ),
      ),
      storeQuote: v.pipe(
        v.boolean(),
        v.description(
          'If set to true, the sensitive texts are included in SensitiveTextAnnotation of Annotation.',
        ),
      ),
    }),
  ),
  v.description('Specifies how to store annotations during de-identification operation.'),
)

export type AnnotationConfig = v.InferOutput<typeof AnnotationConfigSchema>

export const AnnotationStoreSchema = v.pipe(
  v.partial(
    v.object({
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Optional. User-supplied key-value pairs used to organize Annotation stores. Label keys must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: \\p{Ll}\\p{Lo}{0,62} Label values must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} No more than 64 labels can be associated with a given store.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Resource name of the Annotation store, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/annotationStores/{annotation_store_id}`.',
        ),
      ),
    }),
  ),
  v.description(
    'An Annotation store that can store annotation resources such as labels and tags for text, image and audio.',
  ),
)

export type AnnotationStore = v.InferOutput<typeof AnnotationStoreSchema>

export const ArchiveUserDataMappingRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Archives the specified User data mapping.'),
)

export type ArchiveUserDataMappingRequest = v.InferOutput<
  typeof ArchiveUserDataMappingRequestSchema
>

export const ArchiveUserDataMappingResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Archives the specified User data mapping.'),
)

export type ArchiveUserDataMappingResponse = v.InferOutput<
  typeof ArchiveUserDataMappingResponseSchema
>

export const AttributeSchema = v.pipe(
  v.partial(
    v.object({
      attributeDefinitionId: v.pipe(
        v.string(),
        v.description('Indicates the name of an attribute defined in the consent store.'),
      ),
      values: v.pipe(
        v.array(v.string()),
        v.description(
          'The value of the attribute. Must be an acceptable value as defined in the consent store. For example, if the consent store defines "data type" with acceptable values "questionnaire" and "step-count", when the attribute name is data type, this field must contain one of those values.',
        ),
      ),
    }),
  ),
  v.description(
    'An attribute value for a Consent or User data mapping. Each Attribute must have a corresponding AttributeDefinition in the consent store that defines the default and allowed values.',
  ),
)

export type Attribute = v.InferOutput<typeof AttributeSchema>

export const AttributeDefinitionSchema = v.pipe(
  v.partial(
    v.object({
      allowedValues: v.pipe(
        v.array(v.string()),
        v.description(
          'Required. Possible values for the attribute. The number of allowed values must not exceed 500. An empty list is invalid. The list can only be expanded after creation.',
        ),
      ),
      category: v.pipe(
        v.picklist(['CATEGORY_UNSPECIFIED', 'RESOURCE', 'REQUEST']),
        v.description(
          'Required. The category of the attribute. The value of this field cannot be changed after creation.',
        ),
      ),
      consentDefaultValues: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. Default values of the attribute in Consents. If no default values are specified, it defaults to an empty value.',
        ),
      ),
      dataMappingDefaultValue: v.pipe(
        v.string(),
        v.description(
          'Optional. Default value of the attribute in User data mappings. If no default value is specified, it defaults to an empty value. This field is only applicable to attributes of the category `RESOURCE`.',
        ),
      ),
      description: v.pipe(v.string(), v.description('Optional. A description of the attribute.')),
      name: v.pipe(
        v.string(),
        v.description(
          'Resource name of the Attribute definition, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}/attributeDefinitions/{attribute_definition_id}`. Cannot be changed after creation.',
        ),
      ),
    }),
  ),
  v.description('A client-defined consent attribute.'),
)

export type AttributeDefinition = v.InferOutput<typeof AttributeDefinitionSchema>

export const AuditLogConfigSchema = v.pipe(
  v.partial(
    v.object({
      exemptedMembers: v.pipe(
        v.array(v.string()),
        v.description(
          'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
        ),
      ),
      logType: v.pipe(
        v.picklist(['LOG_TYPE_UNSPECIFIED', 'ADMIN_READ', 'DATA_WRITE', 'DATA_READ']),
        v.description('The log type that this config enables.'),
      ),
    }),
  ),
  v.description(
    'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
  ),
)

export type AuditLogConfig = v.InferOutput<typeof AuditLogConfigSchema>

export const AuditConfigSchema = v.pipe(
  v.partial(
    v.object({
      auditLogConfigs: v.pipe(
        v.array(AuditLogConfigSchema),
        v.description('The configuration for logging of each type of permission.'),
      ),
      service: v.pipe(
        v.string(),
        v.description(
          'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
        ),
      ),
    }),
  ),
  v.description(
    'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
  ),
)

export type AuditConfig = v.InferOutput<typeof AuditConfigSchema>

export const SegmentSchema = v.pipe(
  v.partial(
    v.object({
      fields: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'A mapping from the positional location to the value. The key string uses zero-based indexes separated by dots to identify Fields, components and sub-components. A bracket notation is also used to identify different instances of a repeated field. Regex for key: (\\d+)(\\[\\d+\\])?(.\\d+)?(.\\d+)? Examples of (key, value) pairs: * (0.1, "hemoglobin") denotes that the first component of Field 0 has the value "hemoglobin". * (1.1.2, "CBC") denotes that the second sub-component of the first component of Field 1 has the value "CBC". * (1[0].1, "HbA1c") denotes that the first component of the first Instance of Field 1, which is repeated, has the value "HbA1c".',
        ),
      ),
      segmentId: v.pipe(
        v.string(),
        v.description('A string that indicates the type of segment. For example, EVN or PID.'),
      ),
      setId: v.pipe(
        v.string(),
        v.description(
          "Set ID for segments that can be in a set. This can be empty if it's missing or isn't applicable.",
        ),
      ),
    }),
  ),
  v.description('A segment in a structured format.'),
)

export type Segment = v.InferOutput<typeof SegmentSchema>

export const ParsedDataSchema = v.pipe(
  v.partial(v.object({ segments: v.array(SegmentSchema) })),
  v.description('The content of an HL7v2 message in a structured format.'),
)

export type ParsedData = v.InferOutput<typeof ParsedDataSchema>

export const PatientIdSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(v.string(), v.description('ID type. For example, MRN or NHS.')),
      value: v.pipe(v.string(), v.description("The patient's unique identifier.")),
    }),
  ),
  v.description('A patient identifier and associated type.'),
)

export type PatientId = v.InferOutput<typeof PatientIdSchema>

export const SchematizedDataSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(v.string(), v.description('JSON output of the parser.')),
      error: v.pipe(v.string(), v.description('The error output of the parser.')),
    }),
  ),
  v.description('The content of an HL7v2 message in a structured format as specified by a schema.'),
)

export type SchematizedData = v.InferOutput<typeof SchematizedDataSchema>

export const MessageSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The datetime when the message was created. Set by the server.'),
        v.metadata({ readOnly: true }),
      ),
      data: v.pipe(v.string(), v.description('Raw message bytes.')),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'User-supplied key-value pairs used to organize HL7v2 stores. Label keys must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: \\p{Ll}\\p{Lo}{0,62} Label values are optional, must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} No more than 64 labels can be associated with a given store.',
        ),
      ),
      messageType: v.pipe(v.string(), v.description('The message type for this message. MSH-9.1.')),
      name: v.pipe(
        v.string(),
        v.description(
          'Resource name of the Message, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/hl7V2Stores/{hl7_v2_store_id}/messages/{message_id}`. Assigned by the server.',
        ),
      ),
      parsedData: v.pipe(
        ParsedDataSchema,
        v.description('Output only. The parsed version of the raw message data.'),
        v.metadata({ readOnly: true }),
      ),
      patientIds: v.pipe(
        v.array(PatientIdSchema),
        v.description(
          'All patient IDs listed in the PID-2, PID-3, and PID-4 segments of this message.',
        ),
      ),
      schematizedData: v.pipe(
        SchematizedDataSchema,
        v.description(
          "The parsed version of the raw message data schematized according to this store's schemas and type definitions.",
        ),
      ),
      sendFacility: v.pipe(
        v.string(),
        v.description('The hospital that this message came from. MSH-4.'),
      ),
      sendTime: v.pipe(
        v.string(),
        v.description('The datetime the sending application sent this message. MSH-7.'),
      ),
    }),
  ),
  v.description(
    'A complete HL7v2 message. See [Introduction to HL7 Standards] (https://www.hl7.org/implement/standards/index.cfm?ref=common) for details on the standard.',
  ),
)

export type Message = v.InferOutput<typeof MessageSchema>

export const BatchGetMessagesResponseSchema = v.pipe(
  v.partial(
    v.object({
      messages: v.pipe(
        v.array(MessageSchema),
        v.description('The returned Messages. See `MessageView` for populated fields.'),
      ),
    }),
  ),
  v.description('Gets multiple messages in a specified HL7v2 store.'),
)

export type BatchGetMessagesResponse = v.InferOutput<typeof BatchGetMessagesResponseSchema>

export const ExprSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description(
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
        ),
      ),
      expression: v.pipe(
        v.string(),
        v.description(
          'Textual representation of an expression in Common Expression Language syntax.',
        ),
      ),
      location: v.pipe(
        v.string(),
        v.description(
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
        ),
      ),
      title: v.pipe(
        v.string(),
        v.description(
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  ),
)

export type Expr = v.InferOutput<typeof ExprSchema>

export const BindingSchema = v.pipe(
  v.partial(
    v.object({
      condition: v.pipe(
        ExprSchema,
        v.description(
          'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
        ),
      ),
      members: v.pipe(
        v.array(v.string()),
        v.description(
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
        ),
      ),
      role: v.pipe(
        v.string(),
        v.description(
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
        ),
      ),
    }),
  ),
  v.description('Associates `members`, or principals, with a `role`.'),
)

export type Binding = v.InferOutput<typeof BindingSchema>

export const CancelOperationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The request message for Operations.CancelOperation.'),
)

export type CancelOperationRequest = v.InferOutput<typeof CancelOperationRequestSchema>

export const CharacterMaskConfigSchema = v.pipe(
  v.partial(
    v.object({
      maskingCharacter: v.pipe(
        v.string(),
        v.description('Character to mask the sensitive values. If not supplied, defaults to "*".'),
      ),
    }),
  ),
  v.description('Mask a string by replacing its characters with a fixed character.'),
)

export type CharacterMaskConfig = v.InferOutput<typeof CharacterMaskConfigSchema>

export const CharacterMaskFieldSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Replace field value with masking character. Supported [types](https://www.hl7.org/fhir/datatypes.html): Code, Decimal, HumanName, Id, LanguageCode, Markdown, Oid, String, Uri, Uuid, Xhtml',
  ),
)

export type CharacterMaskField = v.InferOutput<typeof CharacterMaskFieldSchema>

export const ConsentListSchema = v.pipe(
  v.partial(
    v.object({
      consents: v.pipe(
        v.array(v.string()),
        v.description(
          'The resource names of the Consents to evaluate against, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}/consents/{consent_id}`.',
        ),
      ),
    }),
  ),
  v.description('List of resource names of Consent resources.'),
)

export type ConsentList = v.InferOutput<typeof ConsentListSchema>

export const CheckDataAccessRequestSchema = v.pipe(
  v.partial(
    v.object({
      consentList: v.pipe(
        ConsentListSchema,
        v.description(
          'Optional. Specific Consents to evaluate the access request against. These Consents must have the same `user_id` as the evaluated User data mapping, must exist in the current `consent_store`, and have a `state` of either `ACTIVE` or `DRAFT`. A maximum of 100 Consents can be provided here. If no selection is specified, the access request is evaluated against all `ACTIVE` unexpired Consents with the same `user_id` as the evaluated User data mapping.',
        ),
      ),
      dataId: v.pipe(
        v.string(),
        v.description(
          'Required. The unique identifier of the resource to check access for. This identifier must correspond to a User data mapping in the given consent store.',
        ),
      ),
      requestAttributes: v.pipe(
        v.record(v.string(), v.string()),
        v.description('The values of request attributes associated with this access request.'),
      ),
      responseView: v.pipe(
        v.picklist(['RESPONSE_VIEW_UNSPECIFIED', 'BASIC', 'FULL']),
        v.description(
          'Optional. The view for CheckDataAccessResponse. If unspecified, defaults to `BASIC` and returns `consented` as `TRUE` or `FALSE`.',
        ),
      ),
    }),
  ),
  v.description(
    'Checks if a particular data_id of a User data mapping in the given consent store is consented for a given use.',
  ),
)

export type CheckDataAccessRequest = v.InferOutput<typeof CheckDataAccessRequestSchema>

export const ConsentEvaluationSchema = v.pipe(
  v.partial(
    v.object({
      evaluationResult: v.pipe(
        v.picklist([
          'EVALUATION_RESULT_UNSPECIFIED',
          'NOT_APPLICABLE',
          'NO_MATCHING_POLICY',
          'NO_SATISFIED_POLICY',
          'HAS_SATISFIED_POLICY',
        ]),
        v.description('The evaluation result.'),
      ),
    }),
  ),
  v.description('The detailed evaluation of a particular Consent.'),
)

export type ConsentEvaluation = v.InferOutput<typeof ConsentEvaluationSchema>

export const CheckDataAccessResponseSchema = v.pipe(
  v.partial(
    v.object({
      consentDetails: v.pipe(
        v.record(v.string(), ConsentEvaluationSchema),
        v.description('The resource names of all evaluated Consents mapped to their evaluation.'),
      ),
      consented: v.pipe(
        v.boolean(),
        v.description('Whether the requested resource is consented for the given use.'),
      ),
    }),
  ),
  v.description(
    'Checks if a particular data_id of a User data mapping in the given consent store is consented for a given use.',
  ),
)

export type CheckDataAccessResponse = v.InferOutput<typeof CheckDataAccessResponseSchema>

export const CleanDescriptorsOptionSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'This option is based on the DICOM Standard\'s [Clean Descriptors Option](http://dicom.nema.org/medical/dicom/2018e/output/chtml/part15/sect_E.3.5.html), and the `CleanText` `Action` is applied to all the specified fields. When cleaning text, the process attempts to transform phrases matching any of the tags marked for removal (action codes D, Z, X, and U) in the [Basic Profile](http://dicom.nema.org/medical/dicom/2018e/output/chtml/part15/chapter_E.html). These contextual phrases are replaced with the token "[CTX]". This option uses an additional `InfoType` during inspection.',
  ),
)

export type CleanDescriptorsOption = v.InferOutput<typeof CleanDescriptorsOptionSchema>

export const CleanTextFieldSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Inspect text and transform sensitive text. Configure using `TextConfig`. Supported [types](https://www.hl7.org/fhir/datatypes.html): Code, Date, DateTime, Decimal, HumanName, Id, LanguageCode, Markdown, Oid, String, Uri, Uuid, Xhtml',
  ),
)

export type CleanTextField = v.InferOutput<typeof CleanTextFieldSchema>

export const ConfigureSearchRequestSchema = v.pipe(
  v.partial(
    v.object({
      canonicalUrls: v.pipe(
        v.array(v.string()),
        v.description(
          'The canonical URLs of the search parameters that are intended to be used for the FHIR store. See https://www.hl7.org/fhir/references.html#canonical for explanation on FHIR canonical urls',
        ),
      ),
      validateOnly: v.pipe(
        v.boolean(),
        v.description(
          'If `validate_only` is set to true, the method will compile all the search parameters without actually setting the search config for the store and triggering the reindex.',
        ),
      ),
    }),
  ),
  v.description('Request to configure the search parameters for the specified FHIR store.'),
)

export type ConfigureSearchRequest = v.InferOutput<typeof ConfigureSearchRequestSchema>

export const GoogleCloudHealthcareV1beta1ConsentPolicySchema = v.pipe(
  v.partial(
    v.object({
      authorizationRule: v.pipe(
        ExprSchema,
        v.description(
          'Required. The request conditions to meet to grant access. In addition to any supported comparison operators, authorization rules may have `IN` operator as well as at most 10 logical operators that are limited to `AND` (`&&`), `OR` (`||`).',
        ),
      ),
      resourceAttributes: v.pipe(
        v.array(AttributeSchema),
        v.description(
          'The resources that this policy applies to. A resource is a match if it matches all the attributes listed here. If empty, this policy applies to all User data mappings for the given user.',
        ),
      ),
    }),
  ),
  v.description(
    "Represents a user's consent in terms of the resources that can be accessed and under what conditions.",
  ),
)

export type GoogleCloudHealthcareV1beta1ConsentPolicy = v.InferOutput<
  typeof GoogleCloudHealthcareV1beta1ConsentPolicySchema
>

export const ConsentSchema = v.pipe(
  v.partial(
    v.object({
      consentArtifact: v.pipe(
        v.string(),
        v.description(
          "Required. The resource name of the Consent artifact that contains proof of the end user's consent, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}/consentArtifacts/{consent_artifact_id}`.",
        ),
      ),
      expireTime: v.pipe(
        v.string(),
        v.description('Timestamp in UTC of when this Consent is considered expired.'),
      ),
      metadata: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Optional. User-supplied key-value pairs used to organize Consent resources. Metadata keys must: - be between 1 and 63 characters long - have a UTF-8 encoding of maximum 128 bytes - begin with a letter - consist of up to 63 characters including lowercase letters, numeric characters, underscores, and dashes Metadata values must be: - be between 1 and 63 characters long - have a UTF-8 encoding of maximum 128 bytes - consist of up to 63 characters including lowercase letters, numeric characters, underscores, and dashes No more than 64 metadata entries can be associated with a given consent.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Resource name of the Consent, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}/consents/{consent_id}`. Cannot be changed after creation.',
        ),
      ),
      policies: v.pipe(
        v.array(GoogleCloudHealthcareV1beta1ConsentPolicySchema),
        v.description(
          "Optional. Represents a user's consent in terms of the resources that can be accessed and under what conditions.",
        ),
      ),
      revisionCreateTime: v.pipe(
        v.string(),
        v.description('Output only. The timestamp that the revision was created.'),
        v.metadata({ readOnly: true }),
      ),
      revisionId: v.pipe(
        v.string(),
        v.description(
          "Output only. The revision ID of the Consent. The format is an 8-character hexadecimal string. Refer to a specific revision of a Consent by appending `@{revision_id}` to the Consent's resource name.",
        ),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'ACTIVE', 'ARCHIVED', 'REVOKED', 'DRAFT', 'REJECTED']),
        v.description('Required. Indicates the current state of this Consent.'),
      ),
      ttl: v.pipe(
        v.string(),
        v.description('Input only. The time to live for this Consent from when it is created.'),
      ),
      userId: v.pipe(v.string(), v.description("Required. User's UUID provided by the client.")),
    }),
  ),
  v.description("Represents a user's consent."),
)

export type Consent = v.InferOutput<typeof ConsentSchema>

export const ImageSchema = v.pipe(
  v.partial(
    v.object({
      gcsUri: v.pipe(
        v.string(),
        v.description(
          'Input only. Points to a Cloud Storage URI containing the consent artifact content. The URI must be in the following format: `gs://{bucket_id}/{object_id}`. The Cloud Healthcare API service account must have the `roles/storage.objectViewer` Cloud IAM role for this Cloud Storage location. The consent artifact content at this URI is copied to a Cloud Storage location managed by the Cloud Healthcare API. Responses to fetching requests return the consent artifact content in raw_bytes.',
        ),
      ),
      rawBytes: v.pipe(
        v.string(),
        v.description(
          'Consent artifact content represented as a stream of bytes. This field is populated when returned in GetConsentArtifact response, but not included in CreateConsentArtifact and ListConsentArtifact response.',
        ),
      ),
    }),
  ),
  v.description('Raw bytes representing consent artifact content.'),
)

export type Image = v.InferOutput<typeof ImageSchema>

export const SignatureSchema = v.pipe(
  v.partial(
    v.object({
      image: v.pipe(ImageSchema, v.description("Optional. An image of the user's signature.")),
      metadata: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          "Optional. Metadata associated with the user's signature. For example, the user's name or the user's title.",
        ),
      ),
      signatureTime: v.pipe(v.string(), v.description('Optional. Timestamp of the signature.')),
      userId: v.pipe(v.string(), v.description("Required. User's UUID provided by the client.")),
    }),
  ),
  v.description('User signature.'),
)

export type Signature = v.InferOutput<typeof SignatureSchema>

export const ConsentArtifactSchema = v.pipe(
  v.partial(
    v.object({
      consentContentScreenshots: v.pipe(
        v.array(ImageSchema),
        v.description(
          "Optional. Screenshots, PDFs, or other binary information documenting the user's consent.",
        ),
      ),
      consentContentVersion: v.pipe(
        v.string(),
        v.description(
          'Optional. An string indicating the version of the consent information shown to the user.',
        ),
      ),
      guardianSignature: v.pipe(
        SignatureSchema,
        v.description('Optional. A signature from a guardian.'),
      ),
      metadata: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Optional. Metadata associated with the Consent artifact. For example, the consent locale or user agent version.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Resource name of the Consent artifact, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}/consentArtifacts/{consent_artifact_id}`. Cannot be changed after creation.',
        ),
      ),
      userId: v.pipe(v.string(), v.description("Required. User's UUID provided by the client.")),
      userSignature: v.pipe(SignatureSchema, v.description("Optional. User's signature.")),
      witnessSignature: v.pipe(
        SignatureSchema,
        v.description('Optional. A signature from a witness.'),
      ),
    }),
  ),
  v.description("Documentation of a user's consent."),
)

export type ConsentArtifact = v.InferOutput<typeof ConsentArtifactSchema>

export const ConsentStoreSchema = v.pipe(
  v.partial(
    v.object({
      defaultConsentTtl: v.pipe(
        v.string(),
        v.description(
          'Optional. Default time to live for Consents created in this store. Must be at least 24 hours. Updating this field will not affect the expiration time of existing consents.',
        ),
      ),
      enableConsentCreateOnUpdate: v.pipe(
        v.boolean(),
        v.description(
          'Optional. If `true`, UpdateConsent creates the Consent if it does not already exist. If unspecified, defaults to `false`.',
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Optional. User-supplied key-value pairs used to organize consent stores. Label keys must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: \\p{Ll}\\p{Lo}{0,62}. Label values must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63}. No more than 64 labels can be associated with a given store. For more information: https://cloud.google.com/healthcare/docs/how-tos/labeling-resources',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Resource name of the consent store, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}`. Cannot be changed after creation.',
        ),
      ),
    }),
  ),
  v.description('Represents a consent store.'),
)

export type ConsentStore = v.InferOutput<typeof ConsentStoreSchema>

export const ContextualDeidConfigSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'The fields that aren\'t marked `Keep` or `CleanText` in the `BASIC` profile are collected into a contextual phrase list. For fields marked `CleanText`, the process attempts to transform phrases matching these contextual entries. These contextual phrases are replaced with the token "[CTX]". This feature uses an additional InfoType during inspection.',
  ),
)

export type ContextualDeidConfig = v.InferOutput<typeof ContextualDeidConfigSchema>

export const CreateMessageRequestSchema = v.pipe(
  v.partial(v.object({ message: v.pipe(MessageSchema, v.description('HL7v2 message.')) })),
  v.description('Creates a new message.'),
)

export type CreateMessageRequest = v.InferOutput<typeof CreateMessageRequestSchema>

export const KmsWrappedCryptoKeySchema = v.pipe(
  v.partial(
    v.object({
      cryptoKey: v.pipe(
        v.string(),
        v.description(
          'Required. The resource name of the KMS CryptoKey to use for unwrapping. For example, `projects/{project_id}/locations/{location_id}/keyRings/{keyring}/cryptoKeys/{key}`.',
        ),
      ),
      wrappedKey: v.pipe(v.string(), v.description('Required. The wrapped data crypto key.')),
    }),
  ),
  v.description(
    "Include to use an existing data crypto key wrapped by KMS. The wrapped key must be a 128-, 192-, or 256-bit key. The key must grant the Cloud IAM permission `cloudkms.cryptoKeyVersions.useToDecrypt` to the project's Cloud Healthcare Service Agent service account. For more information, see [Creating a wrapped key] (https://cloud.google.com/dlp/docs/create-wrapped-key).",
  ),
)

export type KmsWrappedCryptoKey = v.InferOutput<typeof KmsWrappedCryptoKeySchema>

export const CryptoHashConfigSchema = v.pipe(
  v.partial(
    v.object({
      cryptoKey: v.pipe(
        v.string(),
        v.description(
          'An AES 128/192/256 bit key. Causes the hash to be computed based on this key. A default key is generated for each Deidentify operation and is used when neither `crypto_key` nor `kms_wrapped` is specified. Must not be set if `kms_wrapped` is set.',
        ),
      ),
      kmsWrapped: v.pipe(
        KmsWrappedCryptoKeySchema,
        v.description('KMS wrapped key. Must not be set if `crypto_key` is set.'),
      ),
    }),
  ),
  v.description(
    'Pseudonymization method that generates surrogates via cryptographic hashing. Uses SHA-256. Outputs a base64-encoded representation of the hashed output. For example, `L7k0BHmF1ha5U3NfGykjro4xWi1MPVQPjhMAZbSV9mM=`.',
  ),
)

export type CryptoHashConfig = v.InferOutput<typeof CryptoHashConfigSchema>

export const CryptoHashFieldSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Replace field value with a hash of that value. Supported [types](https://www.hl7.org/fhir/datatypes.html): Code, Decimal, HumanName, Id, LanguageCode, Markdown, Oid, String, Uri, Uuid, Xhtml',
  ),
)

export type CryptoHashField = v.InferOutput<typeof CryptoHashFieldSchema>

export const DatasetSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'Resource name of the dataset, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}`.',
        ),
      ),
      timeZone: v.pipe(
        v.string(),
        v.description(
          'The default timezone used by this dataset. Must be a either a valid IANA time zone name such as "America/New_York" or empty, which defaults to UTC. This is used for parsing times in resources, such as HL7 messages, where no explicit timezone is specified.',
        ),
      ),
    }),
  ),
  v.description(
    'A message representing a health dataset. A health dataset represents a collection of healthcare data pertaining to one or more patients. This may include multiple modalities of healthcare data, such as electronic medical records or medical imaging data.',
  ),
)

export type Dataset = v.InferOutput<typeof DatasetSchema>

export const DateShiftConfigSchema = v.pipe(
  v.partial(
    v.object({
      cryptoKey: v.pipe(
        v.string(),
        v.description(
          'An AES 128/192/256 bit key. The date shift is computed based on this key and the patient ID. If the patient ID is empty for a DICOM resource, the date shift is computed based on this key and the study instance UID. If `crypto_key` is not set, then `kms_wrapped` is used to calculate the date shift. If neither is set, a default key is generated for each de-identify operation. Must not be set if `kms_wrapped` is set.',
        ),
      ),
      kmsWrapped: v.pipe(
        KmsWrappedCryptoKeySchema,
        v.description(
          'KMS wrapped key. If `kms_wrapped` is not set, then `crypto_key` is used to calculate the date shift. If neither is set, a default key is generated for each de-identify operation. Must not be set if `crypto_key` is set.',
        ),
      ),
    }),
  ),
  v.description(
    'Shift a date forward or backward in time by a random amount which is consistent for a given patient and crypto key combination.',
  ),
)

export type DateShiftConfig = v.InferOutput<typeof DateShiftConfigSchema>

export const DateShiftFieldSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Shift the date by a randomized number of days. See [date shifting](https://cloud.google.com/dlp/docs/concepts-date-shifting) for more information. Supported [types](https://www.hl7.org/fhir/datatypes.html): Date, DateTime',
  ),
)

export type DateShiftField = v.InferOutput<typeof DateShiftFieldSchema>

export const TagFilterListSchema = v.pipe(
  v.partial(
    v.object({
      tags: v.pipe(
        v.array(v.string()),
        v.description(
          'Tags to be filtered. Tags must be DICOM Data Elements, File Meta Elements, or Directory Structuring Elements, as defined at: http://dicom.nema.org/medical/dicom/current/output/html/part06.html#table_6-1,. They may be provided by "Keyword" or "Tag". For example, "PatientID", "00100010".',
        ),
      ),
    }),
  ),
  v.description('List of tags to be filtered.'),
)

export type TagFilterList = v.InferOutput<typeof TagFilterListSchema>

export const DicomConfigSchema = v.pipe(
  v.partial(
    v.object({
      filterProfile: v.pipe(
        v.picklist([
          'TAG_FILTER_PROFILE_UNSPECIFIED',
          'MINIMAL_KEEP_LIST_PROFILE',
          'ATTRIBUTE_CONFIDENTIALITY_BASIC_PROFILE',
          'KEEP_ALL_PROFILE',
          'DEIDENTIFY_TAG_CONTENTS',
        ]),
        v.description('Tag filtering profile that determines which tags to keep/remove.'),
      ),
      keepList: v.pipe(
        TagFilterListSchema,
        v.description('List of tags to keep. Remove all other tags.'),
      ),
      removeList: v.pipe(
        TagFilterListSchema,
        v.description('List of tags to remove. Keep all other tags.'),
      ),
      skipIdRedaction: v.pipe(
        v.boolean(),
        v.description(
          'If true, skip replacing StudyInstanceUID, SeriesInstanceUID, SOPInstanceUID, and MediaStorageSOPInstanceUID and leave them untouched. The Cloud Healthcare API regenerates these UIDs by default based on the DICOM Standard\'s reasoning: "Whilst these UIDs cannot be mapped directly to an individual out of context, given access to the original images, or to a database of the original images containing the UIDs, it would be possible to recover the individual\'s identity." http://dicom.nema.org/medical/dicom/current/output/chtml/part15/sect_E.3.9.html',
        ),
      ),
    }),
  ),
  v.description('Specifies the parameters needed for de-identification of DICOM stores.'),
)

export type DicomConfig = v.InferOutput<typeof DicomConfigSchema>

export const OptionsSchema = v.pipe(
  v.partial(
    v.object({
      cleanDescriptors: v.pipe(
        CleanDescriptorsOptionSchema,
        v.description('Set Clean Descriptors Option.'),
      ),
      cleanImage: v.pipe(
        ImageConfigSchema,
        v.description(
          'Apply `Action.clean_image` to [`PixelData`](http://dicom.nema.org/medical/dicom/2018e/output/chtml/part06/chapter_6.html) as configured.',
        ),
      ),
      primaryIds: v.pipe(
        v.picklist(['PRIMARY_IDS_OPTION_UNSPECIFIED', 'KEEP', 'REGEN']),
        v.description(
          'Set `Action` for [`StudyInstanceUID`, `SeriesInstanceUID`, `SOPInstanceUID`, and `MediaStorageSOPInstanceUID`](http://dicom.nema.org/medical/dicom/2018e/output/chtml/part06/chapter_6.html).',
        ),
      ),
    }),
  ),
  v.description('Specifies additional options to apply to the base profile.'),
)

export type Options = v.InferOutput<typeof OptionsSchema>

export const DicomTagConfigSchema = v.pipe(
  v.partial(
    v.object({
      actions: v.pipe(
        v.array(ActionSchema),
        v.description(
          'Specifies custom tag selections and `Actions` to apply to them. Overrides `options` and `profile`. Conflicting `Actions` are applied in the order given.',
        ),
      ),
      options: v.pipe(
        OptionsSchema,
        v.description('Specifies additional options to apply, overriding the base `profile`.'),
      ),
      profileType: v.pipe(
        v.picklist([
          'PROFILE_TYPE_UNSPECIFIED',
          'MINIMAL_KEEP_LIST_PROFILE',
          'ATTRIBUTE_CONFIDENTIALITY_BASIC_PROFILE',
          'KEEP_ALL_PROFILE',
          'DEIDENTIFY_TAG_CONTENTS',
        ]),
        v.description('Base profile type for handling DICOM tags.'),
      ),
    }),
  ),
  v.description('Specifies the parameters needed for the de-identification of DICOM stores.'),
)

export type DicomTagConfig = v.InferOutput<typeof DicomTagConfigSchema>

export const FieldMetadataSchema = v.pipe(
  v.partial(
    v.object({
      action: v.pipe(
        v.picklist([
          'ACTION_UNSPECIFIED',
          'TRANSFORM',
          'INSPECT_AND_TRANSFORM',
          'DO_NOT_TRANSFORM',
        ]),
        v.description('Deidentify action for one field.'),
      ),
      paths: v.pipe(
        v.array(v.string()),
        v.description(
          'List of paths to FHIR fields to redact. Each path is a period-separated list where each component is either a field name or FHIR type name. All types begin with an upper case letter. For example, the resource field "Patient.Address.city", which uses a string type, can be matched by "Patient.Address.String". Path also supports partial matching. For example, "Patient.Address.city" can be matched by "Address.city" (Patient omitted). Partial matching and type matching can be combined. For example, "Patient.Address.city" can be matched by "Address.String". For "choice" types (those defined in the FHIR spec with the form: field[x]), use two separate components. For example, "deceasedAge.unit" is matched by "Deceased.Age.unit". Supported types are: AdministrativeGenderCode, Base64Binary, Boolean, Code, Date, DateTime, Decimal, HumanName, Id, Instant, Integer, LanguageCode, Markdown, Oid, PositiveInt, String, UnsignedInt, Uri, Uuid, Xhtml. The sub-type for HumanName(for example HumanName.given, HumanName.family) can be omitted.',
        ),
      ),
    }),
  ),
  v.description(
    'Specifies FHIR paths to match, and how to handle de-identification of matching fields.',
  ),
)

export type FieldMetadata = v.InferOutput<typeof FieldMetadataSchema>

export const FhirConfigSchema = v.pipe(
  v.partial(
    v.object({
      defaultKeepExtensions: v.pipe(
        v.boolean(),
        v.description(
          "The behaviour for handling FHIR extensions that aren't otherwise specified for de-identification. If true, all extensions are preserved during de-identification by default. If false or unspecified, all extensions are removed during de-identification by default.",
        ),
      ),
      fieldMetadataList: v.pipe(
        v.array(FieldMetadataSchema),
        v.description(
          'Specifies FHIR paths to match and how to transform them. Any field that is not matched by a FieldMetadata is passed through to the output dataset unmodified. All extensions will be processed according to `default_keep_extensions`. If a field can be matched by more than one FieldMetadata, the first FieldMetadata.Action is applied.',
        ),
      ),
    }),
  ),
  v.description('Specifies how to handle de-identification of a FHIR store.'),
)

export type FhirConfig = v.InferOutput<typeof FhirConfigSchema>

export const KeepFieldSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Keep field unchanged.'),
)

export type KeepField = v.InferOutput<typeof KeepFieldSchema>

export const RemoveFieldSchema = v.pipe(v.partial(v.object({})), v.description('Remove field.'))

export type RemoveField = v.InferOutput<typeof RemoveFieldSchema>

export const GoogleCloudHealthcareV1beta1DeidentifyFieldMetadataSchema = v.pipe(
  v.partial(
    v.object({
      characterMaskField: v.pipe(
        CharacterMaskFieldSchema,
        v.description(
          "Replace the field's value with a masking character. Supported [types](https://www.hl7.org/fhir/datatypes.html): Code, Decimal, HumanName, Id, LanguageCode, Markdown, Oid, String, Uri, Uuid, Xhtml",
        ),
      ),
      cleanTextField: v.pipe(
        CleanTextFieldSchema,
        v.description(
          "Inspect the field's text and transform sensitive text. Configure using `TextConfig`. Supported [types](https://www.hl7.org/fhir/datatypes.html): Code, Date, DateTime, Decimal, HumanName, Id, LanguageCode, Markdown, Oid, String, Uri, Uuid, Xhtml",
        ),
      ),
      cryptoHashField: v.pipe(
        CryptoHashFieldSchema,
        v.description(
          'Replace field value with a hash of that value. Supported [types](https://www.hl7.org/fhir/datatypes.html): Code, Decimal, HumanName, Id, LanguageCode, Markdown, Oid, String, Uri, Uuid, Xhtml',
        ),
      ),
      dateShiftField: v.pipe(
        DateShiftFieldSchema,
        v.description(
          'Shift the date by a randomized number of days. See [date shifting](https://cloud.google.com/dlp/docs/concepts-date-shifting) for more information. Supported [types](https://www.hl7.org/fhir/datatypes.html): Date, DateTime',
        ),
      ),
      keepField: v.pipe(KeepFieldSchema, v.description('Keep the field unchanged.')),
      paths: v.pipe(
        v.array(v.string()),
        v.description(
          'List of paths to FHIR fields to redact. Each path is a period-separated list where each component is either a field name or FHIR type name. All types begin with an upper case letter. For example, the resource field "Patient.Address.city", which uses a string type, can be matched by "Patient.Address.String". Path also supports partialkk matching. For example, "Patient.Address.city" can be matched by "Address.city" (Patient omitted). Partial matching and type matching can be combined, for example "Patient.Address.city" can be matched by "Address.String". For "choice" types (those defined in the FHIR spec with the form: field[x]), use two separate components. For example, "deceasedAge.unit" is matched by "Deceased.Age.unit". Supported [types](https://www.hl7.org/fhir/datatypes.html) are: AdministrativeGenderCode, Base64Binary, Boolean, Code, Date, DateTime, Decimal, HumanName, Id, Instant, Integer, LanguageCode, Markdown, Oid, PositiveInt, String, UnsignedInt, Uri, Uuid, Xhtml. The sub-type for HumanName (for example HumanName.given, HumanName.family) can be omitted.',
        ),
      ),
      removeField: v.pipe(RemoveFieldSchema, v.description('Remove the field.')),
    }),
  ),
  v.description(
    'Specifies the FHIR paths to match and how to handle the de-identification of matching fields.',
  ),
)

export type GoogleCloudHealthcareV1beta1DeidentifyFieldMetadata = v.InferOutput<
  typeof GoogleCloudHealthcareV1beta1DeidentifyFieldMetadataSchema
>

export const KeepExtensionsConfigSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    "The behaviour for handling FHIR extensions that aren't otherwise specified for de-identification. If provided, all extensions are preserved during de-identification by default. If unspecified, all extensions are removed during de-identification by default.",
  ),
)

export type KeepExtensionsConfig = v.InferOutput<typeof KeepExtensionsConfigSchema>

export const GoogleCloudHealthcareV1beta1DeidentifyOptionsSchema = v.pipe(
  v.partial(
    v.object({
      characterMaskConfig: v.pipe(
        CharacterMaskConfigSchema,
        v.description('Character mask config for `CharacterMaskField` `FieldMetadatas`.'),
      ),
      contextualDeid: v.pipe(
        ContextualDeidConfigSchema,
        v.description('Configure contextual de-id.'),
      ),
      cryptoHashConfig: v.pipe(
        CryptoHashConfigSchema,
        v.description('Crypo hash config for `CharacterMaskField` `FieldMetadatas`.'),
      ),
      dateShiftConfig: v.pipe(
        DateShiftConfigSchema,
        v.description('Date shifting config for `CharacterMaskField` `FieldMetadatas`.'),
      ),
      keepExtensions: v.pipe(
        KeepExtensionsConfigSchema,
        v.description('Configure keeping extensions by default.'),
      ),
    }),
  ),
  v.description('Specifies additional options to apply to the base `profile`.'),
)

export type GoogleCloudHealthcareV1beta1DeidentifyOptions = v.InferOutput<
  typeof GoogleCloudHealthcareV1beta1DeidentifyOptionsSchema
>

export const FhirFieldConfigSchema = v.pipe(
  v.partial(
    v.object({
      fieldMetadataList: v.pipe(
        v.array(GoogleCloudHealthcareV1beta1DeidentifyFieldMetadataSchema),
        v.description(
          'Specifies FHIR paths to match and how to transform them. Any field that is not matched by a `FieldMetadata` is passed through to the output dataset unmodified. All extensions will be processed according to `keep_extensions`. If a field can be matched by more than one `FieldMetadata`, the first `FieldMetadata.Action` is applied. Overrides `options` and `profile`.',
        ),
      ),
      options: v.pipe(
        GoogleCloudHealthcareV1beta1DeidentifyOptionsSchema,
        v.description('Specifies additional options, overriding the base `profile`.'),
      ),
      profileType: v.pipe(
        v.picklist(['PROFILE_TYPE_UNSPECIFIED', 'KEEP_ALL', 'BASIC', 'CLEAN_ALL']),
        v.description('Base profile type for handling FHIR fields.'),
      ),
    }),
  ),
  v.description('Specifies how to handle the de-identification of a FHIR store.'),
)

export type FhirFieldConfig = v.InferOutput<typeof FhirFieldConfigSchema>

export const FhirOutputSchema = v.pipe(
  v.partial(
    v.object({
      fhirStore: v.pipe(
        v.string(),
        v.description(
          "Name of the output FHIR store, which must already exist. You must grant the healthcare.fhirResources.update permission on the destination store to your project's **Cloud Healthcare Service Agent** [service account](https://cloud.google.com/healthcare/docs/how-tos/permissions-healthcare-api-gcp-products#the_cloud_healthcare_service_agent). The destination store must set `enable_update_create` to true. The destination store must use FHIR version R4. Writing these resources will consume FHIR operations quota from the project containing the source data. De-identify operation metadata is only generated for DICOM de-identification operations.",
        ),
      ),
    }),
  ),
  v.description('Details about the FHIR store to write the output to.'),
)

export type FhirOutput = v.InferOutput<typeof FhirOutputSchema>

export const DeidentifyOperationMetadataSchema = v.pipe(
  v.partial(
    v.object({
      fhirOutput: v.pipe(
        FhirOutputSchema,
        v.description('Details about the FHIR store to write the output to.'),
      ),
    }),
  ),
  v.description('Details about the work the de-identify operation performed.'),
)

export type DeidentifyOperationMetadata = v.InferOutput<typeof DeidentifyOperationMetadataSchema>

export const RedactConfigSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Define how to redact sensitive values. Default behaviour is erase. For example, "My name is Jane." becomes "My name is ."',
  ),
)

export type RedactConfig = v.InferOutput<typeof RedactConfigSchema>

export const ReplaceWithInfoTypeConfigSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'When using the INSPECT_AND_TRANSFORM action, each match is replaced with the name of the info_type. For example, "My name is Jane" becomes "My name is [PERSON_NAME]." The TRANSFORM action is equivalent to redacting.',
  ),
)

export type ReplaceWithInfoTypeConfig = v.InferOutput<typeof ReplaceWithInfoTypeConfigSchema>

export const InfoTypeTransformationSchema = v.pipe(
  v.partial(
    v.object({
      characterMaskConfig: v.pipe(
        CharacterMaskConfigSchema,
        v.description('Config for character mask.'),
      ),
      cryptoHashConfig: v.pipe(CryptoHashConfigSchema, v.description('Config for crypto hash.')),
      dateShiftConfig: v.pipe(DateShiftConfigSchema, v.description('Config for date shift.')),
      infoTypes: v.pipe(
        v.array(v.string()),
        v.description(
          '`InfoTypes` to apply this transformation to. If this is not specified, this transformation becomes the default transformation, and is used for any `info_type` that is not specified in another transformation.',
        ),
      ),
      redactConfig: v.pipe(RedactConfigSchema, v.description('Config for text redaction.')),
      replaceWithInfoTypeConfig: v.pipe(
        ReplaceWithInfoTypeConfigSchema,
        v.description('Config for replace with InfoType.'),
      ),
    }),
  ),
  v.description('A transformation to apply to text that is identified as a specific info_type.'),
)

export type InfoTypeTransformation = v.InferOutput<typeof InfoTypeTransformationSchema>

export const TextConfigSchema = v.pipe(
  v.partial(
    v.object({
      additionalTransformations: v.pipe(
        v.array(InfoTypeTransformationSchema),
        v.description(
          'Additional transformations to apply to the detected data, overriding `profile`.',
        ),
      ),
      excludeInfoTypes: v.pipe(
        v.array(v.string()),
        v.description('InfoTypes to skip transforming, overriding `profile`.'),
      ),
      profileType: v.pipe(
        v.picklist(['PROFILE_TYPE_UNSPECIFIED', 'EMPTY', 'BASIC']),
        v.description('Base profile type for text transformation.'),
      ),
      transformations: v.pipe(
        v.array(InfoTypeTransformationSchema),
        v.description(
          'The transformations to apply to the detected data. Deprecated. Use `additional_transformations` instead.',
        ),
      ),
    }),
  ),
  v.description('Configures how to transform sensitive text `InfoTypes`.'),
)

export type TextConfig = v.InferOutput<typeof TextConfigSchema>

export const DeidentifyConfigSchema = v.pipe(
  v.partial(
    v.object({
      annotation: v.pipe(
        AnnotationConfigSchema,
        v.description(
          'Configures how annotations, meaning that the location and infoType of sensitive information findings, are created during de-identification. If unspecified, no annotations are created.',
        ),
      ),
      dicom: v.pipe(
        DicomConfigSchema,
        v.description(
          'Configures de-id of application/DICOM content. Deprecated. Use `dicom_tag_config` instead.',
        ),
      ),
      dicomTagConfig: v.pipe(
        DicomTagConfigSchema,
        v.description('Configures de-id of application/DICOM content.'),
      ),
      fhir: v.pipe(
        FhirConfigSchema,
        v.description(
          'Configures de-id of application/FHIR content. Deprecated. Use `fhir_field_config` instead.',
        ),
      ),
      fhirFieldConfig: v.pipe(
        FhirFieldConfigSchema,
        v.description('Configures de-id of application/FHIR content.'),
      ),
      image: v.pipe(
        ImageConfigSchema,
        v.description(
          'Configures the de-identification of image pixels in the source_dataset. Deprecated. Use `dicom_tag_config.options.clean_image` instead.',
        ),
      ),
      operationMetadata: v.pipe(
        DeidentifyOperationMetadataSchema,
        v.description('Details about the work the de-identify operation performed.'),
      ),
      text: v.pipe(
        TextConfigSchema,
        v.description(
          'Configures de-identification of text wherever it is found in the source_dataset.',
        ),
      ),
    }),
  ),
  v.description(
    'Configures de-id options specific to different types of content. Each submessage customizes the handling of an https://tools.ietf.org/html/rfc6838 media type or subtype. Configs are applied in a nested manner at runtime.',
  ),
)

export type DeidentifyConfig = v.InferOutput<typeof DeidentifyConfigSchema>

export const DeidentifiedStoreDestinationSchema = v.pipe(
  v.partial(
    v.object({
      config: v.pipe(
        DeidentifyConfigSchema,
        v.description(
          'The configuration to use when de-identifying resources that are added to this store.',
        ),
      ),
      store: v.pipe(
        v.string(),
        v.description(
          'The full resource name of a Cloud Healthcare FHIR store, for example, `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/fhirStores/{fhir_store_id}`.',
        ),
      ),
    }),
  ),
  v.description('Contains configuration for streaming de-identified FHIR export.'),
)

export type DeidentifiedStoreDestination = v.InferOutput<typeof DeidentifiedStoreDestinationSchema>

export const DeidentifyDatasetRequestSchema = v.pipe(
  v.partial(
    v.object({
      config: v.pipe(
        DeidentifyConfigSchema,
        v.description(
          'Deidentify configuration. Only one of `config` and `gcs_config_uri` can be specified.',
        ),
      ),
      destinationDataset: v.pipe(
        v.string(),
        v.description(
          'The name of the dataset resource to create and write the redacted data to. * The destination dataset must not exist. * The destination dataset must be in the same location as the source dataset. De-identifying data across multiple locations is not supported.',
        ),
      ),
      gcsConfigUri: v.pipe(
        v.string(),
        v.description(
          "Cloud Storage location to read the JSON cloud.healthcare.deidentify.DeidentifyConfig from, overriding the default config. Must be of the form `gs://{bucket_id}/path/to/object`. The Cloud Storage location must grant the Cloud IAM role `roles/storage.objectViewer` to the project's Cloud Healthcare Service Agent service account. Only one of `config` and `gcs_config_uri` can be specified.",
        ),
      ),
    }),
  ),
  v.description('Redacts identifying information from the specified dataset.'),
)

export type DeidentifyDatasetRequest = v.InferOutput<typeof DeidentifyDatasetRequestSchema>

export const DicomFilterConfigSchema = v.pipe(
  v.partial(
    v.object({
      resourcePathsGcsUri: v.pipe(
        v.string(),
        v.description(
          'The Cloud Storage location of the filter configuration file. The `gcs_uri` must be in the format `gs://bucket/path/to/object`. The filter configuration file must contain a list of resource paths separated by newline characters (\\n or \\r\\n). Each resource path must be in the format "/studies/{studyUID}[/series/{seriesUID}[/instances/{instanceUID}]]" The Cloud Healthcare API service account must have the `roles/storage.objectViewer` Cloud IAM role for this Cloud Storage location.',
        ),
      ),
    }),
  ),
  v.description('Specifies the filter configuration for DICOM resources.'),
)

export type DicomFilterConfig = v.InferOutput<typeof DicomFilterConfigSchema>

export const DeidentifyDicomStoreRequestSchema = v.pipe(
  v.partial(
    v.object({
      config: v.pipe(
        DeidentifyConfigSchema,
        v.description(
          'Deidentify configuration. Only one of `config` and `gcs_config_uri` can be specified.',
        ),
      ),
      destinationStore: v.pipe(
        v.string(),
        v.description(
          'The name of the DICOM store to create and write the redacted data to. For example, `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/dicomStores/{dicom_store_id}`. * The destination dataset must exist. * The source dataset and destination dataset must both reside in the same location. De-identifying data across multiple locations is not supported. * The destination DICOM store must not exist. * The caller must have the necessary permissions to create the destination DICOM store.',
        ),
      ),
      filterConfig: v.pipe(DicomFilterConfigSchema, v.description('Filter configuration.')),
      gcsConfigUri: v.pipe(
        v.string(),
        v.description(
          "Cloud Storage location to read the JSON cloud.healthcare.deidentify.DeidentifyConfig from, overriding the default config. Must be of the form `gs://{bucket_id}/path/to/object`. The Cloud Storage location must grant the Cloud IAM role `roles/storage.objectViewer` to the project's Cloud Healthcare Service Agent service account. Only one of `config` and `gcs_config_uri` can be specified.",
        ),
      ),
    }),
  ),
  v.description('Creates a new DICOM store with sensitive information de-identified.'),
)

export type DeidentifyDicomStoreRequest = v.InferOutput<typeof DeidentifyDicomStoreRequestSchema>

export const ResourcesSchema = v.pipe(
  v.partial(
    v.object({
      resources: v.pipe(
        v.array(v.string()),
        v.description('List of resources IDs. For example, "Patient/1234".'),
      ),
    }),
  ),
  v.description('A list of FHIR resources.'),
)

export type Resources = v.InferOutput<typeof ResourcesSchema>

export const FhirFilterSchema = v.pipe(
  v.partial(
    v.object({
      resources: v.pipe(
        ResourcesSchema,
        v.description(
          'List of resources to include in the output. If this list is empty or not specified, all resources are included in the output.',
        ),
      ),
    }),
  ),
  v.description('Filter configuration.'),
)

export type FhirFilter = v.InferOutput<typeof FhirFilterSchema>

export const DeidentifyFhirStoreRequestSchema = v.pipe(
  v.partial(
    v.object({
      config: v.pipe(
        DeidentifyConfigSchema,
        v.description(
          'Deidentify configuration. Only one of `config` and `gcs_config_uri` can be specified.',
        ),
      ),
      destinationStore: v.pipe(
        v.string(),
        v.description(
          'The name of the FHIR store to create and write the redacted data to. For example, `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/fhirStores/{fhir_store_id}`. * The destination dataset must exist. * The source dataset and destination dataset must both reside in the same location. De-identifying data across multiple locations is not supported. * The destination FHIR store must exist. * The caller must have the healthcare.fhirResources.update permission to write to the destination FHIR store.',
        ),
      ),
      gcsConfigUri: v.pipe(
        v.string(),
        v.description(
          "Cloud Storage location to read the JSON cloud.healthcare.deidentify.DeidentifyConfig from, overriding the default config. Must be of the form `gs://{bucket_id}/path/to/object`. The Cloud Storage location must grant the Cloud IAM role `roles/storage.objectViewer` to the project's Cloud Healthcare Service Agent service account. Only one of `config` and `gcs_config_uri` can be specified.",
        ),
      ),
      resourceFilter: v.pipe(
        FhirFilterSchema,
        v.description(
          'A filter specifying the resources to include in the output. If not specified, all resources are included in the output.',
        ),
      ),
      skipModifiedResources: v.pipe(
        v.boolean(),
        v.description(
          'If true, skips resources that are created or modified after the de-identify operation is created.',
        ),
      ),
    }),
  ),
  v.description('Creates a new FHIR store with sensitive information de-identified.'),
)

export type DeidentifyFhirStoreRequest = v.InferOutput<typeof DeidentifyFhirStoreRequestSchema>

export const DeidentifySummarySchema = v.pipe(
  v.partial(v.object({})),
  v.description('Contains a detailed summary of the Deidentify operation.'),
)

export type DeidentifySummary = v.InferOutput<typeof DeidentifySummarySchema>

export const NotificationConfigSchema = v.pipe(
  v.partial(
    v.object({
      pubsubTopic: v.pipe(
        v.string(),
        v.description(
          "The [Pub/Sub](https://cloud.google.com/pubsub/docs/) topic that notifications of changes are published on. Supplied by the client. PubsubMessage.Data contains the resource name. PubsubMessage.MessageId is the ID of this message. It is guaranteed to be unique within the topic. PubsubMessage.PublishTime is the time at which the message was published. Notifications are only sent if the topic is non-empty. [Topic names](https://cloud.google.com/pubsub/docs/overview#names) must be scoped to a project. Cloud Healthcare API service account must have publisher permissions on the given Pub/Sub topic. Not having adequate permissions causes the calls that send notifications to fail. If a notification can't be published to Pub/Sub, errors are logged to Cloud Logging (see [Viewing error logs in Cloud Logging](https://cloud.google.com/healthcare/docs/how-tos/logging)). If the number of errors exceeds a certain rate, some aren't submitted. Note that not all operations trigger notifications, see [Configuring Pub/Sub notifications](https://cloud.google.com/healthcare/docs/how-tos/pubsub) for specific details.",
        ),
      ),
      sendForBulkImport: v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether or not to send Pub/Sub notifications on bulk import. Only supported for DICOM imports.',
        ),
      ),
    }),
  ),
  v.description('Specifies where to send notifications upon changes to a data store.'),
)

export type NotificationConfig = v.InferOutput<typeof NotificationConfigSchema>

export const GoogleCloudHealthcareV1beta1DicomBigQueryDestinationSchema = v.pipe(
  v.partial(
    v.object({
      force: v.pipe(
        v.boolean(),
        v.description(
          'Use `write_disposition` instead. If `write_disposition` is specified, this parameter is ignored. force=false is equivalent to write_disposition=WRITE_EMPTY and force=true is equivalent to write_disposition=WRITE_TRUNCATE.',
        ),
      ),
      tableUri: v.pipe(
        v.string(),
        v.description(
          'BigQuery URI to a table, up to 2000 characters long, in the format `bq://projectId.bqDatasetId.tableId`',
        ),
      ),
      writeDisposition: v.pipe(
        v.picklist([
          'WRITE_DISPOSITION_UNSPECIFIED',
          'WRITE_EMPTY',
          'WRITE_TRUNCATE',
          'WRITE_APPEND',
        ]),
        v.description(
          'Determines whether the existing table in the destination is to be overwritten or appended to. If a write_disposition is specified, the `force` parameter is ignored.',
        ),
      ),
    }),
  ),
  v.description('The BigQuery table where the server writes output.'),
)

export type GoogleCloudHealthcareV1beta1DicomBigQueryDestination = v.InferOutput<
  typeof GoogleCloudHealthcareV1beta1DicomBigQueryDestinationSchema
>

export const GoogleCloudHealthcareV1beta1DicomStreamConfigSchema = v.pipe(
  v.partial(
    v.object({
      bigqueryDestination: v.pipe(
        GoogleCloudHealthcareV1beta1DicomBigQueryDestinationSchema,
        v.description(
          "Results are appended to this table. The server creates a new table in the given BigQuery dataset if the specified table does not exist. To enable the Cloud Healthcare API to write to your BigQuery table, you must give the Cloud Healthcare API service account the bigquery.dataEditor role. The service account is: `service-{PROJECT_NUMBER}@gcp-sa-healthcare.iam.gserviceaccount.com`. The PROJECT_NUMBER identifies the project that the DICOM store resides in. To get the project number, go to the Cloud Console Dashboard. It is recommended to not have a custom schema in the destination table which could conflict with the schema created by the Cloud Healthcare API. Instance deletions are not applied to the destination table. The destination's table schema will be automatically updated in case a new instance's data is incompatible with the current schema. The schema should not be updated manually as this can cause incompatibilies that cannot be resolved automatically. One resolution in this case is to delete the incompatible table and let the server recreate one, though the newly created table only contains data after the table recreation. BigQuery imposes a 1 MB limit on streaming insert row size, therefore any instance that generates more than 1 MB of BigQuery data will not be streamed. If an instance cannot be streamed to BigQuery, errors will be logged to Cloud Logging (see [Viewing error logs in Cloud Logging](https://cloud.google.com/healthcare/docs/how-tos/logging)).",
        ),
      ),
    }),
  ),
  v.description('StreamConfig specifies configuration for a streaming DICOM export.'),
)

export type GoogleCloudHealthcareV1beta1DicomStreamConfig = v.InferOutput<
  typeof GoogleCloudHealthcareV1beta1DicomStreamConfigSchema
>

export const DicomStoreSchema = v.pipe(
  v.partial(
    v.object({
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'User-supplied key-value pairs used to organize DICOM stores. Label keys must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: \\p{Ll}\\p{Lo}{0,62} Label values are optional, must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} No more than 64 labels can be associated with a given store.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Resource name of the DICOM store, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/dicomStores/{dicom_store_id}`.',
        ),
      ),
      notificationConfig: v.pipe(
        NotificationConfigSchema,
        v.description('Notification destination for new DICOM instances. Supplied by the client.'),
      ),
      streamConfigs: v.pipe(
        v.array(GoogleCloudHealthcareV1beta1DicomStreamConfigSchema),
        v.description(
          'A list of streaming configs used to configure the destination of streaming exports for every DICOM instance insertion in this DICOM store. After a new config is added to `stream_configs`, DICOM instance insertions are streamed to the new destination. When a config is removed from `stream_configs`, the server stops streaming to that destination. Each config must contain a unique destination.',
        ),
      ),
    }),
  ),
  v.description('Represents a DICOM store.'),
)

export type DicomStore = v.InferOutput<typeof DicomStoreSchema>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const GoogleCloudHealthcareV1beta1AnnotationBigQueryDestinationSchema = v.pipe(
  v.partial(
    v.object({
      force: v.pipe(
        v.boolean(),
        v.description(
          'Use `write_disposition` instead. If `write_disposition` is specified, this parameter is ignored. force=false is equivalent to write_disposition=WRITE_EMPTY and force=true is equivalent to write_disposition=WRITE_TRUNCATE.',
        ),
      ),
      schemaType: v.pipe(
        v.picklist(['SCHEMA_TYPE_UNSPECIFIED', 'SIMPLE']),
        v.description('Specifies the schema format to export.'),
      ),
      tableUri: v.pipe(
        v.string(),
        v.description(
          'BigQuery URI to a table, up to 2000 characters long, must be of the form bq://projectId.bqDatasetId.tableId.',
        ),
      ),
      writeDisposition: v.pipe(
        v.picklist([
          'WRITE_DISPOSITION_UNSPECIFIED',
          'WRITE_EMPTY',
          'WRITE_TRUNCATE',
          'WRITE_APPEND',
        ]),
        v.description(
          'Determines if existing data in the destination dataset is overwritten, appended to, or not written if the tables contain data. If a write_disposition is specified, the `force` parameter is ignored.',
        ),
      ),
    }),
  ),
  v.description('The BigQuery table for export.'),
)

export type GoogleCloudHealthcareV1beta1AnnotationBigQueryDestination = v.InferOutput<
  typeof GoogleCloudHealthcareV1beta1AnnotationBigQueryDestinationSchema
>

export const FilterListSchema = v.pipe(
  v.partial(
    v.object({
      infoTypes: v.pipe(
        v.array(v.string()),
        v.description(
          'These infoTypes are based on after the `eval_info_type_mapping` and `golden_info_type_mapping`.',
        ),
      ),
    }),
  ),
  v.description('List of infoTypes to be filtered.'),
)

export type FilterList = v.InferOutput<typeof FilterListSchema>

export const InfoTypeConfigSchema = v.pipe(
  v.partial(
    v.object({
      evaluateList: FilterListSchema,
      ignoreList: FilterListSchema,
      strictMatching: v.pipe(
        v.boolean(),
        v.description(
          'If `TRUE`, infoTypes described by `filter` are used for evaluation. Otherwise, infoTypes are not considered for evaluation. For example: * Annotated text: "Toronto is a location" * Finding 1: `{"infoType": "PERSON", "quote": "Toronto", "start": 0, "end": 7}` * Finding 2: `{"infoType": "CITY", "quote": "Toronto", "start": 0, "end": 7}` * Finding 3: `{}` * Ground truth: `{"infoType": "LOCATION", "quote": "Toronto", "start": 0, "end": 7}` When `strict_matching` is `TRUE`: * Finding 1: 1 false positive * Finding 2: 1 false positive * Finding 3: 1 false negative When `strict_matching` is `FALSE`: * Finding 1: 1 true positive * Finding 2: 1 true positive * Finding 3: 1 false negative',
        ),
      ),
    }),
  ),
  v.description(
    'Specifies how to use infoTypes for evaluation. For example, a user might only want to evaluate `PERSON`, `LOCATION`, and `AGE`.',
  ),
)

export type InfoTypeConfig = v.InferOutput<typeof InfoTypeConfigSchema>

export const EvaluateAnnotationStoreRequestSchema = v.pipe(
  v.partial(
    v.object({
      bigqueryDestination: v.pipe(
        GoogleCloudHealthcareV1beta1AnnotationBigQueryDestinationSchema,
        v.description(
          'The BigQuery table where the server writes the output. BigQueryDestination requires the `roles/bigquery.dataEditor` and `roles/bigquery.jobUser` Cloud IAM roles.',
        ),
      ),
      evalInfoTypeMapping: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Optional. InfoType mapping for `eval_store`. Different resources can map to the same infoType. For example, `PERSON_NAME`, `PERSON`, `NAME`, and `HUMAN` are different. To map all of these into a single infoType (such as `PERSON_NAME`), specify the following mapping: ``` info_type_mapping["PERSON"] = "PERSON_NAME" info_type_mapping["NAME"] = "PERSON_NAME" info_type_mapping["HUMAN"] = "PERSON_NAME" ``` Unmentioned infoTypes, such as `DATE`, are treated as identity mapping. For example: ``` info_type_mapping["DATE"] = "DATE" ``` InfoTypes are case-insensitive.',
        ),
      ),
      goldenInfoTypeMapping: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Optional. Similar to `eval_info_type_mapping`, infoType mapping for `golden_store`.',
        ),
      ),
      goldenStore: v.pipe(
        v.string(),
        v.description(
          'The Annotation store to use as ground truth, in the format of `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/annotationStores/{annotation_store_id}`.',
        ),
      ),
      infoTypeConfig: InfoTypeConfigSchema,
    }),
  ),
  v.description(
    'Request to evaluate an Annotation store against a ground truth [Annotation store].',
  ),
)

export type EvaluateAnnotationStoreRequest = v.InferOutput<
  typeof EvaluateAnnotationStoreRequestSchema
>

export const EvaluateAnnotationStoreResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Response for successful Annotation store evaluation operations. This structure is included in the response upon operation completion.',
  ),
)

export type EvaluateAnnotationStoreResponse = v.InferOutput<
  typeof EvaluateAnnotationStoreResponseSchema
>

export const EvaluateUserConsentsRequestSchema = v.pipe(
  v.partial(
    v.object({
      consentList: v.pipe(
        ConsentListSchema,
        v.description(
          'Optional. Specific Consents to evaluate the access request against. These Consents must have the same `user_id` as the User data mappings being evalauted, must exist in the current `consent_store`, and must have a `state` of either `ACTIVE` or `DRAFT`. A maximum of 100 Consents can be provided here. If unspecified, all `ACTIVE` unexpired Consents in the current `consent_store` will be evaluated.',
        ),
      ),
      pageSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Optional. Limit on the number of User data mappings to return in a single response. If not specified, 100 is used. May not be larger than 1000.',
        ),
      ),
      pageToken: v.pipe(
        v.string(),
        v.description(
          'Optional. Token to retrieve the next page of results, or empty to get the first page.',
        ),
      ),
      requestAttributes: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Required. The values of request attributes associated with this access request.',
        ),
      ),
      resourceAttributes: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Optional. The values of resource attributes associated with the resources being requested. If no values are specified, then all resources are queried.',
        ),
      ),
      responseView: v.pipe(
        v.picklist(['RESPONSE_VIEW_UNSPECIFIED', 'BASIC', 'FULL']),
        v.description(
          'Optional. The view for EvaluateUserConsentsResponse. If unspecified, defaults to `BASIC` and returns `consented` as `TRUE` or `FALSE`.',
        ),
      ),
      userId: v.pipe(v.string(), v.description('Required. User ID to evaluate consents for.')),
    }),
  ),
  v.description(
    "Evaluate a user's Consents for all matching User data mappings. Note: User data mappings are indexed asynchronously, causing slight delays between the time mappings are created or updated and when they are included in EvaluateUserConsents results.",
  ),
)

export type EvaluateUserConsentsRequest = v.InferOutput<typeof EvaluateUserConsentsRequestSchema>

export const ResultSchema = v.pipe(
  v.partial(
    v.object({
      consentDetails: v.pipe(
        v.record(v.string(), ConsentEvaluationSchema),
        v.description('The resource names of all evaluated Consents mapped to their evaluation.'),
      ),
      consented: v.pipe(
        v.boolean(),
        v.description('Whether the resource is consented for the given use.'),
      ),
      dataId: v.pipe(v.string(), v.description('The unique identifier of the evaluated resource.')),
    }),
  ),
  v.description('The consent evaluation result for a single `data_id`.'),
)

export type Result = v.InferOutput<typeof ResultSchema>

export const EvaluateUserConsentsResponseSchema = v.partial(
  v.object({
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'Token to retrieve the next page of results, or empty if there are no more results in the list. This token is valid for 72 hours after it is created.',
      ),
    ),
    results: v.pipe(
      v.array(ResultSchema),
      v.description('The consent evaluation result for each `data_id`.'),
    ),
  }),
)

export type EvaluateUserConsentsResponse = v.InferOutput<typeof EvaluateUserConsentsResponseSchema>

export const GoogleCloudHealthcareV1beta1AnnotationGcsDestinationSchema = v.pipe(
  v.partial(
    v.object({
      uriPrefix: v.pipe(
        v.string(),
        v.description(
          'The Cloud Storage destination to export to. URI for a Cloud Storage directory where the server writes result files, in the format `gs://{bucket-id}/{path/to/destination/dir}`. If there is no trailing slash, the service appends one when composing the object path. The user is responsible for creating the Cloud Storage bucket referenced in `uri_prefix`.',
        ),
      ),
    }),
  ),
  v.description('The Cloud Storage location for export.'),
)

export type GoogleCloudHealthcareV1beta1AnnotationGcsDestination = v.InferOutput<
  typeof GoogleCloudHealthcareV1beta1AnnotationGcsDestinationSchema
>

export const ExportAnnotationsRequestSchema = v.pipe(
  v.partial(
    v.object({
      bigqueryDestination: v.pipe(
        GoogleCloudHealthcareV1beta1AnnotationBigQueryDestinationSchema,
        v.description(
          'The BigQuery output destination, which requires two IAM roles: `roles/bigquery.dataEditor` and `roles/bigquery.jobUser`.',
        ),
      ),
      gcsDestination: v.pipe(
        GoogleCloudHealthcareV1beta1AnnotationGcsDestinationSchema,
        v.description(
          'The Cloud Storage destination, which requires the `roles/storage.objectAdmin` Cloud IAM role.',
        ),
      ),
    }),
  ),
  v.description(
    'Request to export Annotations. The export operation is not atomic. If a failure occurs, any annotations already exported are not removed.',
  ),
)

export type ExportAnnotationsRequest = v.InferOutput<typeof ExportAnnotationsRequestSchema>

export const ExportAnnotationsResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Response for successful annotation export operations. This structure is included in response upon operation completion.',
  ),
)

export type ExportAnnotationsResponse = v.InferOutput<typeof ExportAnnotationsResponseSchema>

export const GoogleCloudHealthcareV1beta1DicomGcsDestinationSchema = v.pipe(
  v.partial(
    v.object({
      mimeType: v.pipe(
        v.string(),
        v.description(
          'MIME types supported by DICOM spec. Each file is written in the following format: `.../{study_id}/{series_id}/{instance_id}[/{frame_number}].{extension}` The frame_number component exists only for multi-frame instances. Supported MIME types are consistent with supported formats in DICOMweb: https://cloud.google.com/healthcare/docs/dicom#retrieve_transaction. Specifically, the following are supported: - application/dicom; transfer-syntax=1.2.840.10008.1.2.1 (uncompressed DICOM) - application/dicom; transfer-syntax=1.2.840.10008.1.2.4.50 (DICOM with embedded JPEG Baseline) - application/dicom; transfer-syntax=1.2.840.10008.1.2.4.90 (DICOM with embedded JPEG 2000 Lossless Only) - application/dicom; transfer-syntax=1.2.840.10008.1.2.4.91 (DICOM with embedded JPEG 2000)h - application/dicom; transfer-syntax=* (DICOM with no transcoding) - application/octet-stream; transfer-syntax=1.2.840.10008.1.2.1 (raw uncompressed PixelData) - application/octet-stream; transfer-syntax=* (raw PixelData in whatever format it was uploaded in) - image/jpeg; transfer-syntax=1.2.840.10008.1.2.4.50 (Consumer JPEG) - image/png The following extensions are used for output files: - application/dicom -> .dcm - image/jpeg -> .jpg - image/png -> .png - application/octet-stream -> no extension If unspecified, the instances are exported in the original DICOM format they were uploaded in.',
        ),
      ),
      uriPrefix: v.pipe(
        v.string(),
        v.description(
          'The Cloud Storage destination to export to. URI for a Cloud Storage directory where the server writes the result files, in the format `gs://{bucket-id}/{path/to/destination/dir}`). If there is no trailing slash, the service appends one when composing the object path. The user is responsible for creating the Cloud Storage bucket referenced in `uri_prefix`.',
        ),
      ),
    }),
  ),
  v.description(
    'The Cloud Storage location where the server writes the output and the export configuration.',
  ),
)

export type GoogleCloudHealthcareV1beta1DicomGcsDestination = v.InferOutput<
  typeof GoogleCloudHealthcareV1beta1DicomGcsDestinationSchema
>

export const ExportDicomDataRequestSchema = v.pipe(
  v.partial(
    v.object({
      bigqueryDestination: v.pipe(
        GoogleCloudHealthcareV1beta1DicomBigQueryDestinationSchema,
        v.description(
          "The BigQuery output destination. You can only export to a BigQuery dataset that's in the same project as the DICOM store you're exporting from. The Cloud Healthcare Service Agent requires two IAM roles on the BigQuery location: `roles/bigquery.dataEditor` and `roles/bigquery.jobUser`.",
        ),
      ),
      filterConfig: v.pipe(
        DicomFilterConfigSchema,
        v.description('Specifies the filter configuration.'),
      ),
      gcsDestination: v.pipe(
        GoogleCloudHealthcareV1beta1DicomGcsDestinationSchema,
        v.description(
          'The Cloud Storage output destination. The Cloud Healthcare Service Agent requires the `roles/storage.objectAdmin` Cloud IAM roles on the Cloud Storage location.',
        ),
      ),
    }),
  ),
  v.description(
    'Exports data from the specified DICOM store. If a given resource, such as a DICOM object with the same SOPInstance UID, already exists in the output, it is overwritten with the version in the source dataset. Exported DICOM data persists when the DICOM store from which it was exported is deleted.',
  ),
)

export type ExportDicomDataRequest = v.InferOutput<typeof ExportDicomDataRequestSchema>

export const ExportDicomDataResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Returns additional information in regards to a completed DICOM store export.'),
)

export type ExportDicomDataResponse = v.InferOutput<typeof ExportDicomDataResponseSchema>

export const GcsDestinationSchema = v.pipe(
  v.partial(
    v.object({
      contentStructure: v.pipe(
        v.picklist(['CONTENT_STRUCTURE_UNSPECIFIED', 'MESSAGE_JSON']),
        v.description('The format of the exported HL7v2 message files.'),
      ),
      messageView: v.pipe(
        v.picklist([
          'MESSAGE_VIEW_UNSPECIFIED',
          'RAW_ONLY',
          'PARSED_ONLY',
          'FULL',
          'SCHEMATIZED_ONLY',
          'BASIC',
        ]),
        v.description(
          'Specifies the parts of the Message resource to include in the export. If not specified, FULL is used.',
        ),
      ),
      uriPrefix: v.pipe(
        v.string(),
        v.description(
          'URI of an existing Cloud Storage directory where the server writes result files, in the format `gs://{bucket-id}/{path/to/destination/dir}`. If there is no trailing slash, the service appends one when composing the object path.',
        ),
      ),
    }),
  ),
  v.description(
    'The Cloud Storage output destination. The Cloud Healthcare Service Agent requires the `roles/storage.objectAdmin` Cloud IAM roles on the Cloud Storage location.',
  ),
)

export type GcsDestination = v.InferOutput<typeof GcsDestinationSchema>

export const ExportMessagesRequestSchema = v.pipe(
  v.partial(
    v.object({
      endTime: v.pipe(
        v.string(),
        v.description(
          'The end of the range in `send_time` (MSH.7, https://www.hl7.org/documentcenter/public_temp_2E58C1F9-1C23-BA17-0C6126475344DA9D/wg/conf/HL7MSH.htm) to process. If not specified, the time when the export is scheduled is used. This value has to come after the `start_time` defined below. Only messages whose `send_time` lies in the range `start_time` (inclusive) to `end_time` (exclusive) are exported.',
        ),
      ),
      gcsDestination: v.pipe(
        GcsDestinationSchema,
        v.description('Exports to a Cloud Storage destination.'),
      ),
      startTime: v.pipe(
        v.string(),
        v.description(
          'The start of the range in `send_time` (MSH.7, https://www.hl7.org/documentcenter/public_temp_2E58C1F9-1C23-BA17-0C6126475344DA9D/wg/conf/HL7MSH.htm) to process. If not specified, the UNIX epoch (1970-01-01T00:00:00Z) is used. This value has to come before the `end_time` defined below. Only messages whose `send_time` lies in the range `start_time` (inclusive) to `end_time` (exclusive) are exported.',
        ),
      ),
    }),
  ),
  v.description('Request to schedule an export.'),
)

export type ExportMessagesRequest = v.InferOutput<typeof ExportMessagesRequestSchema>

export const ExportMessagesResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Final response for the export operation. This structure is included in the response to describe the detailed outcome.',
  ),
)

export type ExportMessagesResponse = v.InferOutput<typeof ExportMessagesResponseSchema>

export const TimePartitioningSchema = v.pipe(
  v.partial(
    v.object({
      expirationMs: v.pipe(
        v.string(),
        v.description('Number of milliseconds for which to keep the storage for a partition.'),
      ),
      type: v.pipe(
        v.picklist(['PARTITION_TYPE_UNSPECIFIED', 'HOUR', 'DAY', 'MONTH', 'YEAR']),
        v.description('Type of partitioning.'),
      ),
    }),
  ),
  v.description('Configuration for FHIR BigQuery time-partitioned tables.'),
)

export type TimePartitioning = v.InferOutput<typeof TimePartitioningSchema>

export const SchemaConfigSchema = v.pipe(
  v.partial(
    v.object({
      lastUpdatedPartitionConfig: v.pipe(
        TimePartitioningSchema,
        v.description(
          "The configuration for exported BigQuery tables to be partitioned by FHIR resource's last updated time column.",
        ),
      ),
      recursiveStructureDepth: v.pipe(
        v.string(),
        v.description(
          'The depth for all recursive structures in the output analytics schema. For example, `concept` in the CodeSystem resource is a recursive structure; when the depth is 2, the CodeSystem table will have a column called `concept.concept` but not `concept.concept.concept`. If not specified or set to 0, the server will use the default value 2. The maximum depth allowed is 5.',
        ),
      ),
      schemaType: v.pipe(
        v.picklist(['SCHEMA_TYPE_UNSPECIFIED', 'LOSSLESS', 'ANALYTICS', 'ANALYTICS_V2']),
        v.description('Specifies the output schema type. Schema type is required.'),
      ),
    }),
  ),
  v.description(
    'Configuration for the FHIR BigQuery schema. Determines how the server generates the schema.',
  ),
)

export type SchemaConfig = v.InferOutput<typeof SchemaConfigSchema>

export const GoogleCloudHealthcareV1beta1FhirBigQueryDestinationSchema = v.pipe(
  v.partial(
    v.object({
      datasetUri: v.pipe(
        v.string(),
        v.description(
          'BigQuery URI to an existing dataset, up to 2000 characters long, in the format `bq://projectId.bqDatasetId`.',
        ),
      ),
      force: v.pipe(
        v.boolean(),
        v.description(
          'Use `write_disposition` instead. If `write_disposition` is specified, this parameter is ignored. force=false is equivalent to write_disposition=WRITE_EMPTY and force=true is equivalent to write_disposition=WRITE_TRUNCATE.',
        ),
      ),
      schemaConfig: v.pipe(
        SchemaConfigSchema,
        v.description('The configuration for the exported BigQuery schema.'),
      ),
      writeDisposition: v.pipe(
        v.picklist([
          'WRITE_DISPOSITION_UNSPECIFIED',
          'WRITE_EMPTY',
          'WRITE_TRUNCATE',
          'WRITE_APPEND',
        ]),
        v.description(
          'Determines if existing data in the destination dataset is overwritten, appended to, or not written if the tables contain data. If a write_disposition is specified, the `force` parameter is ignored.',
        ),
      ),
    }),
  ),
  v.description('The configuration for exporting to BigQuery.'),
)

export type GoogleCloudHealthcareV1beta1FhirBigQueryDestination = v.InferOutput<
  typeof GoogleCloudHealthcareV1beta1FhirBigQueryDestinationSchema
>

export const GoogleCloudHealthcareV1beta1FhirGcsDestinationSchema = v.pipe(
  v.partial(
    v.object({
      uriPrefix: v.pipe(
        v.string(),
        v.description(
          'URI for a Cloud Storage directory where result files should be written (in the format `gs://{bucket-id}/{path/to/destination/dir}`). If there is no trailing slash, the service appends one when composing the object path. The Cloud Storage bucket referenced in `uri_prefix` must exist or an error occurs.',
        ),
      ),
    }),
  ),
  v.description('The configuration for exporting to Cloud Storage.'),
)

export type GoogleCloudHealthcareV1beta1FhirGcsDestination = v.InferOutput<
  typeof GoogleCloudHealthcareV1beta1FhirGcsDestinationSchema
>

export const ExportResourcesRequestSchema = v.pipe(
  v.partial(
    v.object({
      _since: v.pipe(
        v.string(),
        v.description(
          'If provided, only resources updated after this time are exported. The time uses the format YYYY-MM-DDThh:mm:ss.sss+zz:zz. For example, `2015-02-07T13:28:17.239+02:00` or `2017-01-01T00:00:00Z`. The time must be specified to the second and include a time zone.',
        ),
      ),
      _type: v.pipe(
        v.string(),
        v.description(
          'String of comma-delimited FHIR resource types. If provided, only resources of the specified resource type(s) are exported.',
        ),
      ),
      bigqueryDestination: v.pipe(
        GoogleCloudHealthcareV1beta1FhirBigQueryDestinationSchema,
        v.description(
          'The BigQuery output destination. The Cloud Healthcare Service Agent requires two IAM roles on the BigQuery location: `roles/bigquery.dataEditor` and `roles/bigquery.jobUser`. The output is one BigQuery table per resource type. Unlike when setting `BigQueryDestination` for `StreamConfig`, `ExportResources` does not create BigQuery views.',
        ),
      ),
      gcsDestination: v.pipe(
        GoogleCloudHealthcareV1beta1FhirGcsDestinationSchema,
        v.description(
          'The Cloud Storage output destination. The Cloud Healthcare Service Agent requires the `roles/storage.objectAdmin` Cloud IAM roles on the Cloud Storage location. The exported outputs are organized by FHIR resource types. The server creates one object per resource type. Each object contains newline delimited JSON, and each line is a FHIR resource.',
        ),
      ),
    }),
  ),
  v.description('Request to export resources.'),
)

export type ExportResourcesRequest = v.InferOutput<typeof ExportResourcesRequestSchema>

export const FhirNotificationConfigSchema = v.pipe(
  v.partial(
    v.object({
      pubsubTopic: v.pipe(
        v.string(),
        v.description(
          "The [Pub/Sub](https://cloud.google.com/pubsub/docs/) topic that notifications of changes are published on. Supplied by the client. The notification is a `PubsubMessage` with the following fields: * `PubsubMessage.Data` contains the resource name. * `PubsubMessage.MessageId` is the ID of this notification. It is guaranteed to be unique within the topic. * `PubsubMessage.PublishTime` is the time when the message was published. Note that notifications are only sent if the topic is non-empty. [Topic names](https://cloud.google.com/pubsub/docs/overview#names) must be scoped to a project. The Cloud Healthcare API service account, service-@gcp-sa-healthcare.iam.gserviceaccount.com, must have publisher permissions on the given Pub/Sub topic. Not having adequate permissions causes the calls that send notifications to fail (https://cloud.google.com/healthcare-api/docs/permissions-healthcare-api-gcp-products#dicom_fhir_and_hl7v2_store_cloud_pubsub_permissions). If a notification can't be published to Pub/Sub, errors are logged to Cloud Logging. For more information, see [Viewing error logs in Cloud Logging](https://cloud.google.com/healthcare-api/docs/how-tos/logging).",
        ),
      ),
      sendFullResource: v.pipe(
        v.boolean(),
        v.description(
          'Whether to send full FHIR resource to this Pub/Sub topic for Create and Update operation. Note that setting this to true does not guarantee that all resources will be sent in the format of full FHIR resource. When a resource change is too large or during heavy traffic, only the resource name will be sent. Clients should always check the "payloadType" label from a Pub/Sub message to determine whether it needs to fetch the full resource as a separate operation.',
        ),
      ),
    }),
  ),
  v.description('Contains the configuration for FHIR notifications.'),
)

export type FhirNotificationConfig = v.InferOutput<typeof FhirNotificationConfigSchema>

export const SearchParameterSchema = v.pipe(
  v.partial(
    v.object({
      canonicalUrl: v.pipe(
        v.string(),
        v.description('The canonical url of the search parameter resource.'),
      ),
      parameter: v.pipe(
        v.string(),
        v.description(
          'The versioned name of the search parameter resource. The format is projects/{project-id}/locations/{location}/datasets/{dataset-id}/fhirStores/{fhirStore-id}/fhir/SearchParameter/{resource-id}/_history/{version-id} For fhir stores with disable_resource_versioning=true, the format is projects/{project-id}/locations/{location}/datasets/{dataset-id}/fhirStores/{fhirStore-id}/fhir/SearchParameter/{resource-id}/',
        ),
      ),
    }),
  ),
  v.description('Contains the versioned name and the URL for one SearchParameter.'),
)

export type SearchParameter = v.InferOutput<typeof SearchParameterSchema>

export const SearchConfigSchema = v.pipe(
  v.partial(
    v.object({
      searchParameters: v.pipe(
        v.array(SearchParameterSchema),
        v.description(
          'A list of search parameters in this FHIR store that are used to configure this FHIR store.',
        ),
      ),
    }),
  ),
  v.description('Contains the configuration for FHIR search.'),
)

export type SearchConfig = v.InferOutput<typeof SearchConfigSchema>

export const StreamConfigSchema = v.pipe(
  v.partial(
    v.object({
      bigqueryDestination: v.pipe(
        GoogleCloudHealthcareV1beta1FhirBigQueryDestinationSchema,
        v.description(
          'The destination BigQuery structure that contains both the dataset location and corresponding schema config. The output is organized in one table per resource type. The server reuses the existing tables (if any) that are named after the resource types, e.g. "Patient", "Observation". When there is no existing table for a given resource type, the server attempts to create one. When a table schema doesn\'t align with the schema config, either because of existing incompatible schema or out of band incompatible modification, the server does not stream in new data. One resolution in this case is to delete the incompatible table and let the server recreate one, though the newly created table only contains data after the table recreation. BigQuery imposes a 1 MB limit on streaming insert row size, therefore any resource mutation that generates more than 1 MB of BigQuery data will not be streamed. Results are written to BigQuery tables according to the parameters in BigQueryDestination.WriteDisposition. Different versions of the same resource are distinguishable by the meta.versionId and meta.lastUpdated columns. The operation (CREATE/UPDATE/DELETE) that results in the new version is recorded in the meta.tag. The tables contain all historical resource versions since streaming was enabled. For query convenience, the server also creates one view per table of the same name containing only the current resource version. The streamed data in the BigQuery dataset is not guaranteed to be completely unique. The combination of the id and meta.versionId columns should ideally identify a single unique row. But in rare cases, duplicates may exist. At query time, users may use the SQL select statement to keep only one of the duplicate rows given an id and meta.versionId pair. Alternatively, the server created view mentioned above also filters out duplicates. If a resource mutation cannot be streamed to BigQuery, errors will be logged to Cloud Logging (see [Viewing error logs in Cloud Logging](https://cloud.google.com/healthcare/docs/how-tos/logging)).',
        ),
      ),
      deidentifiedStoreDestination: v.pipe(
        DeidentifiedStoreDestinationSchema,
        v.description(
          "The destination FHIR store for de-identified resources. After this field is added, all subsequent creates/updates/patches to the source store will be de-identified using the provided configuration and applied to the destination store. Importing resources to the source store will not trigger the streaming. If the source store already contains resources when this option is enabled, those resources will not be copied to the destination store unless they are subsequently updated. This may result in invalid references in the destination store. Before adding this config, you must grant the healthcare.fhirResources.update permission on the destination store to your project's **Cloud Healthcare Service Agent** [service account](https://cloud.google.com/healthcare/docs/how-tos/permissions-healthcare-api-gcp-products#the_cloud_healthcare_service_agent). The destination store must set enable_update_create to true. The destination store must have disable_referential_integrity set to true. If a resource cannot be de-identified, errors will be logged to Cloud Logging (see [Viewing error logs in Cloud Logging](https://cloud.google.com/healthcare/docs/how-tos/logging)).",
        ),
      ),
      resourceTypes: v.pipe(
        v.array(v.string()),
        v.description(
          'Supply a FHIR resource type (such as "Patient" or "Observation"). See https://www.hl7.org/fhir/valueset-resource-types.html for a list of all FHIR resource types. The server treats an empty list as an intent to stream all the supported resource types in this FHIR store.',
        ),
      ),
    }),
  ),
  v.description('Contains configuration for streaming FHIR export.'),
)

export type StreamConfig = v.InferOutput<typeof StreamConfigSchema>

export const ValidationConfigSchema = v.pipe(
  v.partial(
    v.object({
      disableFhirpathValidation: v.pipe(
        v.boolean(),
        v.description(
          'Whether to disable FHIRPath validation for incoming resources. Set this to true to disable checking incoming resources for conformance against FHIRPath requirement defined in the FHIR specification. This property only affects resource types that do not have profiles configured for them, any rules in enabled implementation guides will still be enforced.',
        ),
      ),
      disableProfileValidation: v.pipe(
        v.boolean(),
        v.description(
          'Whether to disable profile validation for this FHIR store. Set this to true to disable checking incoming resources for conformance against StructureDefinitions in this FHIR store.',
        ),
      ),
      disableReferenceTypeValidation: v.pipe(
        v.boolean(),
        v.description(
          'Whether to disable reference type validation for incoming resources. Set this to true to disable checking incoming resources for conformance against reference type requirement defined in the FHIR specification. This property only affects resource types that do not have profiles configured for them, any rules in enabled implementation guides will still be enforced.',
        ),
      ),
      disableRequiredFieldValidation: v.pipe(
        v.boolean(),
        v.description(
          'Whether to disable required fields validation for incoming resources. Set this to true to disable checking incoming resources for conformance against required fields requirement defined in the FHIR specification. This property only affects resource types that do not have profiles configured for them, any rules in enabled implementation guides will still be enforced.',
        ),
      ),
      enabledImplementationGuides: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of ImplementationGuide URLs in this FHIR store that are used to configure the profiles to use for validation. For example, to use the US Core profiles for validation, set `enabled_implementation_guides` to `["http://hl7.org/fhir/us/core/ImplementationGuide/ig"]`. If `enabled_implementation_guides` is empty or omitted, then incoming resources are only required to conform to the base FHIR profiles. Otherwise, a resource must conform to at least one profile listed in the `global` property of one of the enabled ImplementationGuides. The Cloud Healthcare API does not currently enforce all of the rules in a StructureDefinition. The following rules are supported: - min/max - minValue/maxValue - maxLength - type - fixed[x] - pattern[x] on simple types - slicing, when using "value" as the discriminator type When a URL cannot be resolved (for example, in a type assertion), the server does not return an error.',
        ),
      ),
    }),
  ),
  v.description('Contains the configuration for FHIR profiles and validation.'),
)

export type ValidationConfig = v.InferOutput<typeof ValidationConfigSchema>

export const FhirStoreSchema = v.pipe(
  v.partial(
    v.object({
      complexDataTypeReferenceParsing: v.pipe(
        v.picklist(['COMPLEX_DATA_TYPE_REFERENCE_PARSING_UNSPECIFIED', 'DISABLED', 'ENABLED']),
        v.description(
          'Enable parsing of references within complex FHIR data types such as Extensions. If this value is set to ENABLED, then features like referential integrity and Bundle reference rewriting apply to all references. If this flag has not been specified the behavior of the FHIR store will not change, references in complex data types will not be parsed. New stores will have this value set to ENABLED after a notification period. Warning: turning on this flag causes processing existing resources to fail if they contain references to non-existent resources.',
        ),
      ),
      defaultSearchHandlingStrict: v.pipe(
        v.boolean(),
        v.description(
          'If true, overrides the default search behavior for this FHIR store to `handling=strict` which returns an error for unrecognized search parameters. If false, uses the FHIR specification default `handling=lenient` which ignores unrecognized search parameters. The handling can always be changed from the default on an individual API call by setting the HTTP header `Prefer: handling=strict` or `Prefer: handling=lenient`.',
        ),
      ),
      disableReferentialIntegrity: v.pipe(
        v.boolean(),
        v.description(
          'Immutable. Whether to disable referential integrity in this FHIR store. This field is immutable after FHIR store creation. The default value is false, meaning that the API enforces referential integrity and fails the requests that result in inconsistent state in the FHIR store. When this field is set to true, the API skips referential integrity checks. Consequently, operations that rely on references, such as GetPatientEverything, do not return all the results if broken references exist.',
        ),
      ),
      disableResourceVersioning: v.pipe(
        v.boolean(),
        v.description(
          'Immutable. Whether to disable resource versioning for this FHIR store. This field can not be changed after the creation of FHIR store. If set to false, which is the default behavior, all write operations cause historical versions to be recorded automatically. The historical versions can be fetched through the history APIs, but cannot be updated. If set to true, no historical versions are kept. The server sends errors for attempts to read the historical versions.',
        ),
      ),
      enableUpdateCreate: v.pipe(
        v.boolean(),
        v.description(
          'Whether this FHIR store has the [updateCreate capability](https://www.hl7.org/fhir/capabilitystatement-definitions.html#CapabilityStatement.rest.resource.updateCreate). This determines if the client can use an Update operation to create a new resource with a client-specified ID. If false, all IDs are server-assigned through the Create operation and attempts to update a non-existent resource return errors. It is strongly advised not to include or encode any sensitive data such as patient identifiers in client-specified resource IDs. Those IDs are part of the FHIR resource path recorded in Cloud audit logs and Pub/Sub notifications. Those IDs can also be contained in reference fields within other resources.',
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'User-supplied key-value pairs used to organize FHIR stores. Label keys must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: \\p{Ll}\\p{Lo}{0,62} Label values are optional, must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} No more than 64 labels can be associated with a given store.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. Resource name of the FHIR store, of the form `projects/{project_id}/datasets/{dataset_id}/fhirStores/{fhir_store_id}`.',
        ),
      ),
      notificationConfig: v.pipe(
        NotificationConfigSchema,
        v.description(
          'If non-empty, publish all resource modifications of this FHIR store to this destination. The Pub/Sub message attributes contain a map with a string describing the action that has triggered the notification. For example, "action":"CreateResource". Deprecated. Use `notification_configs` instead.',
        ),
      ),
      notificationConfigs: v.pipe(
        v.array(FhirNotificationConfigSchema),
        v.description(
          'Specifies where and whether to send notifications upon changes to a Fhir store.',
        ),
      ),
      searchConfig: v.pipe(
        SearchConfigSchema,
        v.description('Configuration for how FHIR resources can be searched.'),
      ),
      streamConfigs: v.pipe(
        v.array(StreamConfigSchema),
        v.description(
          "A list of streaming configs that configure the destinations of streaming export for every resource mutation in this FHIR store. Each store is allowed to have up to 10 streaming configs. After a new config is added, the next resource mutation is streamed to the new location in addition to the existing ones. When a location is removed from the list, the server stops streaming to that location. Before adding a new config, you must add the required [`bigquery.dataEditor`](https://cloud.google.com/bigquery/docs/access-control#bigquery.dataEditor) role to your project's **Cloud Healthcare Service Agent** [service account](https://cloud.google.com/iam/docs/service-accounts). Some lag (typically on the order of dozens of seconds) is expected before the results show up in the streaming destination.",
        ),
      ),
      validationConfig: v.pipe(
        ValidationConfigSchema,
        v.description(
          'Configuration for how to validate incoming FHIR resources against configured profiles.',
        ),
      ),
      version: v.pipe(
        v.picklist(['VERSION_UNSPECIFIED', 'DSTU2', 'STU3', 'R4']),
        v.description(
          'Immutable. The FHIR specification version that this FHIR store supports natively. This field is immutable after store creation. Requests are rejected if they contain FHIR resources of a different version. Version is required for every FHIR store.',
        ),
      ),
    }),
  ),
  v.description('Represents a FHIR store.'),
)

export type FhirStore = v.InferOutput<typeof FhirStoreSchema>

export const FhirStoreMetricSchema = v.pipe(
  v.partial(
    v.object({
      count: v.pipe(
        v.string(),
        v.description('The total count of FHIR resources in the store of this resource type.'),
      ),
      resourceType: v.pipe(
        v.string(),
        v.description('The FHIR resource type this metric applies to.'),
      ),
      structuredStorageSizeBytes: v.pipe(
        v.string(),
        v.description(
          'The total amount of structured storage used by FHIR resources of this resource type in the store.',
        ),
      ),
    }),
  ),
  v.description('Count of resources and total storage size by type for a given FHIR store.'),
)

export type FhirStoreMetric = v.InferOutput<typeof FhirStoreMetricSchema>

export const FhirStoreMetricsSchema = v.pipe(
  v.partial(
    v.object({
      metrics: v.pipe(
        v.array(FhirStoreMetricSchema),
        v.description('List of FhirStoreMetric by resource type.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The resource name of the FHIR store to get metrics for, in the format `projects/{project_id}/datasets/{dataset_id}/fhirStores/{fhir_store_id}`.',
        ),
      ),
    }),
  ),
  v.description('List of metrics for a given FHIR store.'),
)

export type FhirStoreMetrics = v.InferOutput<typeof FhirStoreMetricsSchema>

export const FieldSchema = v.pipe(
  v.partial(
    v.object({
      maxOccurs: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The maximum number of times this field can be repeated. 0 or -1 means unbounded.',
        ),
      ),
      minOccurs: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The minimum number of times this field must be present/repeated.'),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the field. For example, "PID-1" or just "1".'),
      ),
      table: v.pipe(
        v.string(),
        v.description(
          'The HL7v2 table this field refers to. For example, PID-15 (Patient\'s Primary Language) usually refers to table "0296".',
        ),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'The type of this field. A Type with this name must be defined in an Hl7TypesConfig.',
        ),
      ),
    }),
  ),
  v.description('A (sub) field of a type.'),
)

export type Field = v.InferOutput<typeof FieldSchema>

export const GcsSourceSchema = v.pipe(
  v.partial(
    v.object({
      uri: v.pipe(
        v.string(),
        v.description(
          'Points to a Cloud Storage URI containing file(s) to import. The URI must be in the following format: `gs://{bucket_id}/{object_id}`. The URI can include wildcards in `object_id` and thus identify multiple files. Supported wildcards: * `*` to match 0 or more non-separator characters * `**` to match 0 or more characters (including separators). Must be used at the end of a path and with no other wildcards in the path. Can also be used with a file extension (such as .ndjson), which imports all files with the extension in the specified directory and its sub-directories. For example, `gs://my-bucket/my-directory/**.ndjson` imports all files with `.ndjson` extensions in `my-directory/` and its sub-directories. * `?` to match 1 character Files matching the wildcard are expected to contain content only, no metadata.',
        ),
      ),
    }),
  ),
  v.description('Specifies the configuration for importing data from Cloud Storage.'),
)

export type GcsSource = v.InferOutput<typeof GcsSourceSchema>

export const GoogleCloudHealthcareV1beta1AnnotationGcsSourceSchema = v.pipe(
  v.partial(
    v.object({
      uri: v.pipe(
        v.string(),
        v.description(
          "Points to a Cloud Storage URI containing file(s) with content only. The URI must be in the following format: `gs://{bucket_id}/{object_id}`. The URI can include wildcards in `object_id` and thus identify multiple files. Supported wildcards: '*' to match 0 or more non-separator characters '**' to match 0 or more characters (including separators). Must be used at the end of a path and with no other wildcards in the path. Can also be used with a file extension (such as .dcm), which imports all files with the extension in the specified directory and its sub-directories. For example, `gs://my-bucket/my-directory/**.json` imports all files with .json extensions in `my-directory/` and its sub-directories. '?' to match 1 character All other URI formats are invalid. Files matching the wildcard are expected to contain content only, no metadata.",
        ),
      ),
    }),
  ),
  v.description('Specifies the configuration for importing data from Cloud Storage.'),
)

export type GoogleCloudHealthcareV1beta1AnnotationGcsSource = v.InferOutput<
  typeof GoogleCloudHealthcareV1beta1AnnotationGcsSourceSchema
>

export const GoogleCloudHealthcareV1beta1ConsentGcsDestinationSchema = v.pipe(
  v.partial(
    v.object({
      uriPrefix: v.pipe(
        v.string(),
        v.description(
          'URI for a Cloud Storage directory where the server writes result files, in the format `gs://{bucket-id}/{path/to/destination/dir}`. If there is no trailing slash, the service appends one when composing the object path. The user is responsible for creating the Cloud Storage bucket and directory referenced in `uri_prefix`.',
        ),
      ),
    }),
  ),
  v.description('The Cloud Storage location for export.'),
)

export type GoogleCloudHealthcareV1beta1ConsentGcsDestination = v.InferOutput<
  typeof GoogleCloudHealthcareV1beta1ConsentGcsDestinationSchema
>

export const GoogleCloudHealthcareV1beta1DeidentifyDeidentifyDicomStoreSummarySchema = v.pipe(
  v.partial(v.object({})),
  v.description('Contains a summary of the DeidentifyDicomStore operation.'),
)

export type GoogleCloudHealthcareV1beta1DeidentifyDeidentifyDicomStoreSummary = v.InferOutput<
  typeof GoogleCloudHealthcareV1beta1DeidentifyDeidentifyDicomStoreSummarySchema
>

export const GoogleCloudHealthcareV1beta1DeidentifyDeidentifyFhirStoreSummarySchema = v.pipe(
  v.partial(v.object({})),
  v.description('Contains a summary of the DeidentifyFhirStore operation.'),
)

export type GoogleCloudHealthcareV1beta1DeidentifyDeidentifyFhirStoreSummary = v.InferOutput<
  typeof GoogleCloudHealthcareV1beta1DeidentifyDeidentifyFhirStoreSummarySchema
>

export const GoogleCloudHealthcareV1beta1DicomGcsSourceSchema = v.pipe(
  v.partial(
    v.object({
      uri: v.pipe(
        v.string(),
        v.description(
          "Points to a Cloud Storage URI containing file(s) with content only. The URI must be in the following format: `gs://{bucket_id}/{object_id}`. The URI can include wildcards in `object_id` and thus identify multiple files. Supported wildcards: * '*' to match 0 or more non-separator characters * '**' to match 0 or more characters (including separators). Must be used at the end of a path and with no other wildcards in the path. Can also be used with a file extension (such as .dcm), which imports all files with the extension in the specified directory and its sub-directories. For example, `gs://my-bucket/my-directory/**.dcm` imports all files with .dcm extensions in `my-directory/` and its sub-directories. * '?' to match 1 character. All other URI formats are invalid. Files matching the wildcard are expected to contain content only, no metadata.",
        ),
      ),
    }),
  ),
  v.description('Specifies the configuration for importing data from Cloud Storage.'),
)

export type GoogleCloudHealthcareV1beta1DicomGcsSource = v.InferOutput<
  typeof GoogleCloudHealthcareV1beta1DicomGcsSourceSchema
>

export const GoogleCloudHealthcareV1beta1FhirExportResourcesResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Response when all resources export successfully. This structure is included in the response to describe the detailed outcome after the operation finishes successfully.',
  ),
)

export type GoogleCloudHealthcareV1beta1FhirExportResourcesResponse = v.InferOutput<
  typeof GoogleCloudHealthcareV1beta1FhirExportResourcesResponseSchema
>

export const GoogleCloudHealthcareV1beta1FhirGcsSourceSchema = v.pipe(
  v.partial(
    v.object({
      uri: v.pipe(
        v.string(),
        v.description(
          'Points to a Cloud Storage URI containing file(s) to import. The URI must be in the following format: `gs://{bucket_id}/{object_id}`. The URI can include wildcards in `object_id` and thus identify multiple files. Supported wildcards: * `*` to match 0 or more non-separator characters * `**` to match 0 or more characters (including separators). Must be used at the end of a path and with no other wildcards in the path. Can also be used with a file extension (such as .ndjson), which imports all files with the extension in the specified directory and its sub-directories. For example, `gs://my-bucket/my-directory/**.ndjson` imports all files with `.ndjson` extensions in `my-directory/` and its sub-directories. * `?` to match 1 character Files matching the wildcard are expected to contain content only, no metadata.',
        ),
      ),
    }),
  ),
  v.description('Specifies the configuration for importing data from Cloud Storage.'),
)

export type GoogleCloudHealthcareV1beta1FhirGcsSource = v.InferOutput<
  typeof GoogleCloudHealthcareV1beta1FhirGcsSourceSchema
>

export const GoogleCloudHealthcareV1beta1FhirImportResourcesResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Final response of importing resources. This structure is included in the response to describe the detailed outcome after the operation finishes successfully.',
  ),
)

export type GoogleCloudHealthcareV1beta1FhirImportResourcesResponse = v.InferOutput<
  typeof GoogleCloudHealthcareV1beta1FhirImportResourcesResponseSchema
>

export const SchemaSegmentSchema = v.pipe(
  v.partial(
    v.object({
      maxOccurs: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The maximum number of times this segment can be present in this group. 0 or -1 means unbounded.',
        ),
      ),
      minOccurs: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The minimum number of times this segment can be present in this group.'),
      ),
      type: v.pipe(v.string(), v.description('The Segment type. For example, "PID".')),
    }),
  ),
  v.description('An HL7v2 Segment.'),
)

export type SchemaSegment = v.InferOutput<typeof SchemaSegmentSchema>

type GroupOrSegmentType = {
  group?: v.InferOutput<typeof SchemaGroupSchema> | undefined
  segment?: v.InferOutput<typeof SchemaSegmentSchema> | undefined
}

export const GroupOrSegmentSchema: v.GenericSchema<GroupOrSegmentType> = v.pipe(
  v.partial(v.object({ group: v.lazy(() => SchemaGroupSchema), segment: SchemaSegmentSchema })),
  v.description('Construct representing a logical group or a segment.'),
)

export type GroupOrSegment = v.InferOutput<typeof GroupOrSegmentSchema>

type SchemaGroupType = {
  choice?: boolean | undefined
  maxOccurs?: number | undefined
  members?: v.InferOutput<typeof GroupOrSegmentSchema>[] | undefined
  minOccurs?: number | undefined
  name?: string | undefined
}

export const SchemaGroupSchema: v.GenericSchema<SchemaGroupType> = v.pipe(
  v.partial(
    v.object({
      choice: v.pipe(
        v.boolean(),
        v.description(
          'True indicates that this is a choice group, meaning that only one of its segments can exist in a given message.',
        ),
      ),
      maxOccurs: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The maximum number of times this group can be repeated. 0 or -1 means unbounded.',
        ),
      ),
      members: v.pipe(
        v.array(v.lazy(() => GroupOrSegmentSchema)),
        v.description('Nested groups and/or segments.'),
      ),
      minOccurs: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The minimum number of times this group must be present/repeated.'),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of this group. For example, "ORDER_DETAIL".'),
      ),
    }),
  ),
  v.description('An HL7v2 logical group construct.'),
)

export type SchemaGroup = v.InferOutput<typeof SchemaGroupSchema>

export const VersionSourceSchema = v.pipe(
  v.partial(
    v.object({
      mshField: v.pipe(
        v.string(),
        v.description(
          'The field to extract from the MSH segment. For example, "3.1" or "18[1].1".',
        ),
      ),
      value: v.pipe(
        v.string(),
        v.description(
          'The value to match with the field. For example, "My Application Name" or "2.3".',
        ),
      ),
    }),
  ),
  v.description('Describes a selector for extracting and matching an MSH field to a value.'),
)

export type VersionSource = v.InferOutput<typeof VersionSourceSchema>

export const Hl7SchemaConfigSchema = v.pipe(
  v.partial(
    v.object({
      messageSchemaConfigs: v.pipe(
        v.record(v.string(), SchemaGroupSchema),
        v.description(
          'Map from each HL7v2 message type and trigger event pair, such as ADT_A04, to its schema configuration root group.',
        ),
      ),
      version: v.pipe(
        v.array(VersionSourceSchema),
        v.description(
          'Each VersionSource is tested and only if they all match is the schema used for the message.',
        ),
      ),
    }),
  ),
  v.description(
    'Root config message for HL7v2 schema. This contains a schema structure of groups and segments, and filters that determine which messages to apply the schema structure to.',
  ),
)

export type Hl7SchemaConfig = v.InferOutput<typeof Hl7SchemaConfigSchema>

export const TypeSchema = v.pipe(
  v.partial(
    v.object({
      fields: v.pipe(
        v.array(FieldSchema),
        v.description('The (sub) fields this type has (if not primitive).'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of this type. This would be the segment or datatype name. For example, "PID" or "XPN".',
        ),
      ),
      primitive: v.pipe(
        v.picklist(['PRIMITIVE_UNSPECIFIED', 'STRING', 'VARIES', 'UNESCAPED_STRING']),
        v.description(
          'If this is a primitive type then this field is the type of the primitive For example, STRING. Leave unspecified for composite types.',
        ),
      ),
    }),
  ),
  v.description('A type definition for some HL7v2 type (incl. Segments and Datatypes).'),
)

export type Type = v.InferOutput<typeof TypeSchema>

export const Hl7TypesConfigSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(v.array(TypeSchema), v.description('The HL7v2 type definitions.')),
      version: v.pipe(
        v.array(VersionSourceSchema),
        v.description(
          'The version selectors that this config applies to. A message must match ALL version sources to apply.',
        ),
      ),
    }),
  ),
  v.description('Root config for HL7v2 datatype definitions for a specific HL7v2 version.'),
)

export type Hl7TypesConfig = v.InferOutput<typeof Hl7TypesConfigSchema>

export const Hl7V2NotificationConfigSchema = v.pipe(
  v.partial(
    v.object({
      filter: v.pipe(
        v.string(),
        v.description(
          'Restricts notifications sent for messages matching a filter. If this is empty, all messages are matched. The following syntax is available: * A string field value can be written as text inside quotation marks, for example `"query text"`. The only valid relational operation for text fields is equality (`=`), where text is searched within the field, rather than having the field be equal to the text. For example, `"Comment = great"` returns messages with `great` in the comment field. * A number field value can be written as an integer, a decimal, or an exponential. The valid relational operators for number fields are the equality operator (`=`), along with the less than/greater than operators (`<`, `<=`, `>`, `>=`). Note that there is no inequality (`!=`) operator. You can prepend the `NOT` operator to an expression to negate it. * A date field value must be written in `yyyy-mm-dd` form. Fields with date and time use the RFC3339 time format. Leading zeros are required for one-digit months and days. The valid relational operators for date fields are the equality operator (`=`) , along with the less than/greater than operators (`<`, `<=`, `>`, `>=`). Note that there is no inequality (`!=`) operator. You can prepend the `NOT` operator to an expression to negate it. * Multiple field query expressions can be combined in one query by adding `AND` or `OR` operators between the expressions. If a boolean operator appears within a quoted string, it is not treated as special, it\'s just another part of the character string to be matched. You can prepend the `NOT` operator to an expression to negate it. Fields/functions available for filtering are: * `message_type`, from the MSH-9.1 field. For example, `NOT message_type = "ADT"`. * `send_date` or `sendDate`, the YYYY-MM-DD date the message was sent in the dataset\'s time_zone, from the MSH-7 segment. For example, `send_date < "2017-01-02"`. * `send_time`, the timestamp when the message was sent, using the RFC3339 time format for comparisons, from the MSH-7 segment. For example, `send_time < "2017-01-02T00:00:00-05:00"`. * `create_time`, the timestamp when the message was created in the HL7v2 store. Use the RFC3339 time format for comparisons. For example, `create_time < "2017-01-02T00:00:00-05:00"`. * `send_facility`, the care center that the message came from, from the MSH-4 segment. For example, `send_facility = "ABC"`. * `PatientId(value, type)`, which matches if the message lists a patient having an ID of the given value and type in the PID-2, PID-3, or PID-4 segments. For example, `PatientId("123456", "MRN")`. * `labels.x`, a string value of the label with key `x` as set using the Message.labels map. For example, `labels."priority"="high"`. The operator `:*` can be used to assert the existence of a label. For example, `labels."priority":*`.',
        ),
      ),
      pubsubTopic: v.pipe(
        v.string(),
        v.description(
          "The [Pub/Sub](https://cloud.google.com/pubsub/docs/) topic that notifications of changes are published on. Supplied by the client. The notification is a `PubsubMessage` with the following fields: * `PubsubMessage.Data` contains the resource name. * `PubsubMessage.MessageId` is the ID of this notification. It is guaranteed to be unique within the topic. * `PubsubMessage.PublishTime` is the time when the message was published. Note that notifications are only sent if the topic is non-empty. [Topic names](https://cloud.google.com/pubsub/docs/overview#names) must be scoped to a project. Cloud Healthcare API service account must have publisher permissions on the given Pub/Sub topic. Not having adequate permissions causes the calls that send notifications to fail. If a notification can't be published to Pub/Sub, errors are logged to Cloud Logging. For more information, see [Viewing error logs in Cloud Logging](https://cloud.google.com/healthcare/docs/how-tos/logging).",
        ),
      ),
    }),
  ),
  v.description('Specifies where and whether to send notifications upon changes to a data store.'),
)

export type Hl7V2NotificationConfig = v.InferOutput<typeof Hl7V2NotificationConfigSchema>

export const SchemaPackageSchema = v.pipe(
  v.partial(
    v.object({
      ignoreMinOccurs: v.pipe(
        v.boolean(),
        v.description(
          'Flag to ignore all min_occurs restrictions in the schema. This means that incoming messages can omit any group, segment, field, component, or subcomponent.',
        ),
      ),
      schemas: v.pipe(
        v.array(Hl7SchemaConfigSchema),
        v.description(
          'Schema configs that are layered based on their VersionSources that match the incoming message. Schema configs present in higher indices override those in lower indices with the same message type and trigger event if their VersionSources all match an incoming message.',
        ),
      ),
      schematizedParsingType: v.pipe(
        v.picklist(['SCHEMATIZED_PARSING_TYPE_UNSPECIFIED', 'SOFT_FAIL', 'HARD_FAIL']),
        v.description('Determines how messages that fail to parse are handled.'),
      ),
      types: v.pipe(
        v.array(Hl7TypesConfigSchema),
        v.description(
          'Schema type definitions that are layered based on their VersionSources that match the incoming message. Type definitions present in higher indices override those in lower indices with the same type name if their VersionSources all match an incoming message.',
        ),
      ),
      unexpectedSegmentHandling: v.pipe(
        v.picklist(['UNEXPECTED_SEGMENT_HANDLING_MODE_UNSPECIFIED', 'FAIL', 'SKIP', 'PARSE']),
        v.description(
          'Determines how unexpected segments (segments not matched to the schema) are handled.',
        ),
      ),
    }),
  ),
  v.description('A schema package contains a set of schemas and type definitions.'),
)

export type SchemaPackage = v.InferOutput<typeof SchemaPackageSchema>

export const ParserConfigSchema = v.pipe(
  v.partial(
    v.object({
      allowNullHeader: v.pipe(
        v.boolean(),
        v.description('Determines whether messages with no header are allowed.'),
      ),
      schema: v.pipe(
        SchemaPackageSchema,
        v.description(
          'Schemas used to parse messages in this store, if schematized parsing is desired.',
        ),
      ),
      segmentTerminator: v.pipe(
        v.string(),
        v.description(
          "Byte(s) to use as the segment terminator. If this is unset, '\\r' is used as segment terminator, matching the HL7 version 2 specification.",
        ),
      ),
      version: v.pipe(
        v.picklist(['PARSER_VERSION_UNSPECIFIED', 'V1', 'V2', 'V3']),
        v.description(
          'Immutable. Determines the version of both the default parser to be used when `schema` is not given, as well as the schematized parser used when `schema` is specified. This field is immutable after HL7v2 store creation.',
        ),
      ),
    }),
  ),
  v.description(
    'The configuration for the parser. It determines how the server parses the messages.',
  ),
)

export type ParserConfig = v.InferOutput<typeof ParserConfigSchema>

export const Hl7V2StoreSchema = v.pipe(
  v.partial(
    v.object({
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'User-supplied key-value pairs used to organize HL7v2 stores. Label keys must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: \\p{Ll}\\p{Lo}{0,62} Label values are optional, must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} No more than 64 labels can be associated with a given store.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Resource name of the HL7v2 store, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/hl7V2Stores/{hl7v2_store_id}`.',
        ),
      ),
      notificationConfig: v.pipe(
        NotificationConfigSchema,
        v.description(
          'The notification destination all messages (both Ingest & Create) are published on. Only the message name is sent as part of the notification. If this is unset, no notifications are sent. Supplied by the client.',
        ),
      ),
      notificationConfigs: v.pipe(
        v.array(Hl7V2NotificationConfigSchema),
        v.description(
          'A list of notification configs. Each configuration uses a filter to determine whether to publish a message (both Ingest & Create) on the corresponding notification destination. Only the message name is sent as part of the notification. Supplied by the client.',
        ),
      ),
      parserConfig: v.pipe(
        ParserConfigSchema,
        v.description(
          'The configuration for the parser. It determines how the server parses the messages.',
        ),
      ),
      rejectDuplicateMessage: v.pipe(
        v.boolean(),
        v.description(
          'Determines whether to reject duplicate messages. A duplicate message is a message with the same raw bytes as a message that has already been ingested/created in this HL7v2 store. The default value is false, meaning that the store accepts the duplicate messages and it also returns the same ACK message in the IngestMessageResponse as has been returned previously. Note that only one resource is created in the store. When this field is set to true, CreateMessage/IngestMessage requests with a duplicate message will be rejected by the store, and IngestMessageErrorDetail returns a NACK message upon rejection.',
        ),
      ),
    }),
  ),
  v.description('Represents an HL7v2 store.'),
)

export type Hl7V2Store = v.InferOutput<typeof Hl7V2StoreSchema>

export const HttpBodySchema = v.pipe(
  v.partial(
    v.object({
      contentType: v.pipe(
        v.string(),
        v.description(
          'The HTTP Content-Type header value specifying the content type of the body.',
        ),
      ),
      data: v.pipe(v.string(), v.description('The HTTP request/response body as raw binary.')),
      extensions: v.pipe(
        v.array(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
        ),
        v.description(
          'Application specific response metadata. Must be set in the first response for streaming APIs.',
        ),
      ),
    }),
  ),
  v.description(
    "Message that represents an arbitrary HTTP body. It should only be used for payload formats that can't be represented as JSON, such as raw binary or an HTML page. This message can be used both in streaming and non-streaming API methods in the request as well as the response. It can be used as a top-level request field, which is convenient if one wants to extract parameters from either the URL or HTTP template into the request fields and also want access to the raw HTTP body. Example: message GetResourceRequest { // A unique request id. string request_id = 1; // The raw HTTP body is bound to this field. google.api.HttpBody http_body = 2; } service ResourceService { rpc GetResource(GetResourceRequest) returns (google.api.HttpBody); rpc UpdateResource(google.api.HttpBody) returns (google.protobuf.Empty); } Example with streaming methods: service CaldavService { rpc GetCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); rpc UpdateCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); } Use of this type only changes how the request and response bodies are handled, all other features will continue to work unchanged.",
  ),
)

export type HttpBody = v.InferOutput<typeof HttpBodySchema>

export const ImportAnnotationsRequestSchema = v.pipe(
  v.partial(v.object({ gcsSource: GoogleCloudHealthcareV1beta1AnnotationGcsSourceSchema })),
  v.description(
    'Request to import Annotations. The Annotations to be imported must have client-supplied resource names which indicate the annotation resource. The import operation is not atomic. If a failure occurs, any annotations already imported are not removed.',
  ),
)

export type ImportAnnotationsRequest = v.InferOutput<typeof ImportAnnotationsRequestSchema>

export const ImportAnnotationsResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Final response of importing Annotations in successful case. This structure is included in the response. It is only included when the operation finishes.',
  ),
)

export type ImportAnnotationsResponse = v.InferOutput<typeof ImportAnnotationsResponseSchema>

export const ImportDicomDataRequestSchema = v.pipe(
  v.partial(
    v.object({
      gcsSource: v.pipe(
        GoogleCloudHealthcareV1beta1DicomGcsSourceSchema,
        v.description(
          'Cloud Storage source data location and import configuration. The Cloud Healthcare Service Agent requires the `roles/storage.objectViewer` Cloud IAM roles on the Cloud Storage location.',
        ),
      ),
    }),
  ),
  v.description(
    'Imports data into the specified DICOM store. Returns an error if any of the files to import are not DICOM files. This API accepts duplicate DICOM instances by ignoring the newly-pushed instance. It does not overwrite.',
  ),
)

export type ImportDicomDataRequest = v.InferOutput<typeof ImportDicomDataRequestSchema>

export const ImportDicomDataResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Returns additional information in regards to a completed DICOM store import.'),
)

export type ImportDicomDataResponse = v.InferOutput<typeof ImportDicomDataResponseSchema>

export const ImportMessagesRequestSchema = v.pipe(
  v.partial(
    v.object({
      gcsSource: v.pipe(
        GcsSourceSchema,
        v.description(
          'Cloud Storage source data location and import configuration. The Cloud Healthcare Service Agent requires the `roles/storage.objectViewer` Cloud IAM roles on the Cloud Storage location.',
        ),
      ),
    }),
  ),
  v.description('Request to import messages.'),
)

export type ImportMessagesRequest = v.InferOutput<typeof ImportMessagesRequestSchema>

export const ImportMessagesResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Final response of importing messages. This structure is included in the response to describe the detailed outcome. It is only included when the operation finishes successfully.',
  ),
)

export type ImportMessagesResponse = v.InferOutput<typeof ImportMessagesResponseSchema>

export const ImportResourcesRequestSchema = v.pipe(
  v.partial(
    v.object({
      contentStructure: v.pipe(
        v.picklist([
          'CONTENT_STRUCTURE_UNSPECIFIED',
          'BUNDLE',
          'RESOURCE',
          'BUNDLE_PRETTY',
          'RESOURCE_PRETTY',
        ]),
        v.description(
          'The content structure in the source location. If not specified, the server treats the input source files as BUNDLE.',
        ),
      ),
      gcsSource: v.pipe(
        GoogleCloudHealthcareV1beta1FhirGcsSourceSchema,
        v.description(
          'Cloud Storage source data location and import configuration. The Cloud Healthcare Service Agent requires the `roles/storage.objectViewer` Cloud IAM roles on the Cloud Storage location. The Healthcare Service Agent Each Cloud Storage object should be a text file that contains the format specified in ContentStructure.',
        ),
      ),
    }),
  ),
  v.description('Request to import resources.'),
)

export type ImportResourcesRequest = v.InferOutput<typeof ImportResourcesRequestSchema>

export const IngestMessageRequestSchema = v.pipe(
  v.partial(
    v.object({ message: v.pipe(MessageSchema, v.description('HL7v2 message to ingest.')) }),
  ),
  v.description('Ingests a message into the specified HL7v2 store.'),
)

export type IngestMessageRequest = v.InferOutput<typeof IngestMessageRequestSchema>

export const IngestMessageResponseSchema = v.pipe(
  v.partial(
    v.object({
      hl7Ack: v.pipe(v.string(), v.description('HL7v2 ACK message.')),
      message: v.pipe(MessageSchema, v.description('Created message resource.')),
    }),
  ),
  v.description('Acknowledges that a message has been ingested into the specified HL7v2 store.'),
)

export type IngestMessageResponse = v.InferOutput<typeof IngestMessageResponseSchema>

export const ListAnnotationStoresResponseSchema = v.pipe(
  v.partial(
    v.object({
      annotationStores: v.pipe(
        v.array(AnnotationStoreSchema),
        v.description(
          "The returned Annotation stores. Won't be more Annotation stores than the value of page_size in the request.",
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results or empty if there are no more results in the list.',
        ),
      ),
    }),
  ),
  v.description('Lists the Annotation stores in the given dataset.'),
)

export type ListAnnotationStoresResponse = v.InferOutput<typeof ListAnnotationStoresResponseSchema>

export const ListAnnotationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      annotations: v.pipe(
        v.array(AnnotationSchema),
        v.description(
          "The returned Annotations. Won't be more values than the value of page_size in the request. See `AnnotationView` in the request for populated fields.",
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results or empty if there are no more results in the list.',
        ),
      ),
    }),
  ),
  v.description('Lists the Annotations in the specified Annotation store.'),
)

export type ListAnnotationsResponse = v.InferOutput<typeof ListAnnotationsResponseSchema>

export const ListAttributeDefinitionsResponseSchema = v.partial(
  v.object({
    attributeDefinitions: v.pipe(
      v.array(AttributeDefinitionSchema),
      v.description(
        'The returned Attribute definitions. The maximum number of attributes returned is determined by the value of page_size in the ListAttributeDefinitionsRequest.',
      ),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      ),
    ),
  }),
)

export type ListAttributeDefinitionsResponse = v.InferOutput<
  typeof ListAttributeDefinitionsResponseSchema
>

export const ListConsentArtifactsResponseSchema = v.partial(
  v.object({
    consentArtifacts: v.pipe(
      v.array(ConsentArtifactSchema),
      v.description(
        'The returned Consent artifacts. The maximum number of artifacts returned is determined by the value of page_size in the ListConsentArtifactsRequest.',
      ),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      ),
    ),
  }),
)

export type ListConsentArtifactsResponse = v.InferOutput<typeof ListConsentArtifactsResponseSchema>

export const ListConsentRevisionsResponseSchema = v.partial(
  v.object({
    consents: v.pipe(
      v.array(ConsentSchema),
      v.description(
        'The returned Consent revisions. The maximum number of revisions returned is determined by the value of `page_size` in the ListConsentRevisionsRequest.',
      ),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      ),
    ),
  }),
)

export type ListConsentRevisionsResponse = v.InferOutput<typeof ListConsentRevisionsResponseSchema>

export const ListConsentStoresResponseSchema = v.partial(
  v.object({
    consentStores: v.pipe(
      v.array(ConsentStoreSchema),
      v.description(
        'The returned consent stores. The maximum number of stores returned is determined by the value of page_size in the ListConsentStoresRequest.',
      ),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      ),
    ),
  }),
)

export type ListConsentStoresResponse = v.InferOutput<typeof ListConsentStoresResponseSchema>

export const ListConsentsResponseSchema = v.partial(
  v.object({
    consents: v.pipe(
      v.array(ConsentSchema),
      v.description(
        'The returned Consents. The maximum number of Consents returned is determined by the value of page_size in the ListConsentsRequest.',
      ),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      ),
    ),
  }),
)

export type ListConsentsResponse = v.InferOutput<typeof ListConsentsResponseSchema>

export const ListDatasetsResponseSchema = v.pipe(
  v.partial(
    v.object({
      datasets: v.pipe(v.array(DatasetSchema), v.description('The first page of datasets.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
        ),
      ),
    }),
  ),
  v.description('Lists the available datasets.'),
)

export type ListDatasetsResponse = v.InferOutput<typeof ListDatasetsResponseSchema>

export const ListDicomStoresResponseSchema = v.pipe(
  v.partial(
    v.object({
      dicomStores: v.pipe(
        v.array(DicomStoreSchema),
        v.description(
          "The returned DICOM stores. Won't be more DICOM stores than the value of page_size in the request.",
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results or empty if there are no more results in the list.',
        ),
      ),
    }),
  ),
  v.description('Lists the DICOM stores in the given dataset.'),
)

export type ListDicomStoresResponse = v.InferOutput<typeof ListDicomStoresResponseSchema>

export const ListFhirStoresResponseSchema = v.pipe(
  v.partial(
    v.object({
      fhirStores: v.pipe(
        v.array(FhirStoreSchema),
        v.description(
          "The returned FHIR stores. Won't be more FHIR stores than the value of page_size in the request.",
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results or empty if there are no more results in the list.',
        ),
      ),
    }),
  ),
  v.description('Lists the FHIR stores in the given dataset.'),
)

export type ListFhirStoresResponse = v.InferOutput<typeof ListFhirStoresResponseSchema>

export const ListHl7V2StoresResponseSchema = v.pipe(
  v.partial(
    v.object({
      hl7V2Stores: v.pipe(
        v.array(Hl7V2StoreSchema),
        v.description(
          "The returned HL7v2 stores. Won't be more HL7v2 stores than the value of page_size in the request.",
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results or empty if there are no more results in the list.',
        ),
      ),
    }),
  ),
  v.description('Lists the HL7v2 stores in the given dataset.'),
)

export type ListHl7V2StoresResponse = v.InferOutput<typeof ListHl7V2StoresResponseSchema>

export const LocationSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description(
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
        ),
      ),
      locationId: v.pipe(
        v.string(),
        v.description('The canonical id for this location. For example: `"us-east1"`.'),
      ),
      metadata: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'Service-specific metadata. For example the available capacity at the given location.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
        ),
      ),
    }),
  ),
  v.description('A resource that represents Google Cloud Platform location.'),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const ListLocationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      locations: v.pipe(
        v.array(LocationSchema),
        v.description('A list of locations that matches the specified filter in the request.'),
      ),
      nextPageToken: v.pipe(v.string(), v.description('The standard List next-page token.')),
    }),
  ),
  v.description('The response message for Locations.ListLocations.'),
)

export type ListLocationsResponse = v.InferOutput<typeof ListLocationsResponseSchema>

export const ListMessagesResponseSchema = v.pipe(
  v.partial(
    v.object({
      hl7V2Messages: v.pipe(
        v.array(MessageSchema),
        v.description(
          "The returned Messages. Won't be more Messages than the value of page_size in the request. See view for populated fields.",
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results or empty if there are no more results in the list.',
        ),
      ),
    }),
  ),
  v.description('Lists the messages in the specified HL7v2 store.'),
)

export type ListMessagesResponse = v.InferOutput<typeof ListMessagesResponseSchema>

export const StatusSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The status code, which should be an enum value of google.rpc.Code.'),
      ),
      details: v.pipe(
        v.array(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
        ),
        v.description(
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
        ),
      ),
    }),
  ),
  v.description(
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  ),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const OperationSchema = v.pipe(
  v.partial(
    v.object({
      done: v.pipe(
        v.boolean(),
        v.description(
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
        ),
      ),
      error: v.pipe(
        StatusSchema,
        v.description('The error result of the operation in case of failure or cancellation.'),
      ),
      metadata: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
        ),
      ),
      response: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        ),
      ),
    }),
  ),
  v.description(
    'This resource represents a long-running operation that is the result of a network API call.',
  ),
)

export type Operation = v.InferOutput<typeof OperationSchema>

export const ListOperationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(v.string(), v.description('The standard List next-page token.')),
      operations: v.pipe(
        v.array(OperationSchema),
        v.description('A list of operations that matches the specified filter in the request.'),
      ),
    }),
  ),
  v.description('The response message for Operations.ListOperations.'),
)

export type ListOperationsResponse = v.InferOutput<typeof ListOperationsResponseSchema>

export const UserDataMappingSchema = v.pipe(
  v.partial(
    v.object({
      archiveTime: v.pipe(
        v.string(),
        v.description('Output only. Indicates the time when this mapping was archived.'),
        v.metadata({ readOnly: true }),
      ),
      archived: v.pipe(
        v.boolean(),
        v.description('Output only. Indicates whether this mapping is archived.'),
        v.metadata({ readOnly: true }),
      ),
      dataId: v.pipe(
        v.string(),
        v.description('Required. A unique identifier for the mapped resource.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Resource name of the User data mapping, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}/userDataMappings/{user_data_mapping_id}`.',
        ),
      ),
      resourceAttributes: v.pipe(
        v.array(AttributeSchema),
        v.description(
          'Attributes of the resource. Only explicitly set attributes are displayed here. Attribute definitions with defaults set implicitly apply to these User data mappings. Attributes listed here must be single valued, that is, exactly one value is specified for the field "values" in each Attribute.',
        ),
      ),
      userId: v.pipe(v.string(), v.description("Required. User's UUID provided by the client.")),
    }),
  ),
  v.description('Maps a resource to the associated user and Attributes.'),
)

export type UserDataMapping = v.InferOutput<typeof UserDataMappingSchema>

export const ListUserDataMappingsResponseSchema = v.partial(
  v.object({
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      ),
    ),
    userDataMappings: v.pipe(
      v.array(UserDataMappingSchema),
      v.description(
        'The returned User data mappings. The maximum number of User data mappings returned is determined by the value of page_size in the ListUserDataMappingsRequest.',
      ),
    ),
  }),
)

export type ListUserDataMappingsResponse = v.InferOutput<typeof ListUserDataMappingsResponseSchema>

export const ProgressCounterSchema = v.pipe(
  v.partial(
    v.object({
      failure: v.pipe(
        v.string(),
        v.description('The number of units that failed in the operation.'),
      ),
      pending: v.pipe(
        v.string(),
        v.description('The number of units that are pending in the operation.'),
      ),
      success: v.pipe(
        v.string(),
        v.description('The number of units that succeeded in the operation.'),
      ),
    }),
  ),
  v.description("ProgressCounter provides counters to describe an operation's progress."),
)

export type ProgressCounter = v.InferOutput<typeof ProgressCounterSchema>

export const OperationMetadataSchema = v.pipe(
  v.partial(
    v.object({
      apiMethodName: v.pipe(
        v.string(),
        v.description('The name of the API method that initiated the operation.'),
      ),
      cancelRequested: v.pipe(
        v.boolean(),
        v.description('Specifies if cancellation was requested for the operation.'),
      ),
      counter: ProgressCounterSchema,
      createTime: v.pipe(
        v.string(),
        v.description('The time at which the operation was created by the API.'),
      ),
      endTime: v.pipe(v.string(), v.description('The time at which execution was completed.')),
      logsUrl: v.pipe(
        v.string(),
        v.description(
          'A link to audit and error logs in the log viewer. Error logs are generated only by some operations, listed at [Viewing error logs in Cloud Logging](https://cloud.google.com/healthcare/docs/how-tos/logging).',
        ),
      ),
    }),
  ),
  v.description(
    "OperationMetadata provides information about the operation execution. Returned in the long-running operation's metadata field.",
  ),
)

export type OperationMetadata = v.InferOutput<typeof OperationMetadataSchema>

export const PolicySchema = v.pipe(
  v.partial(
    v.object({
      auditConfigs: v.pipe(
        v.array(AuditConfigSchema),
        v.description('Specifies cloud audit logging configuration for this policy.'),
      ),
      bindings: v.pipe(
        v.array(BindingSchema),
        v.description(
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
        ),
      ),
      etag: v.pipe(
        v.string(),
        v.description(
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
        ),
      ),
      version: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
        ),
      ),
    }),
  ),
  v.description(
    'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  ),
)

export type Policy = v.InferOutput<typeof PolicySchema>

export const QueryAccessibleDataRequestSchema = v.pipe(
  v.partial(
    v.object({
      gcsDestination: v.pipe(
        GoogleCloudHealthcareV1beta1ConsentGcsDestinationSchema,
        v.description(
          'The Cloud Storage destination. The Cloud Healthcare API service account must have the `roles/storage.objectAdmin` Cloud IAM role for this Cloud Storage location. The object name is in the following format: query-accessible-data-result-{operation_id}.txt where each line contains a single data_id.',
        ),
      ),
      requestAttributes: v.pipe(
        v.record(v.string(), v.string()),
        v.description('The values of request attributes associated with this access request.'),
      ),
      resourceAttributes: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Optional. The values of resource attributes associated with the type of resources being requested. If no values are specified, then all resource types are included in the output.',
        ),
      ),
    }),
  ),
  v.description(
    'Queries all data_ids that are consented for a given use in the given consent store and writes them to a specified destination. The returned Operation includes a progress counter for the number of User data mappings processed. Errors are logged to Cloud Logging (see [Viewing error logs in Cloud Logging] (https://cloud.google.com/healthcare/docs/how-tos/logging) and [QueryAccessibleData] for a sample log entry).',
  ),
)

export type QueryAccessibleDataRequest = v.InferOutput<typeof QueryAccessibleDataRequestSchema>

export const QueryAccessibleDataResponseSchema = v.pipe(
  v.partial(
    v.object({
      gcsUris: v.pipe(
        v.array(v.string()),
        v.description(
          'List of files, each of which contains a list of data_id(s) that are consented for a specified use in the request.',
        ),
      ),
    }),
  ),
  v.description(
    'Response for successful QueryAccessibleData operations. This structure is included in the response upon operation completion.',
  ),
)

export type QueryAccessibleDataResponse = v.InferOutput<typeof QueryAccessibleDataResponseSchema>

export const RejectConsentRequestSchema = v.pipe(
  v.partial(
    v.object({
      consentArtifact: v.pipe(
        v.string(),
        v.description(
          "Optional. The resource name of the Consent artifact that contains documentation of the user's rejection of the draft Consent, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}/consentArtifacts/{consent_artifact_id}`. If the draft Consent had a Consent artifact, this Consent artifact overwrites it.",
        ),
      ),
    }),
  ),
  v.description(
    'Rejects the latest revision of the specified Consent by committing a new revision with `state` updated to `REJECTED`. If the latest revision of the given Consent is in the `REJECTED` state, no new revision is committed.',
  ),
)

export type RejectConsentRequest = v.InferOutput<typeof RejectConsentRequestSchema>

export const RevokeConsentRequestSchema = v.pipe(
  v.partial(
    v.object({
      consentArtifact: v.pipe(
        v.string(),
        v.description(
          "Optional. The resource name of the Consent artifact that contains proof of the user's revocation of the Consent, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}/consentArtifacts/{consent_artifact_id}`.",
        ),
      ),
    }),
  ),
  v.description(
    'Revokes the latest revision of the specified Consent by committing a new revision with `state` updated to `REVOKED`. If the latest revision of the given Consent is in the `REVOKED` state, no new revision is committed.',
  ),
)

export type RevokeConsentRequest = v.InferOutput<typeof RevokeConsentRequestSchema>

export const SearchResourcesRequestSchema = v.pipe(
  v.partial(
    v.object({
      resourceType: v.pipe(
        v.string(),
        v.description(
          'The FHIR resource type to search, such as Patient or Observation. For a complete list, see the FHIR Resource Index ([DSTU2](https://hl7.org/implement/standards/fhir/DSTU2/resourcelist.html), [STU3](https://hl7.org/implement/standards/fhir/STU3/resourcelist.html), [R4](https://hl7.org/implement/standards/fhir/R4/resourcelist.html)).',
        ),
      ),
    }),
  ),
  v.description('Request to search the resources in the specified FHIR store.'),
)

export type SearchResourcesRequest = v.InferOutput<typeof SearchResourcesRequestSchema>

export const SetIamPolicyRequestSchema = v.pipe(
  v.partial(
    v.object({
      policy: v.pipe(
        PolicySchema,
        v.description(
          'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
        ),
      ),
      updateMask: v.pipe(
        v.string(),
        v.description(
          'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
        ),
      ),
    }),
  ),
  v.description('Request message for `SetIamPolicy` method.'),
)

export type SetIamPolicyRequest = v.InferOutput<typeof SetIamPolicyRequestSchema>

export const TestIamPermissionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      permissions: v.pipe(
        v.array(v.string()),
        v.description(
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
        ),
      ),
    }),
  ),
  v.description('Request message for `TestIamPermissions` method.'),
)

export type TestIamPermissionsRequest = v.InferOutput<typeof TestIamPermissionsRequestSchema>

export const TestIamPermissionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      permissions: v.pipe(
        v.array(v.string()),
        v.description(
          'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
        ),
      ),
    }),
  ),
  v.description('Response message for `TestIamPermissions` method.'),
)

export type TestIamPermissionsResponse = v.InferOutput<typeof TestIamPermissionsResponseSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const postV1beta1ConsentStoreCheckDataAccessHandler = defineHandler({
  param: v.object({ consentStore: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CheckDataAccessRequestSchema,
  response: CheckDataAccessResponseSchema,
})

export const postV1beta1ConsentStoreEvaluateUserConsentsHandler = defineHandler({
  param: v.object({ consentStore: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: EvaluateUserConsentsRequestSchema,
  response: EvaluateUserConsentsResponseSchema,
})

export const postV1beta1ConsentStoreQueryAccessibleDataHandler = defineHandler({
  param: v.object({ consentStore: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: QueryAccessibleDataRequestSchema,
  response: OperationSchema,
})

export const getV1beta1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      view: v.picklist([
        'MESSAGE_VIEW_UNSPECIFIED',
        'RAW_ONLY',
        'PARSED_ONLY',
        'FULL',
        'SCHEMATIZED_ONLY',
        'BASIC',
      ]),
    }),
  ),
  response: OperationSchema,
})

export const putV1beta1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: HttpBodySchema,
  response: HttpBodySchema,
})

export const deleteV1beta1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: EmptySchema,
})

export const patchV1beta1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      updateMask: v.string(),
    }),
  ),
  json: MessageSchema,
  response: MessageSchema,
})

export const getV1beta1NameEverythingHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      _count: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      _page_token: v.string(),
      _since: v.string(),
      _type: v.string(),
      end: v.string(),
      start: v.string(),
    }),
  ),
  response: HttpBodySchema,
})

export const deleteV1beta1NamePurgeHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: EmptySchema,
})

export const getV1beta1NameTranslateHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      code: v.string(),
      conceptMapVersion: v.string(),
      system: v.string(),
    }),
  ),
  response: HttpBodySchema,
})

export const getV1beta1NameHistoryHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      _at: v.string(),
      _count: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      _page_token: v.string(),
      _since: v.string(),
    }),
  ),
  response: HttpBodySchema,
})

export const getV1beta1NameFhirMetadataHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: HttpBodySchema,
})

export const getV1beta1NameLocationsHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListLocationsResponseSchema,
})

export const getV1beta1NameOperationsHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListOperationsResponseSchema,
})

export const postV1beta1NameActivateHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ActivateConsentRequestSchema,
  response: ConsentSchema,
})

export const postV1beta1NameArchiveHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ArchiveUserDataMappingRequestSchema,
  response: ArchiveUserDataMappingResponseSchema,
})

export const postV1beta1NameCancelHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CancelOperationRequestSchema,
  response: EmptySchema,
})

export const postV1beta1NameConfigureSearchHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ConfigureSearchRequestSchema,
  response: OperationSchema,
})

export const deleteV1beta1NameDeleteRevisionHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: EmptySchema,
})

export const postV1beta1NameEvaluateHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: EvaluateAnnotationStoreRequestSchema,
  response: OperationSchema,
})

export const postV1beta1NameExportHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ExportMessagesRequestSchema,
  response: OperationSchema,
})

export const getV1beta1NameGetFHIRStoreMetricsHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: FhirStoreMetricsSchema,
})

export const postV1beta1NameImportHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ImportMessagesRequestSchema,
  response: OperationSchema,
})

export const getV1beta1NameListRevisionsHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListConsentRevisionsResponseSchema,
})

export const postV1beta1NameRejectHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: RejectConsentRequestSchema,
  response: ConsentSchema,
})

export const postV1beta1NameRevokeHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: RevokeConsentRequestSchema,
  response: ConsentSchema,
})

export const postV1beta1NlpServiceAnalyzeEntitiesHandler = defineHandler({
  param: v.object({ nlpService: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AnalyzeEntitiesRequestSchema,
  response: AnalyzeEntitiesResponseSchema,
})

export const getV1beta1ParentAnnotationStoresHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListAnnotationStoresResponseSchema,
})

export const postV1beta1ParentAnnotationStoresHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      annotationStoreId: v.string(),
    }),
  ),
  json: AnnotationStoreSchema,
  response: AnnotationStoreSchema,
})

export const getV1beta1ParentAnnotationsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      view: v.picklist([
        'ANNOTATION_VIEW_UNSPECIFIED',
        'ANNOTATION_VIEW_BASIC',
        'ANNOTATION_VIEW_FULL',
      ]),
    }),
  ),
  response: ListAnnotationsResponseSchema,
})

export const postV1beta1ParentAnnotationsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AnnotationSchema,
  response: AnnotationSchema,
})

export const getV1beta1ParentAttributeDefinitionsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListAttributeDefinitionsResponseSchema,
})

export const postV1beta1ParentAttributeDefinitionsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      attributeDefinitionId: v.string(),
    }),
  ),
  json: AttributeDefinitionSchema,
  response: AttributeDefinitionSchema,
})

export const getV1beta1ParentConsentArtifactsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListConsentArtifactsResponseSchema,
})

export const postV1beta1ParentConsentArtifactsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ConsentArtifactSchema,
  response: ConsentArtifactSchema,
})

export const getV1beta1ParentConsentStoresHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListConsentStoresResponseSchema,
})

export const postV1beta1ParentConsentStoresHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      consentStoreId: v.string(),
    }),
  ),
  json: ConsentStoreSchema,
  response: ConsentStoreSchema,
})

export const getV1beta1ParentConsentsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListConsentsResponseSchema,
})

export const postV1beta1ParentConsentsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ConsentSchema,
  response: ConsentSchema,
})

export const getV1beta1ParentDatasetsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListDatasetsResponseSchema,
})

export const postV1beta1ParentDatasetsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      datasetId: v.string(),
    }),
  ),
  json: DatasetSchema,
  response: OperationSchema,
})

export const getV1beta1ParentDicomStoresHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListDicomStoresResponseSchema,
})

export const postV1beta1ParentDicomStoresHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      dicomStoreId: v.string(),
    }),
  ),
  json: DicomStoreSchema,
  response: DicomStoreSchema,
})

export const getV1beta1ParentDicomWebDicomWebPathHandler = defineHandler({
  param: v.object({ parent: v.string(), dicomWebPath: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: HttpBodySchema,
})

export const postV1beta1ParentDicomWebDicomWebPathHandler = defineHandler({
  param: v.object({ parent: v.string(), dicomWebPath: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: HttpBodySchema,
  response: HttpBodySchema,
})

export const deleteV1beta1ParentDicomWebDicomWebPathHandler = defineHandler({
  param: v.object({ parent: v.string(), dicomWebPath: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: EmptySchema,
})

export const postV1beta1ParentFhirHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: HttpBodySchema,
  response: HttpBodySchema,
})

export const getV1beta1ParentFhirReferencesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      _count: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      _page_token: v.string(),
      _summary: v.string(),
      _type: v.string(),
      target: v.string(),
    }),
  ),
  response: HttpBodySchema,
})

export const getV1beta1ParentFhirConceptMapTranslateHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      code: v.string(),
      conceptMapVersion: v.string(),
      source: v.string(),
      system: v.string(),
      target: v.string(),
      url: v.string(),
    }),
  ),
  response: HttpBodySchema,
})

export const getV1beta1ParentFhirObservationLastnHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: HttpBodySchema,
})

export const postV1beta1ParentFhirSearchHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SearchResourcesRequestSchema,
  response: HttpBodySchema,
})

export const postV1beta1ParentFhirResourceTypeSearchHandler = defineHandler({
  param: v.object({ parent: v.string(), resourceType: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SearchResourcesRequestSchema,
  response: HttpBodySchema,
})

export const putV1beta1ParentFhirTypeHandler = defineHandler({
  param: v.object({ parent: v.string(), type: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: HttpBodySchema,
  response: HttpBodySchema,
})

export const postV1beta1ParentFhirTypeHandler = defineHandler({
  param: v.object({ parent: v.string(), type: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: HttpBodySchema,
  response: HttpBodySchema,
})

export const deleteV1beta1ParentFhirTypeHandler = defineHandler({
  param: v.object({ parent: v.string(), type: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: EmptySchema,
})

export const patchV1beta1ParentFhirTypeHandler = defineHandler({
  param: v.object({ parent: v.string(), type: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: HttpBodySchema,
  response: HttpBodySchema,
})

export const postV1beta1ParentFhirTypeValidateHandler = defineHandler({
  param: v.object({ parent: v.string(), type: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      profile: v.string(),
    }),
  ),
  json: HttpBodySchema,
  response: HttpBodySchema,
})

export const getV1beta1ParentFhirStoresHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListFhirStoresResponseSchema,
})

export const postV1beta1ParentFhirStoresHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      fhirStoreId: v.string(),
    }),
  ),
  json: FhirStoreSchema,
  response: FhirStoreSchema,
})

export const getV1beta1ParentHl7V2StoresHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListHl7V2StoresResponseSchema,
})

export const postV1beta1ParentHl7V2StoresHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      hl7V2StoreId: v.string(),
    }),
  ),
  json: Hl7V2StoreSchema,
  response: Hl7V2StoreSchema,
})

export const getV1beta1ParentMessagesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      view: v.picklist([
        'MESSAGE_VIEW_UNSPECIFIED',
        'RAW_ONLY',
        'PARSED_ONLY',
        'FULL',
        'SCHEMATIZED_ONLY',
        'BASIC',
      ]),
    }),
  ),
  response: ListMessagesResponseSchema,
})

export const postV1beta1ParentMessagesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CreateMessageRequestSchema,
  response: MessageSchema,
})

export const getV1beta1ParentMessagesBatchGetHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      ids: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      view: v.picklist([
        'MESSAGE_VIEW_UNSPECIFIED',
        'RAW_ONLY',
        'PARSED_ONLY',
        'FULL',
        'SCHEMATIZED_ONLY',
        'BASIC',
      ]),
    }),
  ),
  response: BatchGetMessagesResponseSchema,
})

export const postV1beta1ParentMessagesIngestHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: IngestMessageRequestSchema,
  response: IngestMessageResponseSchema,
})

export const getV1beta1ParentUserDataMappingsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListUserDataMappingsResponseSchema,
})

export const postV1beta1ParentUserDataMappingsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: UserDataMappingSchema,
  response: UserDataMappingSchema,
})

export const getV1beta1ResourceGetIamPolicyHandler = defineHandler({
  param: v.object({ resource: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      'options.requestedPolicyVersion': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: PolicySchema,
})

export const postV1beta1ResourceSetIamPolicyHandler = defineHandler({
  param: v.object({ resource: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SetIamPolicyRequestSchema,
  response: PolicySchema,
})

export const postV1beta1ResourceTestIamPermissionsHandler = defineHandler({
  param: v.object({ resource: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: TestIamPermissionsRequestSchema,
  response: TestIamPermissionsResponseSchema,
})

export const postV1beta1SourceDatasetDeidentifyHandler = defineHandler({
  param: v.object({ sourceDataset: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: DeidentifyDatasetRequestSchema,
  response: OperationSchema,
})

export const postV1beta1SourceStoreDeidentifyHandler = defineHandler({
  param: v.object({ sourceStore: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: DeidentifyFhirStoreRequestSchema,
  response: OperationSchema,
})
