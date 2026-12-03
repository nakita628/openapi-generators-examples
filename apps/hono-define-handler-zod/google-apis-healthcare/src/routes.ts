import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ImageConfigSchema = z
  .object({
    additionalInfoTypes: z
      .array(z.string())
      .meta({
        description:
          'Additional InfoTypes to redact in the images in addition to those used by `text_redaction_mode`. Can only be used when `text_redaction_mode` is set to `REDACT_SENSITIVE_TEXT`, `REDACT_SENSITIVE_TEXT_CLEAN_DESCRIPTORS` or `TEXT_REDACTION_MODE_UNSPECIFIED`.',
      })
      .exactOptional(),
    excludeInfoTypes: z
      .array(z.string())
      .meta({
        description:
          'InfoTypes to skip redacting, overriding those used by `text_redaction_mode`. Can only be used when `text_redaction_mode` is set to `REDACT_SENSITIVE_TEXT` or `REDACT_SENSITIVE_TEXT_CLEAN_DESCRIPTORS`.',
      })
      .exactOptional(),
    textRedactionMode: z
      .enum([
        'TEXT_REDACTION_MODE_UNSPECIFIED',
        'REDACT_ALL_TEXT',
        'REDACT_SENSITIVE_TEXT',
        'REDACT_NO_TEXT',
        'REDACT_SENSITIVE_TEXT_CLEAN_DESCRIPTORS',
      ])
      .meta({ description: 'Determines how to redact text from image.' })
      .exactOptional(),
  })
  .meta({ description: 'Specifies how to handle de-identification of image pixels.' })

export type ImageConfig = z.infer<typeof ImageConfigSchema>

export const CleanTextTagSchema = z
  .object({})
  .meta({
    description:
      'Inspect text and transform sensitive text. Configurable using `TextConfig`. Supported [Value Representations] (http://dicom.nema.org/medical/dicom/2018e/output/chtml/part05/sect_6.2.html#table_6.2-1): AE, LO, LT, PN, SH, ST, UC, UT, DA, DT, AS',
  })

export type CleanTextTag = z.infer<typeof CleanTextTagSchema>

export const DeleteTagSchema = z.object({}).meta({ description: 'Delete tag.' })

export type DeleteTag = z.infer<typeof DeleteTagSchema>

export const KeepTagSchema = z.object({}).meta({ description: 'Keep tag unchanged.' })

export type KeepTag = z.infer<typeof KeepTagSchema>

export const RecurseTagSchema = z
  .object({})
  .meta({
    description:
      'Recursively apply DICOM de-id to tags nested in a sequence. Supported [Value Representation] (http://dicom.nema.org/medical/dicom/2018e/output/chtml/part05/sect_6.2.html#table_6.2-1): SQ',
  })

export type RecurseTag = z.infer<typeof RecurseTagSchema>

export const RegenUidTagSchema = z
  .object({})
  .meta({
    description:
      'Replace UID with a new generated UID. Supported [Value Representation] (http://dicom.nema.org/medical/dicom/2018e/output/chtml/part05/sect_6.2.html#table_6.2-1): UI',
  })

export type RegenUidTag = z.infer<typeof RegenUidTagSchema>

export const RemoveTagSchema = z.object({}).meta({ description: 'Replace with empty tag.' })

export type RemoveTag = z.infer<typeof RemoveTagSchema>

export const ResetTagSchema = z
  .object({})
  .meta({ description: 'Reset tag to a placeholder value.' })

export type ResetTag = z.infer<typeof ResetTagSchema>

export const ActionSchema = z
  .object({
    cleanImageTag: ImageConfigSchema.meta({
      description:
        "Inspect image and transform sensitive burnt-in text. Doesn't apply to elements nested in a sequence, which revert to `Keep`. Supported [tags](http://dicom.nema.org/medical/dicom/2018e/output/chtml/part06/chapter_6.html): PixelData",
    }).exactOptional(),
    cleanTextTag: CleanTextTagSchema.meta({
      description:
        'Inspect text and transform sensitive text. Configurable via TextConfig. Supported Value Representations: AE, LO, LT, PN, SH, ST, UC, UT, DA, DT, AS',
    }).exactOptional(),
    deleteTag: DeleteTagSchema.meta({ description: 'Delete tag.' }).exactOptional(),
    keepTag: KeepTagSchema.meta({ description: 'Keep tag unchanged.' }).exactOptional(),
    queries: z
      .array(z.string())
      .meta({
        description:
          'Select all tags with the listed tag IDs, names, or Value Representations (VRs). Examples: ID: "00100010" Keyword: "PatientName" VR: "PN"',
      })
      .exactOptional(),
    recurseTag: RecurseTagSchema.meta({
      description:
        'Recursively apply DICOM de-id to tags nested in a sequence. Supported [Value Representation] (http://dicom.nema.org/medical/dicom/2018e/output/chtml/part05/sect_6.2.html#table_6.2-1): SQ',
    }).exactOptional(),
    regenUidTag: RegenUidTagSchema.meta({
      description:
        'Replace UID with a new generated UID. Supported [Value Representation] (http://dicom.nema.org/medical/dicom/2018e/output/chtml/part05/sect_6.2.html#table_6.2-1): UI',
    }).exactOptional(),
    removeTag: RemoveTagSchema.meta({ description: 'Replace with empty tag.' }).exactOptional(),
    resetTag: ResetTagSchema.meta({
      description: 'Reset tag to a placeholder value.',
    }).exactOptional(),
  })
  .meta({ description: 'Specifies a selection of tags and an `Action` to apply to each one.' })

export type Action = z.infer<typeof ActionSchema>

export const ActivateConsentRequestSchema = z
  .object({
    consentArtifact: z
      .string()
      .meta({
        description:
          "Required. The resource name of the Consent artifact that contains documentation of the user's consent, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}/consentArtifacts/{consent_artifact_id}`. If the draft Consent had a Consent artifact, this Consent artifact overwrites it.",
      })
      .exactOptional(),
    expireTime: z
      .string()
      .meta({ description: 'Timestamp in UTC of when this Consent is considered expired.' })
      .exactOptional(),
    ttl: z
      .string()
      .meta({ description: 'The time to live for this Consent from when it is marked as active.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Activates the latest revision of the specified Consent by committing a new revision with `state` updated to `ACTIVE`. If the latest revision of the given Consent is in the `ACTIVE` state, no new revision is committed. A FAILED_PRECONDITION error occurs if the latest revision of the given consent is in the `REJECTED` or `REVOKED` state.',
  })

export type ActivateConsentRequest = z.infer<typeof ActivateConsentRequestSchema>

export const AnalyzeEntitiesRequestSchema = z
  .object({
    documentContent: z
      .string()
      .meta({ description: 'document_content is a document to be annotated.' })
      .exactOptional(),
    licensedVocabularies: z
      .array(z.enum(['LICENSED_VOCABULARY_UNSPECIFIED', 'ICD10CM', 'SNOMEDCT_US']))
      .meta({
        description:
          'A list of licensed vocabularies to use in the request, in addition to the default unlicensed vocabularies.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The request to analyze healthcare entities in a document.' })

export type AnalyzeEntitiesRequest = z.infer<typeof AnalyzeEntitiesRequestSchema>

export const EntitySchema = z
  .object({
    entityId: z
      .string()
      .meta({
        description:
          'entity_id is a first class field entity_id uniquely identifies this concept and its meta-vocabulary. For example, "UMLS/C0000970".',
      })
      .exactOptional(),
    preferredTerm: z
      .string()
      .meta({
        description:
          'preferred_term is the preferred term for this concept. For example, "Acetaminophen". For ad hoc entities formed by normalization, this is the most popular unnormalized string.',
      })
      .exactOptional(),
    vocabularyCodes: z
      .array(z.string())
      .meta({
        description:
          'Vocabulary codes are first-class fields and differentiated from the concept unique identifier (entity_id). vocabulary_codes contains the representation of this concept in particular vocabularies, such as ICD-10, SNOMED-CT and RxNORM. These are prefixed by the name of the vocabulary, followed by the unique code within that vocabulary. For example, "RXNORM/A10334543".',
      })
      .exactOptional(),
  })
  .meta({ description: 'The candidate entities that an entity mention could link to.' })

export type Entity = z.infer<typeof EntitySchema>

export const FeatureSchema = z
  .object({
    confidence: z
      .number()
      .meta({
        description: "The model's confidence in this feature annotation. A number between 0 and 1.",
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'The value of this feature annotation. Its range depends on the type of the feature.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A feature of an entity mention.' })

export type Feature = z.infer<typeof FeatureSchema>

export const LinkedEntitySchema = z
  .object({
    entityId: z
      .string()
      .meta({
        description:
          'entity_id is a concept unique identifier. These are prefixed by a string that identifies the entity coding system, followed by the unique identifier within that system. For example, "UMLS/C0000970". This also supports ad hoc entities, which are formed by normalizing entity mention content.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'EntityMentions can be linked to multiple entities using a LinkedEntity message lets us add other fields, e.g. confidence.',
  })

export type LinkedEntity = z.infer<typeof LinkedEntitySchema>

export const TextSpanSchema = z
  .object({
    beginOffset: z
      .int32()
      .meta({ description: 'The unicode codepoint index of the beginning of this span.' })
      .exactOptional(),
    content: z
      .string()
      .meta({ description: 'The original text contained in this span.' })
      .exactOptional(),
  })
  .meta({ description: 'A span of text in the provided document.' })

export type TextSpan = z.infer<typeof TextSpanSchema>

export const EntityMentionSchema = z
  .object({
    certaintyAssessment: FeatureSchema.meta({
      description:
        'The certainty assessment of the entity mention. Its value is one of: LIKELY, SOMEWHAT_LIKELY, UNCERTAIN, SOMEWHAT_UNLIKELY, UNLIKELY, CONDITIONAL',
    }).exactOptional(),
    confidence: z
      .number()
      .meta({
        description:
          "The model's confidence in this entity mention annotation. A number between 0 and 1.",
      })
      .exactOptional(),
    linkedEntities: z
      .array(LinkedEntitySchema)
      .meta({
        description:
          'linked_entities are candidate ontological concepts that this entity mention may refer to. They are sorted by decreasing confidence.',
      })
      .exactOptional(),
    mentionId: z
      .string()
      .meta({
        description: 'mention_id uniquely identifies each entity mention in a single response.',
      })
      .exactOptional(),
    subject: FeatureSchema.meta({
      description:
        'The subject this entity mention relates to. Its value is one of: PATIENT, FAMILY_MEMBER, OTHER',
    }).exactOptional(),
    temporalAssessment: FeatureSchema.meta({
      description:
        'How this entity mention relates to the subject temporally. Its value is one of: CURRENT, CLINICAL_HISTORY, FAMILY_HISTORY, UPCOMING, ALLERGY',
    }).exactOptional(),
    text: TextSpanSchema.meta({
      description: 'text is the location of the entity mention in the document.',
    }).exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'The semantic type of the entity: UNKNOWN_ENTITY_TYPE, ALONE, ANATOMICAL_STRUCTURE, ASSISTED_LIVING, BF_RESULT, BM_RESULT, BM_UNIT, BM_VALUE, BODY_FUNCTION, BODY_MEASUREMENT, COMPLIANT, DOESNOT_FOLLOWUP, FAMILY, FOLLOWSUP, LABORATORY_DATA, LAB_RESULT, LAB_UNIT, LAB_VALUE, MEDICAL_DEVICE, MEDICINE, MED_DOSE, MED_DURATION, MED_FORM, MED_FREQUENCY, MED_ROUTE, MED_STATUS, MED_STRENGTH, MED_TOTALDOSE, MED_UNIT, NON_COMPLIANT, OTHER_LIVINGSTATUS, PROBLEM, PROCEDURE, PROCEDURE_RESULT, PROC_METHOD, REASON_FOR_NONCOMPLIANCE, SEVERITY, SUBSTANCE_ABUSE, UNCLEAR_FOLLOWUP.',
      })
      .exactOptional(),
  })
  .meta({ description: 'An entity mention in the document.' })

export type EntityMention = z.infer<typeof EntityMentionSchema>

export const EntityMentionRelationshipSchema = z
  .object({
    confidence: z
      .number()
      .meta({ description: "The model's confidence in this annotation. A number between 0 and 1." })
      .exactOptional(),
    objectId: z
      .string()
      .meta({ description: 'object_id is the id of the object entity mention.' })
      .exactOptional(),
    subjectId: z
      .string()
      .meta({ description: 'subject_id is the id of the subject entity mention.' })
      .exactOptional(),
  })
  .meta({ description: 'Defines directed relationship from one entity mention to another.' })

export type EntityMentionRelationship = z.infer<typeof EntityMentionRelationshipSchema>

export const AnalyzeEntitiesResponseSchema = z
  .object({
    entities: z
      .array(EntitySchema)
      .meta({
        description:
          'The union of all the candidate entities that the entity_mentions in this response could link to. These are UMLS concepts or normalized mention content.',
      })
      .exactOptional(),
    entityMentions: z
      .array(EntityMentionSchema)
      .meta({
        description:
          'entity_mentions contains all the annotated medical entities that were mentioned in the provided document.',
      })
      .exactOptional(),
    relationships: z
      .array(EntityMentionRelationshipSchema)
      .meta({
        description:
          'relationships contains all the binary relationships that were identified between entity mentions within the provided document.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Includes recognized entity mentions and relationships between them.' })

export type AnalyzeEntitiesResponse = z.infer<typeof AnalyzeEntitiesResponseSchema>

export const CloudHealthcareSourceSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Full path of a Cloud Healthcare API resource.' })
      .exactOptional(),
  })
  .meta({ description: 'Cloud Healthcare API resource.' })

export type CloudHealthcareSource = z.infer<typeof CloudHealthcareSourceSchema>

export const AnnotationSourceSchema = z
  .object({
    cloudHealthcareSource: CloudHealthcareSourceSchema.meta({
      description: 'Cloud Healthcare API resource.',
    }).exactOptional(),
  })
  .meta({ description: 'AnnotationSource holds the source information of the annotation.' })

export type AnnotationSource = z.infer<typeof AnnotationSourceSchema>

export const VertexSchema = z
  .object({
    x: z.float32().meta({ description: 'X coordinate.' }).exactOptional(),
    y: z.float32().meta({ description: 'Y coordinate.' }).exactOptional(),
  })
  .meta({ description: 'A 2D coordinate in an image. The origin is the top-left.' })

export type Vertex = z.infer<typeof VertexSchema>

export const BoundingPolySchema = z
  .object({
    label: z.string().meta({ description: 'A description of this polygon.' }).exactOptional(),
    vertices: z
      .array(VertexSchema)
      .meta({ description: 'List of the vertices of this polygon.' })
      .exactOptional(),
  })
  .meta({ description: 'A bounding polygon for the detected image annotation.' })

export type BoundingPoly = z.infer<typeof BoundingPolySchema>

export const ImageAnnotationSchema = z
  .object({
    boundingPolys: z
      .array(BoundingPolySchema)
      .meta({ description: 'The list of polygons outlining the sensitive regions in the image.' })
      .exactOptional(),
    frameIndex: z
      .int32()
      .meta({
        description:
          '0-based index of the image frame. For example, an image frame in a DICOM instance.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Image annotation.' })

export type ImageAnnotation = z.infer<typeof ImageAnnotationSchema>

export const ResourceAnnotationSchema = z
  .object({
    label: z
      .string()
      .meta({ description: 'A description of the annotation record.' })
      .exactOptional(),
  })
  .meta({ description: 'Resource level annotation.' })

export type ResourceAnnotation = z.infer<typeof ResourceAnnotationSchema>

export const FindingSchema = z.object({
  end: z
    .string()
    .meta({ description: 'Zero-based ending index of the found text, exclusively.' })
    .exactOptional(),
  infoType: z
    .string()
    .meta({
      description:
        'The type of information stored in this text range. For example, HumanName, BirthDate, or Address.',
    })
    .exactOptional(),
  quote: z
    .string()
    .meta({
      description:
        'The snippet of the sensitive text. This field is only populated during deidentification if `store_quote` is set to true in DeidentifyConfig.',
    })
    .exactOptional(),
  start: z
    .string()
    .meta({ description: 'Zero-based starting index of the found text, inclusively.' })
    .exactOptional(),
})

export type Finding = z.infer<typeof FindingSchema>

export const DetailSchema = z
  .object({ findings: z.array(FindingSchema).exactOptional() })
  .meta({
    description: 'Contains multiple sensitive information findings for each resource slice.',
  })

export type Detail = z.infer<typeof DetailSchema>

export const SensitiveTextAnnotationSchema = z
  .object({
    details: z
      .record(z.string(), DetailSchema)
      .meta({
        description:
          'Maps from a resource slice. For example, FHIR resource field path to a set of sensitive text findings. For example, Appointment.Narrative text1 --> {findings_1, findings_2, findings_3}',
      })
      .exactOptional(),
  })
  .meta({
    description: 'A TextAnnotation specifies a text range that includes sensitive information.',
  })

export type SensitiveTextAnnotation = z.infer<typeof SensitiveTextAnnotationSchema>

export const AnnotationSchema = z
  .object({
    annotationSource: AnnotationSourceSchema.meta({
      description: 'Details of the source.',
    }).exactOptional(),
    customData: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Additional information for this annotation record, such as annotator and verifier information or study campaign.',
      })
      .exactOptional(),
    imageAnnotation: ImageAnnotationSchema.meta({
      description: 'Annotations for images. For example, bounding polygons.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Resource name of the Annotation, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/annotationStores/{annotation_store_id}/annotations/{annotation_id}`.',
      })
      .exactOptional(),
    resourceAnnotation: ResourceAnnotationSchema.meta({
      description: 'Annotations for resource. For example, classification tags.',
    }).exactOptional(),
    textAnnotation: SensitiveTextAnnotationSchema.meta({
      description:
        'Annotations for sensitive texts. For example, a range that describes the location of sensitive text.',
    }).exactOptional(),
  })
  .meta({ description: 'An annotation record.' })

export type Annotation = z.infer<typeof AnnotationSchema>

export const AnnotationConfigSchema = z
  .object({
    annotationStoreName: z
      .string()
      .meta({
        description:
          'The name of the annotation store, in the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/annotationStores/{annotation_store_id}`). * The destination annotation store must be in the same project as the source data. De-identifying data across multiple projects is not supported. * The destination annotation store must exist when using DeidentifyDicomStore or DeidentifyFhirStore. DeidentifyDataset automatically creates the destination annotation store.',
      })
      .exactOptional(),
    storeQuote: z
      .boolean()
      .meta({
        description:
          'If set to true, the sensitive texts are included in SensitiveTextAnnotation of Annotation.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Specifies how to store annotations during de-identification operation.' })

export type AnnotationConfig = z.infer<typeof AnnotationConfigSchema>

export const AnnotationStoreSchema = z
  .object({
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. User-supplied key-value pairs used to organize Annotation stores. Label keys must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: \\p{Ll}\\p{Lo}{0,62} Label values must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} No more than 64 labels can be associated with a given store.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Resource name of the Annotation store, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/annotationStores/{annotation_store_id}`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An Annotation store that can store annotation resources such as labels and tags for text, image and audio.',
  })

export type AnnotationStore = z.infer<typeof AnnotationStoreSchema>

export const ArchiveUserDataMappingRequestSchema = z
  .object({})
  .meta({ description: 'Archives the specified User data mapping.' })

export type ArchiveUserDataMappingRequest = z.infer<typeof ArchiveUserDataMappingRequestSchema>

export const ArchiveUserDataMappingResponseSchema = z
  .object({})
  .meta({ description: 'Archives the specified User data mapping.' })

export type ArchiveUserDataMappingResponse = z.infer<typeof ArchiveUserDataMappingResponseSchema>

export const AttributeSchema = z
  .object({
    attributeDefinitionId: z
      .string()
      .meta({ description: 'Indicates the name of an attribute defined in the consent store.' })
      .exactOptional(),
    values: z
      .array(z.string())
      .meta({
        description:
          'The value of the attribute. Must be an acceptable value as defined in the consent store. For example, if the consent store defines "data type" with acceptable values "questionnaire" and "step-count", when the attribute name is data type, this field must contain one of those values.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An attribute value for a Consent or User data mapping. Each Attribute must have a corresponding AttributeDefinition in the consent store that defines the default and allowed values.',
  })

export type Attribute = z.infer<typeof AttributeSchema>

export const AttributeDefinitionSchema = z
  .object({
    allowedValues: z
      .array(z.string())
      .meta({
        description:
          'Required. Possible values for the attribute. The number of allowed values must not exceed 500. An empty list is invalid. The list can only be expanded after creation.',
      })
      .exactOptional(),
    category: z
      .enum(['CATEGORY_UNSPECIFIED', 'RESOURCE', 'REQUEST'])
      .meta({
        description:
          'Required. The category of the attribute. The value of this field cannot be changed after creation.',
      })
      .exactOptional(),
    consentDefaultValues: z
      .array(z.string())
      .meta({
        description:
          'Optional. Default values of the attribute in Consents. If no default values are specified, it defaults to an empty value.',
      })
      .exactOptional(),
    dataMappingDefaultValue: z
      .string()
      .meta({
        description:
          'Optional. Default value of the attribute in User data mappings. If no default value is specified, it defaults to an empty value. This field is only applicable to attributes of the category `RESOURCE`.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Optional. A description of the attribute.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Resource name of the Attribute definition, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}/attributeDefinitions/{attribute_definition_id}`. Cannot be changed after creation.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A client-defined consent attribute.' })

export type AttributeDefinition = z.infer<typeof AttributeDefinitionSchema>

export const AuditLogConfigSchema = z
  .object({
    exemptedMembers: z
      .array(z.string())
      .meta({
        description:
          'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
      })
      .exactOptional(),
    logType: z
      .enum(['LOG_TYPE_UNSPECIFIED', 'ADMIN_READ', 'DATA_WRITE', 'DATA_READ'])
      .meta({ description: 'The log type that this config enables.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
  })

export type AuditLogConfig = z.infer<typeof AuditLogConfigSchema>

export const AuditConfigSchema = z
  .object({
    auditLogConfigs: z
      .array(AuditLogConfigSchema)
      .meta({ description: 'The configuration for logging of each type of permission.' })
      .exactOptional(),
    service: z
      .string()
      .meta({
        description:
          'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
  })

export type AuditConfig = z.infer<typeof AuditConfigSchema>

export const SegmentSchema = z
  .object({
    fields: z
      .record(z.string(), z.string())
      .meta({
        description:
          'A mapping from the positional location to the value. The key string uses zero-based indexes separated by dots to identify Fields, components and sub-components. A bracket notation is also used to identify different instances of a repeated field. Regex for key: (\\d+)(\\[\\d+\\])?(.\\d+)?(.\\d+)? Examples of (key, value) pairs: * (0.1, "hemoglobin") denotes that the first component of Field 0 has the value "hemoglobin". * (1.1.2, "CBC") denotes that the second sub-component of the first component of Field 1 has the value "CBC". * (1[0].1, "HbA1c") denotes that the first component of the first Instance of Field 1, which is repeated, has the value "HbA1c".',
      })
      .exactOptional(),
    segmentId: z
      .string()
      .meta({
        description: 'A string that indicates the type of segment. For example, EVN or PID.',
      })
      .exactOptional(),
    setId: z
      .string()
      .meta({
        description:
          "Set ID for segments that can be in a set. This can be empty if it's missing or isn't applicable.",
      })
      .exactOptional(),
  })
  .meta({ description: 'A segment in a structured format.' })

export type Segment = z.infer<typeof SegmentSchema>

export const ParsedDataSchema = z
  .object({ segments: z.array(SegmentSchema).exactOptional() })
  .meta({ description: 'The content of an HL7v2 message in a structured format.' })

export type ParsedData = z.infer<typeof ParsedDataSchema>

export const PatientIdSchema = z
  .object({
    type: z.string().meta({ description: 'ID type. For example, MRN or NHS.' }).exactOptional(),
    value: z.string().meta({ description: "The patient's unique identifier." }).exactOptional(),
  })
  .meta({ description: 'A patient identifier and associated type.' })

export type PatientId = z.infer<typeof PatientIdSchema>

export const SchematizedDataSchema = z
  .object({
    data: z.string().meta({ description: 'JSON output of the parser.' }).exactOptional(),
    error: z.string().meta({ description: 'The error output of the parser.' }).exactOptional(),
  })
  .meta({
    description: 'The content of an HL7v2 message in a structured format as specified by a schema.',
  })

export type SchematizedData = z.infer<typeof SchematizedDataSchema>

export const MessageSchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description: 'Output only. The datetime when the message was created. Set by the server.',
        readOnly: true,
      })
      .exactOptional(),
    data: z.string().meta({ description: 'Raw message bytes.' }).exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'User-supplied key-value pairs used to organize HL7v2 stores. Label keys must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: \\p{Ll}\\p{Lo}{0,62} Label values are optional, must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} No more than 64 labels can be associated with a given store.',
      })
      .exactOptional(),
    messageType: z
      .string()
      .meta({ description: 'The message type for this message. MSH-9.1.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Resource name of the Message, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/hl7V2Stores/{hl7_v2_store_id}/messages/{message_id}`. Assigned by the server.',
      })
      .exactOptional(),
    parsedData: ParsedDataSchema.meta({
      description: 'Output only. The parsed version of the raw message data.',
      readOnly: true,
    }).exactOptional(),
    patientIds: z
      .array(PatientIdSchema)
      .meta({
        description:
          'All patient IDs listed in the PID-2, PID-3, and PID-4 segments of this message.',
      })
      .exactOptional(),
    schematizedData: SchematizedDataSchema.meta({
      description:
        "The parsed version of the raw message data schematized according to this store's schemas and type definitions.",
    }).exactOptional(),
    sendFacility: z
      .string()
      .meta({ description: 'The hospital that this message came from. MSH-4.' })
      .exactOptional(),
    sendTime: z
      .string()
      .meta({ description: 'The datetime the sending application sent this message. MSH-7.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A complete HL7v2 message. See [Introduction to HL7 Standards] (https://www.hl7.org/implement/standards/index.cfm?ref=common) for details on the standard.',
  })

export type Message = z.infer<typeof MessageSchema>

export const BatchGetMessagesResponseSchema = z
  .object({
    messages: z
      .array(MessageSchema)
      .meta({ description: 'The returned Messages. See `MessageView` for populated fields.' })
      .exactOptional(),
  })
  .meta({ description: 'Gets multiple messages in a specified HL7v2 store.' })

export type BatchGetMessagesResponse = z.infer<typeof BatchGetMessagesResponseSchema>

export const ExprSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
      })
      .exactOptional(),
    expression: z
      .string()
      .meta({
        description:
          'Textual representation of an expression in Common Expression Language syntax.',
      })
      .exactOptional(),
    location: z
      .string()
      .meta({
        description:
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  })

export type Expr = z.infer<typeof ExprSchema>

export const BindingSchema = z
  .object({
    condition: ExprSchema.meta({
      description:
        'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
    }).exactOptional(),
    members: z
      .array(z.string())
      .meta({
        description:
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
      })
      .exactOptional(),
    role: z
      .string()
      .meta({
        description:
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Associates `members`, or principals, with a `role`.' })

export type Binding = z.infer<typeof BindingSchema>

export const CancelOperationRequestSchema = z
  .object({})
  .meta({ description: 'The request message for Operations.CancelOperation.' })

export type CancelOperationRequest = z.infer<typeof CancelOperationRequestSchema>

export const CharacterMaskConfigSchema = z
  .object({
    maskingCharacter: z
      .string()
      .meta({
        description: 'Character to mask the sensitive values. If not supplied, defaults to "*".',
      })
      .exactOptional(),
  })
  .meta({ description: 'Mask a string by replacing its characters with a fixed character.' })

export type CharacterMaskConfig = z.infer<typeof CharacterMaskConfigSchema>

export const CharacterMaskFieldSchema = z
  .object({})
  .meta({
    description:
      'Replace field value with masking character. Supported [types](https://www.hl7.org/fhir/datatypes.html): Code, Decimal, HumanName, Id, LanguageCode, Markdown, Oid, String, Uri, Uuid, Xhtml',
  })

export type CharacterMaskField = z.infer<typeof CharacterMaskFieldSchema>

export const ConsentListSchema = z
  .object({
    consents: z
      .array(z.string())
      .meta({
        description:
          'The resource names of the Consents to evaluate against, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}/consents/{consent_id}`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'List of resource names of Consent resources.' })

export type ConsentList = z.infer<typeof ConsentListSchema>

export const CheckDataAccessRequestSchema = z
  .object({
    consentList: ConsentListSchema.meta({
      description:
        'Optional. Specific Consents to evaluate the access request against. These Consents must have the same `user_id` as the evaluated User data mapping, must exist in the current `consent_store`, and have a `state` of either `ACTIVE` or `DRAFT`. A maximum of 100 Consents can be provided here. If no selection is specified, the access request is evaluated against all `ACTIVE` unexpired Consents with the same `user_id` as the evaluated User data mapping.',
    }).exactOptional(),
    dataId: z
      .string()
      .meta({
        description:
          'Required. The unique identifier of the resource to check access for. This identifier must correspond to a User data mapping in the given consent store.',
      })
      .exactOptional(),
    requestAttributes: z
      .record(z.string(), z.string())
      .meta({
        description: 'The values of request attributes associated with this access request.',
      })
      .exactOptional(),
    responseView: z
      .enum(['RESPONSE_VIEW_UNSPECIFIED', 'BASIC', 'FULL'])
      .meta({
        description:
          'Optional. The view for CheckDataAccessResponse. If unspecified, defaults to `BASIC` and returns `consented` as `TRUE` or `FALSE`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Checks if a particular data_id of a User data mapping in the given consent store is consented for a given use.',
  })

export type CheckDataAccessRequest = z.infer<typeof CheckDataAccessRequestSchema>

export const ConsentEvaluationSchema = z
  .object({
    evaluationResult: z
      .enum([
        'EVALUATION_RESULT_UNSPECIFIED',
        'NOT_APPLICABLE',
        'NO_MATCHING_POLICY',
        'NO_SATISFIED_POLICY',
        'HAS_SATISFIED_POLICY',
      ])
      .meta({ description: 'The evaluation result.' })
      .exactOptional(),
  })
  .meta({ description: 'The detailed evaluation of a particular Consent.' })

export type ConsentEvaluation = z.infer<typeof ConsentEvaluationSchema>

export const CheckDataAccessResponseSchema = z
  .object({
    consentDetails: z
      .record(z.string(), ConsentEvaluationSchema)
      .meta({
        description: 'The resource names of all evaluated Consents mapped to their evaluation.',
      })
      .exactOptional(),
    consented: z
      .boolean()
      .meta({ description: 'Whether the requested resource is consented for the given use.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Checks if a particular data_id of a User data mapping in the given consent store is consented for a given use.',
  })

export type CheckDataAccessResponse = z.infer<typeof CheckDataAccessResponseSchema>

export const CleanDescriptorsOptionSchema = z
  .object({})
  .meta({
    description:
      'This option is based on the DICOM Standard\'s [Clean Descriptors Option](http://dicom.nema.org/medical/dicom/2018e/output/chtml/part15/sect_E.3.5.html), and the `CleanText` `Action` is applied to all the specified fields. When cleaning text, the process attempts to transform phrases matching any of the tags marked for removal (action codes D, Z, X, and U) in the [Basic Profile](http://dicom.nema.org/medical/dicom/2018e/output/chtml/part15/chapter_E.html). These contextual phrases are replaced with the token "[CTX]". This option uses an additional `InfoType` during inspection.',
  })

export type CleanDescriptorsOption = z.infer<typeof CleanDescriptorsOptionSchema>

export const CleanTextFieldSchema = z
  .object({})
  .meta({
    description:
      'Inspect text and transform sensitive text. Configure using `TextConfig`. Supported [types](https://www.hl7.org/fhir/datatypes.html): Code, Date, DateTime, Decimal, HumanName, Id, LanguageCode, Markdown, Oid, String, Uri, Uuid, Xhtml',
  })

export type CleanTextField = z.infer<typeof CleanTextFieldSchema>

export const ConfigureSearchRequestSchema = z
  .object({
    canonicalUrls: z
      .array(z.string())
      .meta({
        description:
          'The canonical URLs of the search parameters that are intended to be used for the FHIR store. See https://www.hl7.org/fhir/references.html#canonical for explanation on FHIR canonical urls',
      })
      .exactOptional(),
    validateOnly: z
      .boolean()
      .meta({
        description:
          'If `validate_only` is set to true, the method will compile all the search parameters without actually setting the search config for the store and triggering the reindex.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request to configure the search parameters for the specified FHIR store.' })

export type ConfigureSearchRequest = z.infer<typeof ConfigureSearchRequestSchema>

export const GoogleCloudHealthcareV1beta1ConsentPolicySchema = z
  .object({
    authorizationRule: ExprSchema.meta({
      description:
        'Required. The request conditions to meet to grant access. In addition to any supported comparison operators, authorization rules may have `IN` operator as well as at most 10 logical operators that are limited to `AND` (`&&`), `OR` (`||`).',
    }).exactOptional(),
    resourceAttributes: z
      .array(AttributeSchema)
      .meta({
        description:
          'The resources that this policy applies to. A resource is a match if it matches all the attributes listed here. If empty, this policy applies to all User data mappings for the given user.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Represents a user's consent in terms of the resources that can be accessed and under what conditions.",
  })

export type GoogleCloudHealthcareV1beta1ConsentPolicy = z.infer<
  typeof GoogleCloudHealthcareV1beta1ConsentPolicySchema
>

export const ConsentSchema = z
  .object({
    consentArtifact: z
      .string()
      .meta({
        description:
          "Required. The resource name of the Consent artifact that contains proof of the end user's consent, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}/consentArtifacts/{consent_artifact_id}`.",
      })
      .exactOptional(),
    expireTime: z
      .string()
      .meta({ description: 'Timestamp in UTC of when this Consent is considered expired.' })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. User-supplied key-value pairs used to organize Consent resources. Metadata keys must: - be between 1 and 63 characters long - have a UTF-8 encoding of maximum 128 bytes - begin with a letter - consist of up to 63 characters including lowercase letters, numeric characters, underscores, and dashes Metadata values must be: - be between 1 and 63 characters long - have a UTF-8 encoding of maximum 128 bytes - consist of up to 63 characters including lowercase letters, numeric characters, underscores, and dashes No more than 64 metadata entries can be associated with a given consent.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Resource name of the Consent, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}/consents/{consent_id}`. Cannot be changed after creation.',
      })
      .exactOptional(),
    policies: z
      .array(GoogleCloudHealthcareV1beta1ConsentPolicySchema)
      .meta({
        description:
          "Optional. Represents a user's consent in terms of the resources that can be accessed and under what conditions.",
      })
      .exactOptional(),
    revisionCreateTime: z
      .string()
      .meta({
        description: 'Output only. The timestamp that the revision was created.',
        readOnly: true,
      })
      .exactOptional(),
    revisionId: z
      .string()
      .meta({
        description:
          "Output only. The revision ID of the Consent. The format is an 8-character hexadecimal string. Refer to a specific revision of a Consent by appending `@{revision_id}` to the Consent's resource name.",
        readOnly: true,
      })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'ACTIVE', 'ARCHIVED', 'REVOKED', 'DRAFT', 'REJECTED'])
      .meta({ description: 'Required. Indicates the current state of this Consent.' })
      .exactOptional(),
    ttl: z
      .string()
      .meta({
        description: 'Input only. The time to live for this Consent from when it is created.',
      })
      .exactOptional(),
    userId: z
      .string()
      .meta({ description: "Required. User's UUID provided by the client." })
      .exactOptional(),
  })
  .meta({ description: "Represents a user's consent." })

export type Consent = z.infer<typeof ConsentSchema>

export const ImageSchema = z
  .object({
    gcsUri: z
      .string()
      .meta({
        description:
          'Input only. Points to a Cloud Storage URI containing the consent artifact content. The URI must be in the following format: `gs://{bucket_id}/{object_id}`. The Cloud Healthcare API service account must have the `roles/storage.objectViewer` Cloud IAM role for this Cloud Storage location. The consent artifact content at this URI is copied to a Cloud Storage location managed by the Cloud Healthcare API. Responses to fetching requests return the consent artifact content in raw_bytes.',
      })
      .exactOptional(),
    rawBytes: z
      .string()
      .meta({
        description:
          'Consent artifact content represented as a stream of bytes. This field is populated when returned in GetConsentArtifact response, but not included in CreateConsentArtifact and ListConsentArtifact response.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Raw bytes representing consent artifact content.' })

export type Image = z.infer<typeof ImageSchema>

export const SignatureSchema = z
  .object({
    image: ImageSchema.meta({
      description: "Optional. An image of the user's signature.",
    }).exactOptional(),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          "Optional. Metadata associated with the user's signature. For example, the user's name or the user's title.",
      })
      .exactOptional(),
    signatureTime: z
      .string()
      .meta({ description: 'Optional. Timestamp of the signature.' })
      .exactOptional(),
    userId: z
      .string()
      .meta({ description: "Required. User's UUID provided by the client." })
      .exactOptional(),
  })
  .meta({ description: 'User signature.' })

export type Signature = z.infer<typeof SignatureSchema>

export const ConsentArtifactSchema = z
  .object({
    consentContentScreenshots: z
      .array(ImageSchema)
      .meta({
        description:
          "Optional. Screenshots, PDFs, or other binary information documenting the user's consent.",
      })
      .exactOptional(),
    consentContentVersion: z
      .string()
      .meta({
        description:
          'Optional. An string indicating the version of the consent information shown to the user.',
      })
      .exactOptional(),
    guardianSignature: SignatureSchema.meta({
      description: 'Optional. A signature from a guardian.',
    }).exactOptional(),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. Metadata associated with the Consent artifact. For example, the consent locale or user agent version.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Resource name of the Consent artifact, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}/consentArtifacts/{consent_artifact_id}`. Cannot be changed after creation.',
      })
      .exactOptional(),
    userId: z
      .string()
      .meta({ description: "Required. User's UUID provided by the client." })
      .exactOptional(),
    userSignature: SignatureSchema.meta({
      description: "Optional. User's signature.",
    }).exactOptional(),
    witnessSignature: SignatureSchema.meta({
      description: 'Optional. A signature from a witness.',
    }).exactOptional(),
  })
  .meta({ description: "Documentation of a user's consent." })

export type ConsentArtifact = z.infer<typeof ConsentArtifactSchema>

export const ConsentStoreSchema = z
  .object({
    defaultConsentTtl: z
      .string()
      .meta({
        description:
          'Optional. Default time to live for Consents created in this store. Must be at least 24 hours. Updating this field will not affect the expiration time of existing consents.',
      })
      .exactOptional(),
    enableConsentCreateOnUpdate: z
      .boolean()
      .meta({
        description:
          'Optional. If `true`, UpdateConsent creates the Consent if it does not already exist. If unspecified, defaults to `false`.',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. User-supplied key-value pairs used to organize consent stores. Label keys must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: \\p{Ll}\\p{Lo}{0,62}. Label values must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63}. No more than 64 labels can be associated with a given store. For more information: https://cloud.google.com/healthcare/docs/how-tos/labeling-resources',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Resource name of the consent store, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}`. Cannot be changed after creation.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a consent store.' })

export type ConsentStore = z.infer<typeof ConsentStoreSchema>

export const ContextualDeidConfigSchema = z
  .object({})
  .meta({
    description:
      'The fields that aren\'t marked `Keep` or `CleanText` in the `BASIC` profile are collected into a contextual phrase list. For fields marked `CleanText`, the process attempts to transform phrases matching these contextual entries. These contextual phrases are replaced with the token "[CTX]". This feature uses an additional InfoType during inspection.',
  })

export type ContextualDeidConfig = z.infer<typeof ContextualDeidConfigSchema>

export const CreateMessageRequestSchema = z
  .object({ message: MessageSchema.meta({ description: 'HL7v2 message.' }).exactOptional() })
  .meta({ description: 'Creates a new message.' })

export type CreateMessageRequest = z.infer<typeof CreateMessageRequestSchema>

export const KmsWrappedCryptoKeySchema = z
  .object({
    cryptoKey: z
      .string()
      .meta({
        description:
          'Required. The resource name of the KMS CryptoKey to use for unwrapping. For example, `projects/{project_id}/locations/{location_id}/keyRings/{keyring}/cryptoKeys/{key}`.',
      })
      .exactOptional(),
    wrappedKey: z
      .string()
      .meta({ description: 'Required. The wrapped data crypto key.' })
      .exactOptional(),
  })
  .meta({
    description:
      "Include to use an existing data crypto key wrapped by KMS. The wrapped key must be a 128-, 192-, or 256-bit key. The key must grant the Cloud IAM permission `cloudkms.cryptoKeyVersions.useToDecrypt` to the project's Cloud Healthcare Service Agent service account. For more information, see [Creating a wrapped key] (https://cloud.google.com/dlp/docs/create-wrapped-key).",
  })

export type KmsWrappedCryptoKey = z.infer<typeof KmsWrappedCryptoKeySchema>

export const CryptoHashConfigSchema = z
  .object({
    cryptoKey: z
      .string()
      .meta({
        description:
          'An AES 128/192/256 bit key. Causes the hash to be computed based on this key. A default key is generated for each Deidentify operation and is used when neither `crypto_key` nor `kms_wrapped` is specified. Must not be set if `kms_wrapped` is set.',
      })
      .exactOptional(),
    kmsWrapped: KmsWrappedCryptoKeySchema.meta({
      description: 'KMS wrapped key. Must not be set if `crypto_key` is set.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Pseudonymization method that generates surrogates via cryptographic hashing. Uses SHA-256. Outputs a base64-encoded representation of the hashed output. For example, `L7k0BHmF1ha5U3NfGykjro4xWi1MPVQPjhMAZbSV9mM=`.',
  })

export type CryptoHashConfig = z.infer<typeof CryptoHashConfigSchema>

export const CryptoHashFieldSchema = z
  .object({})
  .meta({
    description:
      'Replace field value with a hash of that value. Supported [types](https://www.hl7.org/fhir/datatypes.html): Code, Decimal, HumanName, Id, LanguageCode, Markdown, Oid, String, Uri, Uuid, Xhtml',
  })

export type CryptoHashField = z.infer<typeof CryptoHashFieldSchema>

export const DatasetSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Resource name of the dataset, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}`.',
      })
      .exactOptional(),
    timeZone: z
      .string()
      .meta({
        description:
          'The default timezone used by this dataset. Must be a either a valid IANA time zone name such as "America/New_York" or empty, which defaults to UTC. This is used for parsing times in resources, such as HL7 messages, where no explicit timezone is specified.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A message representing a health dataset. A health dataset represents a collection of healthcare data pertaining to one or more patients. This may include multiple modalities of healthcare data, such as electronic medical records or medical imaging data.',
  })

export type Dataset = z.infer<typeof DatasetSchema>

export const DateShiftConfigSchema = z
  .object({
    cryptoKey: z
      .string()
      .meta({
        description:
          'An AES 128/192/256 bit key. The date shift is computed based on this key and the patient ID. If the patient ID is empty for a DICOM resource, the date shift is computed based on this key and the study instance UID. If `crypto_key` is not set, then `kms_wrapped` is used to calculate the date shift. If neither is set, a default key is generated for each de-identify operation. Must not be set if `kms_wrapped` is set.',
      })
      .exactOptional(),
    kmsWrapped: KmsWrappedCryptoKeySchema.meta({
      description:
        'KMS wrapped key. If `kms_wrapped` is not set, then `crypto_key` is used to calculate the date shift. If neither is set, a default key is generated for each de-identify operation. Must not be set if `crypto_key` is set.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Shift a date forward or backward in time by a random amount which is consistent for a given patient and crypto key combination.',
  })

export type DateShiftConfig = z.infer<typeof DateShiftConfigSchema>

export const DateShiftFieldSchema = z
  .object({})
  .meta({
    description:
      'Shift the date by a randomized number of days. See [date shifting](https://cloud.google.com/dlp/docs/concepts-date-shifting) for more information. Supported [types](https://www.hl7.org/fhir/datatypes.html): Date, DateTime',
  })

export type DateShiftField = z.infer<typeof DateShiftFieldSchema>

export const TagFilterListSchema = z
  .object({
    tags: z
      .array(z.string())
      .meta({
        description:
          'Tags to be filtered. Tags must be DICOM Data Elements, File Meta Elements, or Directory Structuring Elements, as defined at: http://dicom.nema.org/medical/dicom/current/output/html/part06.html#table_6-1,. They may be provided by "Keyword" or "Tag". For example, "PatientID", "00100010".',
      })
      .exactOptional(),
  })
  .meta({ description: 'List of tags to be filtered.' })

export type TagFilterList = z.infer<typeof TagFilterListSchema>

export const DicomConfigSchema = z
  .object({
    filterProfile: z
      .enum([
        'TAG_FILTER_PROFILE_UNSPECIFIED',
        'MINIMAL_KEEP_LIST_PROFILE',
        'ATTRIBUTE_CONFIDENTIALITY_BASIC_PROFILE',
        'KEEP_ALL_PROFILE',
        'DEIDENTIFY_TAG_CONTENTS',
      ])
      .meta({ description: 'Tag filtering profile that determines which tags to keep/remove.' })
      .exactOptional(),
    keepList: TagFilterListSchema.meta({
      description: 'List of tags to keep. Remove all other tags.',
    }).exactOptional(),
    removeList: TagFilterListSchema.meta({
      description: 'List of tags to remove. Keep all other tags.',
    }).exactOptional(),
    skipIdRedaction: z
      .boolean()
      .meta({
        description:
          'If true, skip replacing StudyInstanceUID, SeriesInstanceUID, SOPInstanceUID, and MediaStorageSOPInstanceUID and leave them untouched. The Cloud Healthcare API regenerates these UIDs by default based on the DICOM Standard\'s reasoning: "Whilst these UIDs cannot be mapped directly to an individual out of context, given access to the original images, or to a database of the original images containing the UIDs, it would be possible to recover the individual\'s identity." http://dicom.nema.org/medical/dicom/current/output/chtml/part15/sect_E.3.9.html',
      })
      .exactOptional(),
  })
  .meta({ description: 'Specifies the parameters needed for de-identification of DICOM stores.' })

export type DicomConfig = z.infer<typeof DicomConfigSchema>

export const OptionsSchema = z
  .object({
    cleanDescriptors: CleanDescriptorsOptionSchema.meta({
      description: 'Set Clean Descriptors Option.',
    }).exactOptional(),
    cleanImage: ImageConfigSchema.meta({
      description:
        'Apply `Action.clean_image` to [`PixelData`](http://dicom.nema.org/medical/dicom/2018e/output/chtml/part06/chapter_6.html) as configured.',
    }).exactOptional(),
    primaryIds: z
      .enum(['PRIMARY_IDS_OPTION_UNSPECIFIED', 'KEEP', 'REGEN'])
      .meta({
        description:
          'Set `Action` for [`StudyInstanceUID`, `SeriesInstanceUID`, `SOPInstanceUID`, and `MediaStorageSOPInstanceUID`](http://dicom.nema.org/medical/dicom/2018e/output/chtml/part06/chapter_6.html).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Specifies additional options to apply to the base profile.' })

export type Options = z.infer<typeof OptionsSchema>

export const DicomTagConfigSchema = z
  .object({
    actions: z
      .array(ActionSchema)
      .meta({
        description:
          'Specifies custom tag selections and `Actions` to apply to them. Overrides `options` and `profile`. Conflicting `Actions` are applied in the order given.',
      })
      .exactOptional(),
    options: OptionsSchema.meta({
      description: 'Specifies additional options to apply, overriding the base `profile`.',
    }).exactOptional(),
    profileType: z
      .enum([
        'PROFILE_TYPE_UNSPECIFIED',
        'MINIMAL_KEEP_LIST_PROFILE',
        'ATTRIBUTE_CONFIDENTIALITY_BASIC_PROFILE',
        'KEEP_ALL_PROFILE',
        'DEIDENTIFY_TAG_CONTENTS',
      ])
      .meta({ description: 'Base profile type for handling DICOM tags.' })
      .exactOptional(),
  })
  .meta({
    description: 'Specifies the parameters needed for the de-identification of DICOM stores.',
  })

export type DicomTagConfig = z.infer<typeof DicomTagConfigSchema>

export const FieldMetadataSchema = z
  .object({
    action: z
      .enum(['ACTION_UNSPECIFIED', 'TRANSFORM', 'INSPECT_AND_TRANSFORM', 'DO_NOT_TRANSFORM'])
      .meta({ description: 'Deidentify action for one field.' })
      .exactOptional(),
    paths: z
      .array(z.string())
      .meta({
        description:
          'List of paths to FHIR fields to redact. Each path is a period-separated list where each component is either a field name or FHIR type name. All types begin with an upper case letter. For example, the resource field "Patient.Address.city", which uses a string type, can be matched by "Patient.Address.String". Path also supports partial matching. For example, "Patient.Address.city" can be matched by "Address.city" (Patient omitted). Partial matching and type matching can be combined. For example, "Patient.Address.city" can be matched by "Address.String". For "choice" types (those defined in the FHIR spec with the form: field[x]), use two separate components. For example, "deceasedAge.unit" is matched by "Deceased.Age.unit". Supported types are: AdministrativeGenderCode, Base64Binary, Boolean, Code, Date, DateTime, Decimal, HumanName, Id, Instant, Integer, LanguageCode, Markdown, Oid, PositiveInt, String, UnsignedInt, Uri, Uuid, Xhtml. The sub-type for HumanName(for example HumanName.given, HumanName.family) can be omitted.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies FHIR paths to match, and how to handle de-identification of matching fields.',
  })

export type FieldMetadata = z.infer<typeof FieldMetadataSchema>

export const FhirConfigSchema = z
  .object({
    defaultKeepExtensions: z
      .boolean()
      .meta({
        description:
          "The behaviour for handling FHIR extensions that aren't otherwise specified for de-identification. If true, all extensions are preserved during de-identification by default. If false or unspecified, all extensions are removed during de-identification by default.",
      })
      .exactOptional(),
    fieldMetadataList: z
      .array(FieldMetadataSchema)
      .meta({
        description:
          'Specifies FHIR paths to match and how to transform them. Any field that is not matched by a FieldMetadata is passed through to the output dataset unmodified. All extensions will be processed according to `default_keep_extensions`. If a field can be matched by more than one FieldMetadata, the first FieldMetadata.Action is applied.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Specifies how to handle de-identification of a FHIR store.' })

export type FhirConfig = z.infer<typeof FhirConfigSchema>

export const KeepFieldSchema = z.object({}).meta({ description: 'Keep field unchanged.' })

export type KeepField = z.infer<typeof KeepFieldSchema>

export const RemoveFieldSchema = z.object({}).meta({ description: 'Remove field.' })

export type RemoveField = z.infer<typeof RemoveFieldSchema>

export const GoogleCloudHealthcareV1beta1DeidentifyFieldMetadataSchema = z
  .object({
    characterMaskField: CharacterMaskFieldSchema.meta({
      description:
        "Replace the field's value with a masking character. Supported [types](https://www.hl7.org/fhir/datatypes.html): Code, Decimal, HumanName, Id, LanguageCode, Markdown, Oid, String, Uri, Uuid, Xhtml",
    }).exactOptional(),
    cleanTextField: CleanTextFieldSchema.meta({
      description:
        "Inspect the field's text and transform sensitive text. Configure using `TextConfig`. Supported [types](https://www.hl7.org/fhir/datatypes.html): Code, Date, DateTime, Decimal, HumanName, Id, LanguageCode, Markdown, Oid, String, Uri, Uuid, Xhtml",
    }).exactOptional(),
    cryptoHashField: CryptoHashFieldSchema.meta({
      description:
        'Replace field value with a hash of that value. Supported [types](https://www.hl7.org/fhir/datatypes.html): Code, Decimal, HumanName, Id, LanguageCode, Markdown, Oid, String, Uri, Uuid, Xhtml',
    }).exactOptional(),
    dateShiftField: DateShiftFieldSchema.meta({
      description:
        'Shift the date by a randomized number of days. See [date shifting](https://cloud.google.com/dlp/docs/concepts-date-shifting) for more information. Supported [types](https://www.hl7.org/fhir/datatypes.html): Date, DateTime',
    }).exactOptional(),
    keepField: KeepFieldSchema.meta({ description: 'Keep the field unchanged.' }).exactOptional(),
    paths: z
      .array(z.string())
      .meta({
        description:
          'List of paths to FHIR fields to redact. Each path is a period-separated list where each component is either a field name or FHIR type name. All types begin with an upper case letter. For example, the resource field "Patient.Address.city", which uses a string type, can be matched by "Patient.Address.String". Path also supports partialkk matching. For example, "Patient.Address.city" can be matched by "Address.city" (Patient omitted). Partial matching and type matching can be combined, for example "Patient.Address.city" can be matched by "Address.String". For "choice" types (those defined in the FHIR spec with the form: field[x]), use two separate components. For example, "deceasedAge.unit" is matched by "Deceased.Age.unit". Supported [types](https://www.hl7.org/fhir/datatypes.html) are: AdministrativeGenderCode, Base64Binary, Boolean, Code, Date, DateTime, Decimal, HumanName, Id, Instant, Integer, LanguageCode, Markdown, Oid, PositiveInt, String, UnsignedInt, Uri, Uuid, Xhtml. The sub-type for HumanName (for example HumanName.given, HumanName.family) can be omitted.',
      })
      .exactOptional(),
    removeField: RemoveFieldSchema.meta({ description: 'Remove the field.' }).exactOptional(),
  })
  .meta({
    description:
      'Specifies the FHIR paths to match and how to handle the de-identification of matching fields.',
  })

export type GoogleCloudHealthcareV1beta1DeidentifyFieldMetadata = z.infer<
  typeof GoogleCloudHealthcareV1beta1DeidentifyFieldMetadataSchema
>

export const KeepExtensionsConfigSchema = z
  .object({})
  .meta({
    description:
      "The behaviour for handling FHIR extensions that aren't otherwise specified for de-identification. If provided, all extensions are preserved during de-identification by default. If unspecified, all extensions are removed during de-identification by default.",
  })

export type KeepExtensionsConfig = z.infer<typeof KeepExtensionsConfigSchema>

export const GoogleCloudHealthcareV1beta1DeidentifyOptionsSchema = z
  .object({
    characterMaskConfig: CharacterMaskConfigSchema.meta({
      description: 'Character mask config for `CharacterMaskField` `FieldMetadatas`.',
    }).exactOptional(),
    contextualDeid: ContextualDeidConfigSchema.meta({
      description: 'Configure contextual de-id.',
    }).exactOptional(),
    cryptoHashConfig: CryptoHashConfigSchema.meta({
      description: 'Crypo hash config for `CharacterMaskField` `FieldMetadatas`.',
    }).exactOptional(),
    dateShiftConfig: DateShiftConfigSchema.meta({
      description: 'Date shifting config for `CharacterMaskField` `FieldMetadatas`.',
    }).exactOptional(),
    keepExtensions: KeepExtensionsConfigSchema.meta({
      description: 'Configure keeping extensions by default.',
    }).exactOptional(),
  })
  .meta({ description: 'Specifies additional options to apply to the base `profile`.' })

export type GoogleCloudHealthcareV1beta1DeidentifyOptions = z.infer<
  typeof GoogleCloudHealthcareV1beta1DeidentifyOptionsSchema
>

export const FhirFieldConfigSchema = z
  .object({
    fieldMetadataList: z
      .array(GoogleCloudHealthcareV1beta1DeidentifyFieldMetadataSchema)
      .meta({
        description:
          'Specifies FHIR paths to match and how to transform them. Any field that is not matched by a `FieldMetadata` is passed through to the output dataset unmodified. All extensions will be processed according to `keep_extensions`. If a field can be matched by more than one `FieldMetadata`, the first `FieldMetadata.Action` is applied. Overrides `options` and `profile`.',
      })
      .exactOptional(),
    options: GoogleCloudHealthcareV1beta1DeidentifyOptionsSchema.meta({
      description: 'Specifies additional options, overriding the base `profile`.',
    }).exactOptional(),
    profileType: z
      .enum(['PROFILE_TYPE_UNSPECIFIED', 'KEEP_ALL', 'BASIC', 'CLEAN_ALL'])
      .meta({ description: 'Base profile type for handling FHIR fields.' })
      .exactOptional(),
  })
  .meta({ description: 'Specifies how to handle the de-identification of a FHIR store.' })

export type FhirFieldConfig = z.infer<typeof FhirFieldConfigSchema>

export const FhirOutputSchema = z
  .object({
    fhirStore: z
      .string()
      .meta({
        description:
          "Name of the output FHIR store, which must already exist. You must grant the healthcare.fhirResources.update permission on the destination store to your project's **Cloud Healthcare Service Agent** [service account](https://cloud.google.com/healthcare/docs/how-tos/permissions-healthcare-api-gcp-products#the_cloud_healthcare_service_agent). The destination store must set `enable_update_create` to true. The destination store must use FHIR version R4. Writing these resources will consume FHIR operations quota from the project containing the source data. De-identify operation metadata is only generated for DICOM de-identification operations.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Details about the FHIR store to write the output to.' })

export type FhirOutput = z.infer<typeof FhirOutputSchema>

export const DeidentifyOperationMetadataSchema = z
  .object({
    fhirOutput: FhirOutputSchema.meta({
      description: 'Details about the FHIR store to write the output to.',
    }).exactOptional(),
  })
  .meta({ description: 'Details about the work the de-identify operation performed.' })

export type DeidentifyOperationMetadata = z.infer<typeof DeidentifyOperationMetadataSchema>

export const RedactConfigSchema = z
  .object({})
  .meta({
    description:
      'Define how to redact sensitive values. Default behaviour is erase. For example, "My name is Jane." becomes "My name is ."',
  })

export type RedactConfig = z.infer<typeof RedactConfigSchema>

export const ReplaceWithInfoTypeConfigSchema = z
  .object({})
  .meta({
    description:
      'When using the INSPECT_AND_TRANSFORM action, each match is replaced with the name of the info_type. For example, "My name is Jane" becomes "My name is [PERSON_NAME]." The TRANSFORM action is equivalent to redacting.',
  })

export type ReplaceWithInfoTypeConfig = z.infer<typeof ReplaceWithInfoTypeConfigSchema>

export const InfoTypeTransformationSchema = z
  .object({
    characterMaskConfig: CharacterMaskConfigSchema.meta({
      description: 'Config for character mask.',
    }).exactOptional(),
    cryptoHashConfig: CryptoHashConfigSchema.meta({
      description: 'Config for crypto hash.',
    }).exactOptional(),
    dateShiftConfig: DateShiftConfigSchema.meta({
      description: 'Config for date shift.',
    }).exactOptional(),
    infoTypes: z
      .array(z.string())
      .meta({
        description:
          '`InfoTypes` to apply this transformation to. If this is not specified, this transformation becomes the default transformation, and is used for any `info_type` that is not specified in another transformation.',
      })
      .exactOptional(),
    redactConfig: RedactConfigSchema.meta({
      description: 'Config for text redaction.',
    }).exactOptional(),
    replaceWithInfoTypeConfig: ReplaceWithInfoTypeConfigSchema.meta({
      description: 'Config for replace with InfoType.',
    }).exactOptional(),
  })
  .meta({
    description: 'A transformation to apply to text that is identified as a specific info_type.',
  })

export type InfoTypeTransformation = z.infer<typeof InfoTypeTransformationSchema>

export const TextConfigSchema = z
  .object({
    additionalTransformations: z
      .array(InfoTypeTransformationSchema)
      .meta({
        description:
          'Additional transformations to apply to the detected data, overriding `profile`.',
      })
      .exactOptional(),
    excludeInfoTypes: z
      .array(z.string())
      .meta({ description: 'InfoTypes to skip transforming, overriding `profile`.' })
      .exactOptional(),
    profileType: z
      .enum(['PROFILE_TYPE_UNSPECIFIED', 'EMPTY', 'BASIC'])
      .meta({ description: 'Base profile type for text transformation.' })
      .exactOptional(),
    transformations: z
      .array(InfoTypeTransformationSchema)
      .meta({
        description:
          'The transformations to apply to the detected data. Deprecated. Use `additional_transformations` instead.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configures how to transform sensitive text `InfoTypes`.' })

export type TextConfig = z.infer<typeof TextConfigSchema>

export const DeidentifyConfigSchema = z
  .object({
    annotation: AnnotationConfigSchema.meta({
      description:
        'Configures how annotations, meaning that the location and infoType of sensitive information findings, are created during de-identification. If unspecified, no annotations are created.',
    }).exactOptional(),
    dicom: DicomConfigSchema.meta({
      description:
        'Configures de-id of application/DICOM content. Deprecated. Use `dicom_tag_config` instead.',
    }).exactOptional(),
    dicomTagConfig: DicomTagConfigSchema.meta({
      description: 'Configures de-id of application/DICOM content.',
    }).exactOptional(),
    fhir: FhirConfigSchema.meta({
      description:
        'Configures de-id of application/FHIR content. Deprecated. Use `fhir_field_config` instead.',
    }).exactOptional(),
    fhirFieldConfig: FhirFieldConfigSchema.meta({
      description: 'Configures de-id of application/FHIR content.',
    }).exactOptional(),
    image: ImageConfigSchema.meta({
      description:
        'Configures the de-identification of image pixels in the source_dataset. Deprecated. Use `dicom_tag_config.options.clean_image` instead.',
    }).exactOptional(),
    operationMetadata: DeidentifyOperationMetadataSchema.meta({
      description: 'Details about the work the de-identify operation performed.',
    }).exactOptional(),
    text: TextConfigSchema.meta({
      description:
        'Configures de-identification of text wherever it is found in the source_dataset.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Configures de-id options specific to different types of content. Each submessage customizes the handling of an https://tools.ietf.org/html/rfc6838 media type or subtype. Configs are applied in a nested manner at runtime.',
  })

export type DeidentifyConfig = z.infer<typeof DeidentifyConfigSchema>

export const DeidentifiedStoreDestinationSchema = z
  .object({
    config: DeidentifyConfigSchema.meta({
      description:
        'The configuration to use when de-identifying resources that are added to this store.',
    }).exactOptional(),
    store: z
      .string()
      .meta({
        description:
          'The full resource name of a Cloud Healthcare FHIR store, for example, `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/fhirStores/{fhir_store_id}`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Contains configuration for streaming de-identified FHIR export.' })

export type DeidentifiedStoreDestination = z.infer<typeof DeidentifiedStoreDestinationSchema>

export const DeidentifyDatasetRequestSchema = z
  .object({
    config: DeidentifyConfigSchema.meta({
      description:
        'Deidentify configuration. Only one of `config` and `gcs_config_uri` can be specified.',
    }).exactOptional(),
    destinationDataset: z
      .string()
      .meta({
        description:
          'The name of the dataset resource to create and write the redacted data to. * The destination dataset must not exist. * The destination dataset must be in the same location as the source dataset. De-identifying data across multiple locations is not supported.',
      })
      .exactOptional(),
    gcsConfigUri: z
      .string()
      .meta({
        description:
          "Cloud Storage location to read the JSON cloud.healthcare.deidentify.DeidentifyConfig from, overriding the default config. Must be of the form `gs://{bucket_id}/path/to/object`. The Cloud Storage location must grant the Cloud IAM role `roles/storage.objectViewer` to the project's Cloud Healthcare Service Agent service account. Only one of `config` and `gcs_config_uri` can be specified.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Redacts identifying information from the specified dataset.' })

export type DeidentifyDatasetRequest = z.infer<typeof DeidentifyDatasetRequestSchema>

export const DicomFilterConfigSchema = z
  .object({
    resourcePathsGcsUri: z
      .string()
      .meta({
        description:
          'The Cloud Storage location of the filter configuration file. The `gcs_uri` must be in the format `gs://bucket/path/to/object`. The filter configuration file must contain a list of resource paths separated by newline characters (\\n or \\r\\n). Each resource path must be in the format "/studies/{studyUID}[/series/{seriesUID}[/instances/{instanceUID}]]" The Cloud Healthcare API service account must have the `roles/storage.objectViewer` Cloud IAM role for this Cloud Storage location.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Specifies the filter configuration for DICOM resources.' })

export type DicomFilterConfig = z.infer<typeof DicomFilterConfigSchema>

export const DeidentifyDicomStoreRequestSchema = z
  .object({
    config: DeidentifyConfigSchema.meta({
      description:
        'Deidentify configuration. Only one of `config` and `gcs_config_uri` can be specified.',
    }).exactOptional(),
    destinationStore: z
      .string()
      .meta({
        description:
          'The name of the DICOM store to create and write the redacted data to. For example, `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/dicomStores/{dicom_store_id}`. * The destination dataset must exist. * The source dataset and destination dataset must both reside in the same location. De-identifying data across multiple locations is not supported. * The destination DICOM store must not exist. * The caller must have the necessary permissions to create the destination DICOM store.',
      })
      .exactOptional(),
    filterConfig: DicomFilterConfigSchema.meta({
      description: 'Filter configuration.',
    }).exactOptional(),
    gcsConfigUri: z
      .string()
      .meta({
        description:
          "Cloud Storage location to read the JSON cloud.healthcare.deidentify.DeidentifyConfig from, overriding the default config. Must be of the form `gs://{bucket_id}/path/to/object`. The Cloud Storage location must grant the Cloud IAM role `roles/storage.objectViewer` to the project's Cloud Healthcare Service Agent service account. Only one of `config` and `gcs_config_uri` can be specified.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Creates a new DICOM store with sensitive information de-identified.' })

export type DeidentifyDicomStoreRequest = z.infer<typeof DeidentifyDicomStoreRequestSchema>

export const ResourcesSchema = z
  .object({
    resources: z
      .array(z.string())
      .meta({ description: 'List of resources IDs. For example, "Patient/1234".' })
      .exactOptional(),
  })
  .meta({ description: 'A list of FHIR resources.' })

export type Resources = z.infer<typeof ResourcesSchema>

export const FhirFilterSchema = z
  .object({
    resources: ResourcesSchema.meta({
      description:
        'List of resources to include in the output. If this list is empty or not specified, all resources are included in the output.',
    }).exactOptional(),
  })
  .meta({ description: 'Filter configuration.' })

export type FhirFilter = z.infer<typeof FhirFilterSchema>

export const DeidentifyFhirStoreRequestSchema = z
  .object({
    config: DeidentifyConfigSchema.meta({
      description:
        'Deidentify configuration. Only one of `config` and `gcs_config_uri` can be specified.',
    }).exactOptional(),
    destinationStore: z
      .string()
      .meta({
        description:
          'The name of the FHIR store to create and write the redacted data to. For example, `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/fhirStores/{fhir_store_id}`. * The destination dataset must exist. * The source dataset and destination dataset must both reside in the same location. De-identifying data across multiple locations is not supported. * The destination FHIR store must exist. * The caller must have the healthcare.fhirResources.update permission to write to the destination FHIR store.',
      })
      .exactOptional(),
    gcsConfigUri: z
      .string()
      .meta({
        description:
          "Cloud Storage location to read the JSON cloud.healthcare.deidentify.DeidentifyConfig from, overriding the default config. Must be of the form `gs://{bucket_id}/path/to/object`. The Cloud Storage location must grant the Cloud IAM role `roles/storage.objectViewer` to the project's Cloud Healthcare Service Agent service account. Only one of `config` and `gcs_config_uri` can be specified.",
      })
      .exactOptional(),
    resourceFilter: FhirFilterSchema.meta({
      description:
        'A filter specifying the resources to include in the output. If not specified, all resources are included in the output.',
    }).exactOptional(),
    skipModifiedResources: z
      .boolean()
      .meta({
        description:
          'If true, skips resources that are created or modified after the de-identify operation is created.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Creates a new FHIR store with sensitive information de-identified.' })

export type DeidentifyFhirStoreRequest = z.infer<typeof DeidentifyFhirStoreRequestSchema>

export const DeidentifySummarySchema = z
  .object({})
  .meta({ description: 'Contains a detailed summary of the Deidentify operation.' })

export type DeidentifySummary = z.infer<typeof DeidentifySummarySchema>

export const NotificationConfigSchema = z
  .object({
    pubsubTopic: z
      .string()
      .meta({
        description:
          "The [Pub/Sub](https://cloud.google.com/pubsub/docs/) topic that notifications of changes are published on. Supplied by the client. PubsubMessage.Data contains the resource name. PubsubMessage.MessageId is the ID of this message. It is guaranteed to be unique within the topic. PubsubMessage.PublishTime is the time at which the message was published. Notifications are only sent if the topic is non-empty. [Topic names](https://cloud.google.com/pubsub/docs/overview#names) must be scoped to a project. Cloud Healthcare API service account must have publisher permissions on the given Pub/Sub topic. Not having adequate permissions causes the calls that send notifications to fail. If a notification can't be published to Pub/Sub, errors are logged to Cloud Logging (see [Viewing error logs in Cloud Logging](https://cloud.google.com/healthcare/docs/how-tos/logging)). If the number of errors exceeds a certain rate, some aren't submitted. Note that not all operations trigger notifications, see [Configuring Pub/Sub notifications](https://cloud.google.com/healthcare/docs/how-tos/pubsub) for specific details.",
      })
      .exactOptional(),
    sendForBulkImport: z
      .boolean()
      .meta({
        description:
          'Indicates whether or not to send Pub/Sub notifications on bulk import. Only supported for DICOM imports.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Specifies where to send notifications upon changes to a data store.' })

export type NotificationConfig = z.infer<typeof NotificationConfigSchema>

export const GoogleCloudHealthcareV1beta1DicomBigQueryDestinationSchema = z
  .object({
    force: z
      .boolean()
      .meta({
        description:
          'Use `write_disposition` instead. If `write_disposition` is specified, this parameter is ignored. force=false is equivalent to write_disposition=WRITE_EMPTY and force=true is equivalent to write_disposition=WRITE_TRUNCATE.',
      })
      .exactOptional(),
    tableUri: z
      .string()
      .meta({
        description:
          'BigQuery URI to a table, up to 2000 characters long, in the format `bq://projectId.bqDatasetId.tableId`',
      })
      .exactOptional(),
    writeDisposition: z
      .enum(['WRITE_DISPOSITION_UNSPECIFIED', 'WRITE_EMPTY', 'WRITE_TRUNCATE', 'WRITE_APPEND'])
      .meta({
        description:
          'Determines whether the existing table in the destination is to be overwritten or appended to. If a write_disposition is specified, the `force` parameter is ignored.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The BigQuery table where the server writes output.' })

export type GoogleCloudHealthcareV1beta1DicomBigQueryDestination = z.infer<
  typeof GoogleCloudHealthcareV1beta1DicomBigQueryDestinationSchema
>

export const GoogleCloudHealthcareV1beta1DicomStreamConfigSchema = z
  .object({
    bigqueryDestination: GoogleCloudHealthcareV1beta1DicomBigQueryDestinationSchema.meta({
      description:
        "Results are appended to this table. The server creates a new table in the given BigQuery dataset if the specified table does not exist. To enable the Cloud Healthcare API to write to your BigQuery table, you must give the Cloud Healthcare API service account the bigquery.dataEditor role. The service account is: `service-{PROJECT_NUMBER}@gcp-sa-healthcare.iam.gserviceaccount.com`. The PROJECT_NUMBER identifies the project that the DICOM store resides in. To get the project number, go to the Cloud Console Dashboard. It is recommended to not have a custom schema in the destination table which could conflict with the schema created by the Cloud Healthcare API. Instance deletions are not applied to the destination table. The destination's table schema will be automatically updated in case a new instance's data is incompatible with the current schema. The schema should not be updated manually as this can cause incompatibilies that cannot be resolved automatically. One resolution in this case is to delete the incompatible table and let the server recreate one, though the newly created table only contains data after the table recreation. BigQuery imposes a 1 MB limit on streaming insert row size, therefore any instance that generates more than 1 MB of BigQuery data will not be streamed. If an instance cannot be streamed to BigQuery, errors will be logged to Cloud Logging (see [Viewing error logs in Cloud Logging](https://cloud.google.com/healthcare/docs/how-tos/logging)).",
    }).exactOptional(),
  })
  .meta({ description: 'StreamConfig specifies configuration for a streaming DICOM export.' })

export type GoogleCloudHealthcareV1beta1DicomStreamConfig = z.infer<
  typeof GoogleCloudHealthcareV1beta1DicomStreamConfigSchema
>

export const DicomStoreSchema = z
  .object({
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'User-supplied key-value pairs used to organize DICOM stores. Label keys must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: \\p{Ll}\\p{Lo}{0,62} Label values are optional, must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} No more than 64 labels can be associated with a given store.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Resource name of the DICOM store, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/dicomStores/{dicom_store_id}`.',
      })
      .exactOptional(),
    notificationConfig: NotificationConfigSchema.meta({
      description: 'Notification destination for new DICOM instances. Supplied by the client.',
    }).exactOptional(),
    streamConfigs: z
      .array(GoogleCloudHealthcareV1beta1DicomStreamConfigSchema)
      .meta({
        description:
          'A list of streaming configs used to configure the destination of streaming exports for every DICOM instance insertion in this DICOM store. After a new config is added to `stream_configs`, DICOM instance insertions are streamed to the new destination. When a config is removed from `stream_configs`, the server stops streaming to that destination. Each config must contain a unique destination.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a DICOM store.' })

export type DicomStore = z.infer<typeof DicomStoreSchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const GoogleCloudHealthcareV1beta1AnnotationBigQueryDestinationSchema = z
  .object({
    force: z
      .boolean()
      .meta({
        description:
          'Use `write_disposition` instead. If `write_disposition` is specified, this parameter is ignored. force=false is equivalent to write_disposition=WRITE_EMPTY and force=true is equivalent to write_disposition=WRITE_TRUNCATE.',
      })
      .exactOptional(),
    schemaType: z
      .enum(['SCHEMA_TYPE_UNSPECIFIED', 'SIMPLE'])
      .meta({ description: 'Specifies the schema format to export.' })
      .exactOptional(),
    tableUri: z
      .string()
      .meta({
        description:
          'BigQuery URI to a table, up to 2000 characters long, must be of the form bq://projectId.bqDatasetId.tableId.',
      })
      .exactOptional(),
    writeDisposition: z
      .enum(['WRITE_DISPOSITION_UNSPECIFIED', 'WRITE_EMPTY', 'WRITE_TRUNCATE', 'WRITE_APPEND'])
      .meta({
        description:
          'Determines if existing data in the destination dataset is overwritten, appended to, or not written if the tables contain data. If a write_disposition is specified, the `force` parameter is ignored.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The BigQuery table for export.' })

export type GoogleCloudHealthcareV1beta1AnnotationBigQueryDestination = z.infer<
  typeof GoogleCloudHealthcareV1beta1AnnotationBigQueryDestinationSchema
>

export const FilterListSchema = z
  .object({
    infoTypes: z
      .array(z.string())
      .meta({
        description:
          'These infoTypes are based on after the `eval_info_type_mapping` and `golden_info_type_mapping`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'List of infoTypes to be filtered.' })

export type FilterList = z.infer<typeof FilterListSchema>

export const InfoTypeConfigSchema = z
  .object({
    evaluateList: FilterListSchema.exactOptional(),
    ignoreList: FilterListSchema.exactOptional(),
    strictMatching: z
      .boolean()
      .meta({
        description:
          'If `TRUE`, infoTypes described by `filter` are used for evaluation. Otherwise, infoTypes are not considered for evaluation. For example: * Annotated text: "Toronto is a location" * Finding 1: `{"infoType": "PERSON", "quote": "Toronto", "start": 0, "end": 7}` * Finding 2: `{"infoType": "CITY", "quote": "Toronto", "start": 0, "end": 7}` * Finding 3: `{}` * Ground truth: `{"infoType": "LOCATION", "quote": "Toronto", "start": 0, "end": 7}` When `strict_matching` is `TRUE`: * Finding 1: 1 false positive * Finding 2: 1 false positive * Finding 3: 1 false negative When `strict_matching` is `FALSE`: * Finding 1: 1 true positive * Finding 2: 1 true positive * Finding 3: 1 false negative',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies how to use infoTypes for evaluation. For example, a user might only want to evaluate `PERSON`, `LOCATION`, and `AGE`.',
  })

export type InfoTypeConfig = z.infer<typeof InfoTypeConfigSchema>

export const EvaluateAnnotationStoreRequestSchema = z
  .object({
    bigqueryDestination: GoogleCloudHealthcareV1beta1AnnotationBigQueryDestinationSchema.meta({
      description:
        'The BigQuery table where the server writes the output. BigQueryDestination requires the `roles/bigquery.dataEditor` and `roles/bigquery.jobUser` Cloud IAM roles.',
    }).exactOptional(),
    evalInfoTypeMapping: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. InfoType mapping for `eval_store`. Different resources can map to the same infoType. For example, `PERSON_NAME`, `PERSON`, `NAME`, and `HUMAN` are different. To map all of these into a single infoType (such as `PERSON_NAME`), specify the following mapping: ``` info_type_mapping["PERSON"] = "PERSON_NAME" info_type_mapping["NAME"] = "PERSON_NAME" info_type_mapping["HUMAN"] = "PERSON_NAME" ``` Unmentioned infoTypes, such as `DATE`, are treated as identity mapping. For example: ``` info_type_mapping["DATE"] = "DATE" ``` InfoTypes are case-insensitive.',
      })
      .exactOptional(),
    goldenInfoTypeMapping: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. Similar to `eval_info_type_mapping`, infoType mapping for `golden_store`.',
      })
      .exactOptional(),
    goldenStore: z
      .string()
      .meta({
        description:
          'The Annotation store to use as ground truth, in the format of `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/annotationStores/{annotation_store_id}`.',
      })
      .exactOptional(),
    infoTypeConfig: InfoTypeConfigSchema.exactOptional(),
  })
  .meta({
    description:
      'Request to evaluate an Annotation store against a ground truth [Annotation store].',
  })

export type EvaluateAnnotationStoreRequest = z.infer<typeof EvaluateAnnotationStoreRequestSchema>

export const EvaluateAnnotationStoreResponseSchema = z
  .object({})
  .meta({
    description:
      'Response for successful Annotation store evaluation operations. This structure is included in the response upon operation completion.',
  })

export type EvaluateAnnotationStoreResponse = z.infer<typeof EvaluateAnnotationStoreResponseSchema>

export const EvaluateUserConsentsRequestSchema = z
  .object({
    consentList: ConsentListSchema.meta({
      description:
        'Optional. Specific Consents to evaluate the access request against. These Consents must have the same `user_id` as the User data mappings being evalauted, must exist in the current `consent_store`, and must have a `state` of either `ACTIVE` or `DRAFT`. A maximum of 100 Consents can be provided here. If unspecified, all `ACTIVE` unexpired Consents in the current `consent_store` will be evaluated.',
    }).exactOptional(),
    pageSize: z
      .int32()
      .meta({
        description:
          'Optional. Limit on the number of User data mappings to return in a single response. If not specified, 100 is used. May not be larger than 1000.',
      })
      .exactOptional(),
    pageToken: z
      .string()
      .meta({
        description:
          'Optional. Token to retrieve the next page of results, or empty to get the first page.',
      })
      .exactOptional(),
    requestAttributes: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Required. The values of request attributes associated with this access request.',
      })
      .exactOptional(),
    resourceAttributes: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. The values of resource attributes associated with the resources being requested. If no values are specified, then all resources are queried.',
      })
      .exactOptional(),
    responseView: z
      .enum(['RESPONSE_VIEW_UNSPECIFIED', 'BASIC', 'FULL'])
      .meta({
        description:
          'Optional. The view for EvaluateUserConsentsResponse. If unspecified, defaults to `BASIC` and returns `consented` as `TRUE` or `FALSE`.',
      })
      .exactOptional(),
    userId: z
      .string()
      .meta({ description: 'Required. User ID to evaluate consents for.' })
      .exactOptional(),
  })
  .meta({
    description:
      "Evaluate a user's Consents for all matching User data mappings. Note: User data mappings are indexed asynchronously, causing slight delays between the time mappings are created or updated and when they are included in EvaluateUserConsents results.",
  })

export type EvaluateUserConsentsRequest = z.infer<typeof EvaluateUserConsentsRequestSchema>

export const ResultSchema = z
  .object({
    consentDetails: z
      .record(z.string(), ConsentEvaluationSchema)
      .meta({
        description: 'The resource names of all evaluated Consents mapped to their evaluation.',
      })
      .exactOptional(),
    consented: z
      .boolean()
      .meta({ description: 'Whether the resource is consented for the given use.' })
      .exactOptional(),
    dataId: z
      .string()
      .meta({ description: 'The unique identifier of the evaluated resource.' })
      .exactOptional(),
  })
  .meta({ description: 'The consent evaluation result for a single `data_id`.' })

export type Result = z.infer<typeof ResultSchema>

export const EvaluateUserConsentsResponseSchema = z.object({
  nextPageToken: z
    .string()
    .meta({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list. This token is valid for 72 hours after it is created.',
    })
    .exactOptional(),
  results: z
    .array(ResultSchema)
    .meta({ description: 'The consent evaluation result for each `data_id`.' })
    .exactOptional(),
})

export type EvaluateUserConsentsResponse = z.infer<typeof EvaluateUserConsentsResponseSchema>

export const GoogleCloudHealthcareV1beta1AnnotationGcsDestinationSchema = z
  .object({
    uriPrefix: z
      .string()
      .meta({
        description:
          'The Cloud Storage destination to export to. URI for a Cloud Storage directory where the server writes result files, in the format `gs://{bucket-id}/{path/to/destination/dir}`. If there is no trailing slash, the service appends one when composing the object path. The user is responsible for creating the Cloud Storage bucket referenced in `uri_prefix`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The Cloud Storage location for export.' })

export type GoogleCloudHealthcareV1beta1AnnotationGcsDestination = z.infer<
  typeof GoogleCloudHealthcareV1beta1AnnotationGcsDestinationSchema
>

export const ExportAnnotationsRequestSchema = z
  .object({
    bigqueryDestination: GoogleCloudHealthcareV1beta1AnnotationBigQueryDestinationSchema.meta({
      description:
        'The BigQuery output destination, which requires two IAM roles: `roles/bigquery.dataEditor` and `roles/bigquery.jobUser`.',
    }).exactOptional(),
    gcsDestination: GoogleCloudHealthcareV1beta1AnnotationGcsDestinationSchema.meta({
      description:
        'The Cloud Storage destination, which requires the `roles/storage.objectAdmin` Cloud IAM role.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Request to export Annotations. The export operation is not atomic. If a failure occurs, any annotations already exported are not removed.',
  })

export type ExportAnnotationsRequest = z.infer<typeof ExportAnnotationsRequestSchema>

export const ExportAnnotationsResponseSchema = z
  .object({})
  .meta({
    description:
      'Response for successful annotation export operations. This structure is included in response upon operation completion.',
  })

export type ExportAnnotationsResponse = z.infer<typeof ExportAnnotationsResponseSchema>

export const GoogleCloudHealthcareV1beta1DicomGcsDestinationSchema = z
  .object({
    mimeType: z
      .string()
      .meta({
        description:
          'MIME types supported by DICOM spec. Each file is written in the following format: `.../{study_id}/{series_id}/{instance_id}[/{frame_number}].{extension}` The frame_number component exists only for multi-frame instances. Supported MIME types are consistent with supported formats in DICOMweb: https://cloud.google.com/healthcare/docs/dicom#retrieve_transaction. Specifically, the following are supported: - application/dicom; transfer-syntax=1.2.840.10008.1.2.1 (uncompressed DICOM) - application/dicom; transfer-syntax=1.2.840.10008.1.2.4.50 (DICOM with embedded JPEG Baseline) - application/dicom; transfer-syntax=1.2.840.10008.1.2.4.90 (DICOM with embedded JPEG 2000 Lossless Only) - application/dicom; transfer-syntax=1.2.840.10008.1.2.4.91 (DICOM with embedded JPEG 2000)h - application/dicom; transfer-syntax=* (DICOM with no transcoding) - application/octet-stream; transfer-syntax=1.2.840.10008.1.2.1 (raw uncompressed PixelData) - application/octet-stream; transfer-syntax=* (raw PixelData in whatever format it was uploaded in) - image/jpeg; transfer-syntax=1.2.840.10008.1.2.4.50 (Consumer JPEG) - image/png The following extensions are used for output files: - application/dicom -> .dcm - image/jpeg -> .jpg - image/png -> .png - application/octet-stream -> no extension If unspecified, the instances are exported in the original DICOM format they were uploaded in.',
      })
      .exactOptional(),
    uriPrefix: z
      .string()
      .meta({
        description:
          'The Cloud Storage destination to export to. URI for a Cloud Storage directory where the server writes the result files, in the format `gs://{bucket-id}/{path/to/destination/dir}`). If there is no trailing slash, the service appends one when composing the object path. The user is responsible for creating the Cloud Storage bucket referenced in `uri_prefix`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The Cloud Storage location where the server writes the output and the export configuration.',
  })

export type GoogleCloudHealthcareV1beta1DicomGcsDestination = z.infer<
  typeof GoogleCloudHealthcareV1beta1DicomGcsDestinationSchema
>

export const ExportDicomDataRequestSchema = z
  .object({
    bigqueryDestination: GoogleCloudHealthcareV1beta1DicomBigQueryDestinationSchema.meta({
      description:
        "The BigQuery output destination. You can only export to a BigQuery dataset that's in the same project as the DICOM store you're exporting from. The Cloud Healthcare Service Agent requires two IAM roles on the BigQuery location: `roles/bigquery.dataEditor` and `roles/bigquery.jobUser`.",
    }).exactOptional(),
    filterConfig: DicomFilterConfigSchema.meta({
      description: 'Specifies the filter configuration.',
    }).exactOptional(),
    gcsDestination: GoogleCloudHealthcareV1beta1DicomGcsDestinationSchema.meta({
      description:
        'The Cloud Storage output destination. The Cloud Healthcare Service Agent requires the `roles/storage.objectAdmin` Cloud IAM roles on the Cloud Storage location.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Exports data from the specified DICOM store. If a given resource, such as a DICOM object with the same SOPInstance UID, already exists in the output, it is overwritten with the version in the source dataset. Exported DICOM data persists when the DICOM store from which it was exported is deleted.',
  })

export type ExportDicomDataRequest = z.infer<typeof ExportDicomDataRequestSchema>

export const ExportDicomDataResponseSchema = z
  .object({})
  .meta({
    description: 'Returns additional information in regards to a completed DICOM store export.',
  })

export type ExportDicomDataResponse = z.infer<typeof ExportDicomDataResponseSchema>

export const GcsDestinationSchema = z
  .object({
    contentStructure: z
      .enum(['CONTENT_STRUCTURE_UNSPECIFIED', 'MESSAGE_JSON'])
      .meta({ description: 'The format of the exported HL7v2 message files.' })
      .exactOptional(),
    messageView: z
      .enum([
        'MESSAGE_VIEW_UNSPECIFIED',
        'RAW_ONLY',
        'PARSED_ONLY',
        'FULL',
        'SCHEMATIZED_ONLY',
        'BASIC',
      ])
      .meta({
        description:
          'Specifies the parts of the Message resource to include in the export. If not specified, FULL is used.',
      })
      .exactOptional(),
    uriPrefix: z
      .string()
      .meta({
        description:
          'URI of an existing Cloud Storage directory where the server writes result files, in the format `gs://{bucket-id}/{path/to/destination/dir}`. If there is no trailing slash, the service appends one when composing the object path.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The Cloud Storage output destination. The Cloud Healthcare Service Agent requires the `roles/storage.objectAdmin` Cloud IAM roles on the Cloud Storage location.',
  })

export type GcsDestination = z.infer<typeof GcsDestinationSchema>

export const ExportMessagesRequestSchema = z
  .object({
    endTime: z
      .string()
      .meta({
        description:
          'The end of the range in `send_time` (MSH.7, https://www.hl7.org/documentcenter/public_temp_2E58C1F9-1C23-BA17-0C6126475344DA9D/wg/conf/HL7MSH.htm) to process. If not specified, the time when the export is scheduled is used. This value has to come after the `start_time` defined below. Only messages whose `send_time` lies in the range `start_time` (inclusive) to `end_time` (exclusive) are exported.',
      })
      .exactOptional(),
    gcsDestination: GcsDestinationSchema.meta({
      description: 'Exports to a Cloud Storage destination.',
    }).exactOptional(),
    startTime: z
      .string()
      .meta({
        description:
          'The start of the range in `send_time` (MSH.7, https://www.hl7.org/documentcenter/public_temp_2E58C1F9-1C23-BA17-0C6126475344DA9D/wg/conf/HL7MSH.htm) to process. If not specified, the UNIX epoch (1970-01-01T00:00:00Z) is used. This value has to come before the `end_time` defined below. Only messages whose `send_time` lies in the range `start_time` (inclusive) to `end_time` (exclusive) are exported.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request to schedule an export.' })

export type ExportMessagesRequest = z.infer<typeof ExportMessagesRequestSchema>

export const ExportMessagesResponseSchema = z
  .object({})
  .meta({
    description:
      'Final response for the export operation. This structure is included in the response to describe the detailed outcome.',
  })

export type ExportMessagesResponse = z.infer<typeof ExportMessagesResponseSchema>

export const TimePartitioningSchema = z
  .object({
    expirationMs: z
      .string()
      .meta({
        description: 'Number of milliseconds for which to keep the storage for a partition.',
      })
      .exactOptional(),
    type: z
      .enum(['PARTITION_TYPE_UNSPECIFIED', 'HOUR', 'DAY', 'MONTH', 'YEAR'])
      .meta({ description: 'Type of partitioning.' })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for FHIR BigQuery time-partitioned tables.' })

export type TimePartitioning = z.infer<typeof TimePartitioningSchema>

export const SchemaConfigSchema = z
  .object({
    lastUpdatedPartitionConfig: TimePartitioningSchema.meta({
      description:
        "The configuration for exported BigQuery tables to be partitioned by FHIR resource's last updated time column.",
    }).exactOptional(),
    recursiveStructureDepth: z
      .string()
      .meta({
        description:
          'The depth for all recursive structures in the output analytics schema. For example, `concept` in the CodeSystem resource is a recursive structure; when the depth is 2, the CodeSystem table will have a column called `concept.concept` but not `concept.concept.concept`. If not specified or set to 0, the server will use the default value 2. The maximum depth allowed is 5.',
      })
      .exactOptional(),
    schemaType: z
      .enum(['SCHEMA_TYPE_UNSPECIFIED', 'LOSSLESS', 'ANALYTICS', 'ANALYTICS_V2'])
      .meta({ description: 'Specifies the output schema type. Schema type is required.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Configuration for the FHIR BigQuery schema. Determines how the server generates the schema.',
  })

export type SchemaConfig = z.infer<typeof SchemaConfigSchema>

export const GoogleCloudHealthcareV1beta1FhirBigQueryDestinationSchema = z
  .object({
    datasetUri: z
      .string()
      .meta({
        description:
          'BigQuery URI to an existing dataset, up to 2000 characters long, in the format `bq://projectId.bqDatasetId`.',
      })
      .exactOptional(),
    force: z
      .boolean()
      .meta({
        description:
          'Use `write_disposition` instead. If `write_disposition` is specified, this parameter is ignored. force=false is equivalent to write_disposition=WRITE_EMPTY and force=true is equivalent to write_disposition=WRITE_TRUNCATE.',
      })
      .exactOptional(),
    schemaConfig: SchemaConfigSchema.meta({
      description: 'The configuration for the exported BigQuery schema.',
    }).exactOptional(),
    writeDisposition: z
      .enum(['WRITE_DISPOSITION_UNSPECIFIED', 'WRITE_EMPTY', 'WRITE_TRUNCATE', 'WRITE_APPEND'])
      .meta({
        description:
          'Determines if existing data in the destination dataset is overwritten, appended to, or not written if the tables contain data. If a write_disposition is specified, the `force` parameter is ignored.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The configuration for exporting to BigQuery.' })

export type GoogleCloudHealthcareV1beta1FhirBigQueryDestination = z.infer<
  typeof GoogleCloudHealthcareV1beta1FhirBigQueryDestinationSchema
>

export const GoogleCloudHealthcareV1beta1FhirGcsDestinationSchema = z
  .object({
    uriPrefix: z
      .string()
      .meta({
        description:
          'URI for a Cloud Storage directory where result files should be written (in the format `gs://{bucket-id}/{path/to/destination/dir}`). If there is no trailing slash, the service appends one when composing the object path. The Cloud Storage bucket referenced in `uri_prefix` must exist or an error occurs.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The configuration for exporting to Cloud Storage.' })

export type GoogleCloudHealthcareV1beta1FhirGcsDestination = z.infer<
  typeof GoogleCloudHealthcareV1beta1FhirGcsDestinationSchema
>

export const ExportResourcesRequestSchema = z
  .object({
    _since: z
      .string()
      .meta({
        description:
          'If provided, only resources updated after this time are exported. The time uses the format YYYY-MM-DDThh:mm:ss.sss+zz:zz. For example, `2015-02-07T13:28:17.239+02:00` or `2017-01-01T00:00:00Z`. The time must be specified to the second and include a time zone.',
      })
      .exactOptional(),
    _type: z
      .string()
      .meta({
        description:
          'String of comma-delimited FHIR resource types. If provided, only resources of the specified resource type(s) are exported.',
      })
      .exactOptional(),
    bigqueryDestination: GoogleCloudHealthcareV1beta1FhirBigQueryDestinationSchema.meta({
      description:
        'The BigQuery output destination. The Cloud Healthcare Service Agent requires two IAM roles on the BigQuery location: `roles/bigquery.dataEditor` and `roles/bigquery.jobUser`. The output is one BigQuery table per resource type. Unlike when setting `BigQueryDestination` for `StreamConfig`, `ExportResources` does not create BigQuery views.',
    }).exactOptional(),
    gcsDestination: GoogleCloudHealthcareV1beta1FhirGcsDestinationSchema.meta({
      description:
        'The Cloud Storage output destination. The Cloud Healthcare Service Agent requires the `roles/storage.objectAdmin` Cloud IAM roles on the Cloud Storage location. The exported outputs are organized by FHIR resource types. The server creates one object per resource type. Each object contains newline delimited JSON, and each line is a FHIR resource.',
    }).exactOptional(),
  })
  .meta({ description: 'Request to export resources.' })

export type ExportResourcesRequest = z.infer<typeof ExportResourcesRequestSchema>

export const FhirNotificationConfigSchema = z
  .object({
    pubsubTopic: z
      .string()
      .meta({
        description:
          "The [Pub/Sub](https://cloud.google.com/pubsub/docs/) topic that notifications of changes are published on. Supplied by the client. The notification is a `PubsubMessage` with the following fields: * `PubsubMessage.Data` contains the resource name. * `PubsubMessage.MessageId` is the ID of this notification. It is guaranteed to be unique within the topic. * `PubsubMessage.PublishTime` is the time when the message was published. Note that notifications are only sent if the topic is non-empty. [Topic names](https://cloud.google.com/pubsub/docs/overview#names) must be scoped to a project. The Cloud Healthcare API service account, service-@gcp-sa-healthcare.iam.gserviceaccount.com, must have publisher permissions on the given Pub/Sub topic. Not having adequate permissions causes the calls that send notifications to fail (https://cloud.google.com/healthcare-api/docs/permissions-healthcare-api-gcp-products#dicom_fhir_and_hl7v2_store_cloud_pubsub_permissions). If a notification can't be published to Pub/Sub, errors are logged to Cloud Logging. For more information, see [Viewing error logs in Cloud Logging](https://cloud.google.com/healthcare-api/docs/how-tos/logging).",
      })
      .exactOptional(),
    sendFullResource: z
      .boolean()
      .meta({
        description:
          'Whether to send full FHIR resource to this Pub/Sub topic for Create and Update operation. Note that setting this to true does not guarantee that all resources will be sent in the format of full FHIR resource. When a resource change is too large or during heavy traffic, only the resource name will be sent. Clients should always check the "payloadType" label from a Pub/Sub message to determine whether it needs to fetch the full resource as a separate operation.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Contains the configuration for FHIR notifications.' })

export type FhirNotificationConfig = z.infer<typeof FhirNotificationConfigSchema>

export const SearchParameterSchema = z
  .object({
    canonicalUrl: z
      .string()
      .meta({ description: 'The canonical url of the search parameter resource.' })
      .exactOptional(),
    parameter: z
      .string()
      .meta({
        description:
          'The versioned name of the search parameter resource. The format is projects/{project-id}/locations/{location}/datasets/{dataset-id}/fhirStores/{fhirStore-id}/fhir/SearchParameter/{resource-id}/_history/{version-id} For fhir stores with disable_resource_versioning=true, the format is projects/{project-id}/locations/{location}/datasets/{dataset-id}/fhirStores/{fhirStore-id}/fhir/SearchParameter/{resource-id}/',
      })
      .exactOptional(),
  })
  .meta({ description: 'Contains the versioned name and the URL for one SearchParameter.' })

export type SearchParameter = z.infer<typeof SearchParameterSchema>

export const SearchConfigSchema = z
  .object({
    searchParameters: z
      .array(SearchParameterSchema)
      .meta({
        description:
          'A list of search parameters in this FHIR store that are used to configure this FHIR store.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Contains the configuration for FHIR search.' })

export type SearchConfig = z.infer<typeof SearchConfigSchema>

export const StreamConfigSchema = z
  .object({
    bigqueryDestination: GoogleCloudHealthcareV1beta1FhirBigQueryDestinationSchema.meta({
      description:
        'The destination BigQuery structure that contains both the dataset location and corresponding schema config. The output is organized in one table per resource type. The server reuses the existing tables (if any) that are named after the resource types, e.g. "Patient", "Observation". When there is no existing table for a given resource type, the server attempts to create one. When a table schema doesn\'t align with the schema config, either because of existing incompatible schema or out of band incompatible modification, the server does not stream in new data. One resolution in this case is to delete the incompatible table and let the server recreate one, though the newly created table only contains data after the table recreation. BigQuery imposes a 1 MB limit on streaming insert row size, therefore any resource mutation that generates more than 1 MB of BigQuery data will not be streamed. Results are written to BigQuery tables according to the parameters in BigQueryDestination.WriteDisposition. Different versions of the same resource are distinguishable by the meta.versionId and meta.lastUpdated columns. The operation (CREATE/UPDATE/DELETE) that results in the new version is recorded in the meta.tag. The tables contain all historical resource versions since streaming was enabled. For query convenience, the server also creates one view per table of the same name containing only the current resource version. The streamed data in the BigQuery dataset is not guaranteed to be completely unique. The combination of the id and meta.versionId columns should ideally identify a single unique row. But in rare cases, duplicates may exist. At query time, users may use the SQL select statement to keep only one of the duplicate rows given an id and meta.versionId pair. Alternatively, the server created view mentioned above also filters out duplicates. If a resource mutation cannot be streamed to BigQuery, errors will be logged to Cloud Logging (see [Viewing error logs in Cloud Logging](https://cloud.google.com/healthcare/docs/how-tos/logging)).',
    }).exactOptional(),
    deidentifiedStoreDestination: DeidentifiedStoreDestinationSchema.meta({
      description:
        "The destination FHIR store for de-identified resources. After this field is added, all subsequent creates/updates/patches to the source store will be de-identified using the provided configuration and applied to the destination store. Importing resources to the source store will not trigger the streaming. If the source store already contains resources when this option is enabled, those resources will not be copied to the destination store unless they are subsequently updated. This may result in invalid references in the destination store. Before adding this config, you must grant the healthcare.fhirResources.update permission on the destination store to your project's **Cloud Healthcare Service Agent** [service account](https://cloud.google.com/healthcare/docs/how-tos/permissions-healthcare-api-gcp-products#the_cloud_healthcare_service_agent). The destination store must set enable_update_create to true. The destination store must have disable_referential_integrity set to true. If a resource cannot be de-identified, errors will be logged to Cloud Logging (see [Viewing error logs in Cloud Logging](https://cloud.google.com/healthcare/docs/how-tos/logging)).",
    }).exactOptional(),
    resourceTypes: z
      .array(z.string())
      .meta({
        description:
          'Supply a FHIR resource type (such as "Patient" or "Observation"). See https://www.hl7.org/fhir/valueset-resource-types.html for a list of all FHIR resource types. The server treats an empty list as an intent to stream all the supported resource types in this FHIR store.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Contains configuration for streaming FHIR export.' })

export type StreamConfig = z.infer<typeof StreamConfigSchema>

export const ValidationConfigSchema = z
  .object({
    disableFhirpathValidation: z
      .boolean()
      .meta({
        description:
          'Whether to disable FHIRPath validation for incoming resources. Set this to true to disable checking incoming resources for conformance against FHIRPath requirement defined in the FHIR specification. This property only affects resource types that do not have profiles configured for them, any rules in enabled implementation guides will still be enforced.',
      })
      .exactOptional(),
    disableProfileValidation: z
      .boolean()
      .meta({
        description:
          'Whether to disable profile validation for this FHIR store. Set this to true to disable checking incoming resources for conformance against StructureDefinitions in this FHIR store.',
      })
      .exactOptional(),
    disableReferenceTypeValidation: z
      .boolean()
      .meta({
        description:
          'Whether to disable reference type validation for incoming resources. Set this to true to disable checking incoming resources for conformance against reference type requirement defined in the FHIR specification. This property only affects resource types that do not have profiles configured for them, any rules in enabled implementation guides will still be enforced.',
      })
      .exactOptional(),
    disableRequiredFieldValidation: z
      .boolean()
      .meta({
        description:
          'Whether to disable required fields validation for incoming resources. Set this to true to disable checking incoming resources for conformance against required fields requirement defined in the FHIR specification. This property only affects resource types that do not have profiles configured for them, any rules in enabled implementation guides will still be enforced.',
      })
      .exactOptional(),
    enabledImplementationGuides: z
      .array(z.string())
      .meta({
        description:
          'A list of ImplementationGuide URLs in this FHIR store that are used to configure the profiles to use for validation. For example, to use the US Core profiles for validation, set `enabled_implementation_guides` to `["http://hl7.org/fhir/us/core/ImplementationGuide/ig"]`. If `enabled_implementation_guides` is empty or omitted, then incoming resources are only required to conform to the base FHIR profiles. Otherwise, a resource must conform to at least one profile listed in the `global` property of one of the enabled ImplementationGuides. The Cloud Healthcare API does not currently enforce all of the rules in a StructureDefinition. The following rules are supported: - min/max - minValue/maxValue - maxLength - type - fixed[x] - pattern[x] on simple types - slicing, when using "value" as the discriminator type When a URL cannot be resolved (for example, in a type assertion), the server does not return an error.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Contains the configuration for FHIR profiles and validation.' })

export type ValidationConfig = z.infer<typeof ValidationConfigSchema>

export const FhirStoreSchema = z
  .object({
    complexDataTypeReferenceParsing: z
      .enum(['COMPLEX_DATA_TYPE_REFERENCE_PARSING_UNSPECIFIED', 'DISABLED', 'ENABLED'])
      .meta({
        description:
          'Enable parsing of references within complex FHIR data types such as Extensions. If this value is set to ENABLED, then features like referential integrity and Bundle reference rewriting apply to all references. If this flag has not been specified the behavior of the FHIR store will not change, references in complex data types will not be parsed. New stores will have this value set to ENABLED after a notification period. Warning: turning on this flag causes processing existing resources to fail if they contain references to non-existent resources.',
      })
      .exactOptional(),
    defaultSearchHandlingStrict: z
      .boolean()
      .meta({
        description:
          'If true, overrides the default search behavior for this FHIR store to `handling=strict` which returns an error for unrecognized search parameters. If false, uses the FHIR specification default `handling=lenient` which ignores unrecognized search parameters. The handling can always be changed from the default on an individual API call by setting the HTTP header `Prefer: handling=strict` or `Prefer: handling=lenient`.',
      })
      .exactOptional(),
    disableReferentialIntegrity: z
      .boolean()
      .meta({
        description:
          'Immutable. Whether to disable referential integrity in this FHIR store. This field is immutable after FHIR store creation. The default value is false, meaning that the API enforces referential integrity and fails the requests that result in inconsistent state in the FHIR store. When this field is set to true, the API skips referential integrity checks. Consequently, operations that rely on references, such as GetPatientEverything, do not return all the results if broken references exist.',
      })
      .exactOptional(),
    disableResourceVersioning: z
      .boolean()
      .meta({
        description:
          'Immutable. Whether to disable resource versioning for this FHIR store. This field can not be changed after the creation of FHIR store. If set to false, which is the default behavior, all write operations cause historical versions to be recorded automatically. The historical versions can be fetched through the history APIs, but cannot be updated. If set to true, no historical versions are kept. The server sends errors for attempts to read the historical versions.',
      })
      .exactOptional(),
    enableUpdateCreate: z
      .boolean()
      .meta({
        description:
          'Whether this FHIR store has the [updateCreate capability](https://www.hl7.org/fhir/capabilitystatement-definitions.html#CapabilityStatement.rest.resource.updateCreate). This determines if the client can use an Update operation to create a new resource with a client-specified ID. If false, all IDs are server-assigned through the Create operation and attempts to update a non-existent resource return errors. It is strongly advised not to include or encode any sensitive data such as patient identifiers in client-specified resource IDs. Those IDs are part of the FHIR resource path recorded in Cloud audit logs and Pub/Sub notifications. Those IDs can also be contained in reference fields within other resources.',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'User-supplied key-value pairs used to organize FHIR stores. Label keys must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: \\p{Ll}\\p{Lo}{0,62} Label values are optional, must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} No more than 64 labels can be associated with a given store.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. Resource name of the FHIR store, of the form `projects/{project_id}/datasets/{dataset_id}/fhirStores/{fhir_store_id}`.',
      })
      .exactOptional(),
    notificationConfig: NotificationConfigSchema.meta({
      description:
        'If non-empty, publish all resource modifications of this FHIR store to this destination. The Pub/Sub message attributes contain a map with a string describing the action that has triggered the notification. For example, "action":"CreateResource". Deprecated. Use `notification_configs` instead.',
    }).exactOptional(),
    notificationConfigs: z
      .array(FhirNotificationConfigSchema)
      .meta({
        description:
          'Specifies where and whether to send notifications upon changes to a Fhir store.',
      })
      .exactOptional(),
    searchConfig: SearchConfigSchema.meta({
      description: 'Configuration for how FHIR resources can be searched.',
    }).exactOptional(),
    streamConfigs: z
      .array(StreamConfigSchema)
      .meta({
        description:
          "A list of streaming configs that configure the destinations of streaming export for every resource mutation in this FHIR store. Each store is allowed to have up to 10 streaming configs. After a new config is added, the next resource mutation is streamed to the new location in addition to the existing ones. When a location is removed from the list, the server stops streaming to that location. Before adding a new config, you must add the required [`bigquery.dataEditor`](https://cloud.google.com/bigquery/docs/access-control#bigquery.dataEditor) role to your project's **Cloud Healthcare Service Agent** [service account](https://cloud.google.com/iam/docs/service-accounts). Some lag (typically on the order of dozens of seconds) is expected before the results show up in the streaming destination.",
      })
      .exactOptional(),
    validationConfig: ValidationConfigSchema.meta({
      description:
        'Configuration for how to validate incoming FHIR resources against configured profiles.',
    }).exactOptional(),
    version: z
      .enum(['VERSION_UNSPECIFIED', 'DSTU2', 'STU3', 'R4'])
      .meta({
        description:
          'Immutable. The FHIR specification version that this FHIR store supports natively. This field is immutable after store creation. Requests are rejected if they contain FHIR resources of a different version. Version is required for every FHIR store.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a FHIR store.' })

export type FhirStore = z.infer<typeof FhirStoreSchema>

export const FhirStoreMetricSchema = z
  .object({
    count: z
      .string()
      .meta({
        description: 'The total count of FHIR resources in the store of this resource type.',
      })
      .exactOptional(),
    resourceType: z
      .string()
      .meta({ description: 'The FHIR resource type this metric applies to.' })
      .exactOptional(),
    structuredStorageSizeBytes: z
      .string()
      .meta({
        description:
          'The total amount of structured storage used by FHIR resources of this resource type in the store.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Count of resources and total storage size by type for a given FHIR store.',
  })

export type FhirStoreMetric = z.infer<typeof FhirStoreMetricSchema>

export const FhirStoreMetricsSchema = z
  .object({
    metrics: z
      .array(FhirStoreMetricSchema)
      .meta({ description: 'List of FhirStoreMetric by resource type.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name of the FHIR store to get metrics for, in the format `projects/{project_id}/datasets/{dataset_id}/fhirStores/{fhir_store_id}`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'List of metrics for a given FHIR store.' })

export type FhirStoreMetrics = z.infer<typeof FhirStoreMetricsSchema>

export const FieldSchema = z
  .object({
    maxOccurs: z
      .int32()
      .meta({
        description:
          'The maximum number of times this field can be repeated. 0 or -1 means unbounded.',
      })
      .exactOptional(),
    minOccurs: z
      .int32()
      .meta({ description: 'The minimum number of times this field must be present/repeated.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the field. For example, "PID-1" or just "1".' })
      .exactOptional(),
    table: z
      .string()
      .meta({
        description:
          'The HL7v2 table this field refers to. For example, PID-15 (Patient\'s Primary Language) usually refers to table "0296".',
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'The type of this field. A Type with this name must be defined in an Hl7TypesConfig.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A (sub) field of a type.' })

export type Field = z.infer<typeof FieldSchema>

export const GcsSourceSchema = z
  .object({
    uri: z
      .string()
      .meta({
        description:
          'Points to a Cloud Storage URI containing file(s) to import. The URI must be in the following format: `gs://{bucket_id}/{object_id}`. The URI can include wildcards in `object_id` and thus identify multiple files. Supported wildcards: * `*` to match 0 or more non-separator characters * `**` to match 0 or more characters (including separators). Must be used at the end of a path and with no other wildcards in the path. Can also be used with a file extension (such as .ndjson), which imports all files with the extension in the specified directory and its sub-directories. For example, `gs://my-bucket/my-directory/**.ndjson` imports all files with `.ndjson` extensions in `my-directory/` and its sub-directories. * `?` to match 1 character Files matching the wildcard are expected to contain content only, no metadata.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Specifies the configuration for importing data from Cloud Storage.' })

export type GcsSource = z.infer<typeof GcsSourceSchema>

export const GoogleCloudHealthcareV1beta1AnnotationGcsSourceSchema = z
  .object({
    uri: z
      .string()
      .meta({
        description:
          "Points to a Cloud Storage URI containing file(s) with content only. The URI must be in the following format: `gs://{bucket_id}/{object_id}`. The URI can include wildcards in `object_id` and thus identify multiple files. Supported wildcards: '*' to match 0 or more non-separator characters '**' to match 0 or more characters (including separators). Must be used at the end of a path and with no other wildcards in the path. Can also be used with a file extension (such as .dcm), which imports all files with the extension in the specified directory and its sub-directories. For example, `gs://my-bucket/my-directory/**.json` imports all files with .json extensions in `my-directory/` and its sub-directories. '?' to match 1 character All other URI formats are invalid. Files matching the wildcard are expected to contain content only, no metadata.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Specifies the configuration for importing data from Cloud Storage.' })

export type GoogleCloudHealthcareV1beta1AnnotationGcsSource = z.infer<
  typeof GoogleCloudHealthcareV1beta1AnnotationGcsSourceSchema
>

export const GoogleCloudHealthcareV1beta1ConsentGcsDestinationSchema = z
  .object({
    uriPrefix: z
      .string()
      .meta({
        description:
          'URI for a Cloud Storage directory where the server writes result files, in the format `gs://{bucket-id}/{path/to/destination/dir}`. If there is no trailing slash, the service appends one when composing the object path. The user is responsible for creating the Cloud Storage bucket and directory referenced in `uri_prefix`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The Cloud Storage location for export.' })

export type GoogleCloudHealthcareV1beta1ConsentGcsDestination = z.infer<
  typeof GoogleCloudHealthcareV1beta1ConsentGcsDestinationSchema
>

export const GoogleCloudHealthcareV1beta1DeidentifyDeidentifyDicomStoreSummarySchema = z
  .object({})
  .meta({ description: 'Contains a summary of the DeidentifyDicomStore operation.' })

export type GoogleCloudHealthcareV1beta1DeidentifyDeidentifyDicomStoreSummary = z.infer<
  typeof GoogleCloudHealthcareV1beta1DeidentifyDeidentifyDicomStoreSummarySchema
>

export const GoogleCloudHealthcareV1beta1DeidentifyDeidentifyFhirStoreSummarySchema = z
  .object({})
  .meta({ description: 'Contains a summary of the DeidentifyFhirStore operation.' })

export type GoogleCloudHealthcareV1beta1DeidentifyDeidentifyFhirStoreSummary = z.infer<
  typeof GoogleCloudHealthcareV1beta1DeidentifyDeidentifyFhirStoreSummarySchema
>

export const GoogleCloudHealthcareV1beta1DicomGcsSourceSchema = z
  .object({
    uri: z
      .string()
      .meta({
        description:
          "Points to a Cloud Storage URI containing file(s) with content only. The URI must be in the following format: `gs://{bucket_id}/{object_id}`. The URI can include wildcards in `object_id` and thus identify multiple files. Supported wildcards: * '*' to match 0 or more non-separator characters * '**' to match 0 or more characters (including separators). Must be used at the end of a path and with no other wildcards in the path. Can also be used with a file extension (such as .dcm), which imports all files with the extension in the specified directory and its sub-directories. For example, `gs://my-bucket/my-directory/**.dcm` imports all files with .dcm extensions in `my-directory/` and its sub-directories. * '?' to match 1 character. All other URI formats are invalid. Files matching the wildcard are expected to contain content only, no metadata.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Specifies the configuration for importing data from Cloud Storage.' })

export type GoogleCloudHealthcareV1beta1DicomGcsSource = z.infer<
  typeof GoogleCloudHealthcareV1beta1DicomGcsSourceSchema
>

export const GoogleCloudHealthcareV1beta1FhirExportResourcesResponseSchema = z
  .object({})
  .meta({
    description:
      'Response when all resources export successfully. This structure is included in the response to describe the detailed outcome after the operation finishes successfully.',
  })

export type GoogleCloudHealthcareV1beta1FhirExportResourcesResponse = z.infer<
  typeof GoogleCloudHealthcareV1beta1FhirExportResourcesResponseSchema
>

export const GoogleCloudHealthcareV1beta1FhirGcsSourceSchema = z
  .object({
    uri: z
      .string()
      .meta({
        description:
          'Points to a Cloud Storage URI containing file(s) to import. The URI must be in the following format: `gs://{bucket_id}/{object_id}`. The URI can include wildcards in `object_id` and thus identify multiple files. Supported wildcards: * `*` to match 0 or more non-separator characters * `**` to match 0 or more characters (including separators). Must be used at the end of a path and with no other wildcards in the path. Can also be used with a file extension (such as .ndjson), which imports all files with the extension in the specified directory and its sub-directories. For example, `gs://my-bucket/my-directory/**.ndjson` imports all files with `.ndjson` extensions in `my-directory/` and its sub-directories. * `?` to match 1 character Files matching the wildcard are expected to contain content only, no metadata.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Specifies the configuration for importing data from Cloud Storage.' })

export type GoogleCloudHealthcareV1beta1FhirGcsSource = z.infer<
  typeof GoogleCloudHealthcareV1beta1FhirGcsSourceSchema
>

export const GoogleCloudHealthcareV1beta1FhirImportResourcesResponseSchema = z
  .object({})
  .meta({
    description:
      'Final response of importing resources. This structure is included in the response to describe the detailed outcome after the operation finishes successfully.',
  })

export type GoogleCloudHealthcareV1beta1FhirImportResourcesResponse = z.infer<
  typeof GoogleCloudHealthcareV1beta1FhirImportResourcesResponseSchema
>

export const SchemaSegmentSchema = z
  .object({
    maxOccurs: z
      .int32()
      .meta({
        description:
          'The maximum number of times this segment can be present in this group. 0 or -1 means unbounded.',
      })
      .exactOptional(),
    minOccurs: z
      .int32()
      .meta({
        description: 'The minimum number of times this segment can be present in this group.',
      })
      .exactOptional(),
    type: z.string().meta({ description: 'The Segment type. For example, "PID".' }).exactOptional(),
  })
  .meta({ description: 'An HL7v2 Segment.' })

export type SchemaSegment = z.infer<typeof SchemaSegmentSchema>

type GroupOrSegmentType = {
  group?: z.infer<typeof SchemaGroupSchema>
  segment?: z.infer<typeof SchemaSegmentSchema>
}

export const GroupOrSegmentSchema: z.ZodType<GroupOrSegmentType> = z
  .object({
    group: z.lazy(() => SchemaGroupSchema).exactOptional(),
    segment: SchemaSegmentSchema.exactOptional(),
  })
  .meta({ description: 'Construct representing a logical group or a segment.' })

export type GroupOrSegment = z.infer<typeof GroupOrSegmentSchema>

type SchemaGroupType = {
  choice?: boolean
  maxOccurs?: number
  members?: z.infer<typeof GroupOrSegmentSchema>[]
  minOccurs?: number
  name?: string
}

export const SchemaGroupSchema: z.ZodType<SchemaGroupType> = z
  .object({
    choice: z
      .boolean()
      .meta({
        description:
          'True indicates that this is a choice group, meaning that only one of its segments can exist in a given message.',
      })
      .exactOptional(),
    maxOccurs: z
      .int32()
      .meta({
        description:
          'The maximum number of times this group can be repeated. 0 or -1 means unbounded.',
      })
      .exactOptional(),
    members: z
      .array(z.lazy(() => GroupOrSegmentSchema))
      .meta({ description: 'Nested groups and/or segments.' })
      .exactOptional(),
    minOccurs: z
      .int32()
      .meta({ description: 'The minimum number of times this group must be present/repeated.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of this group. For example, "ORDER_DETAIL".' })
      .exactOptional(),
  })
  .meta({ description: 'An HL7v2 logical group construct.' })

export type SchemaGroup = z.infer<typeof SchemaGroupSchema>

export const VersionSourceSchema = z
  .object({
    mshField: z
      .string()
      .meta({
        description: 'The field to extract from the MSH segment. For example, "3.1" or "18[1].1".',
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'The value to match with the field. For example, "My Application Name" or "2.3".',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Describes a selector for extracting and matching an MSH field to a value.',
  })

export type VersionSource = z.infer<typeof VersionSourceSchema>

export const Hl7SchemaConfigSchema = z
  .object({
    messageSchemaConfigs: z
      .record(z.string(), SchemaGroupSchema)
      .meta({
        description:
          'Map from each HL7v2 message type and trigger event pair, such as ADT_A04, to its schema configuration root group.',
      })
      .exactOptional(),
    version: z
      .array(VersionSourceSchema)
      .meta({
        description:
          'Each VersionSource is tested and only if they all match is the schema used for the message.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Root config message for HL7v2 schema. This contains a schema structure of groups and segments, and filters that determine which messages to apply the schema structure to.',
  })

export type Hl7SchemaConfig = z.infer<typeof Hl7SchemaConfigSchema>

export const TypeSchema = z
  .object({
    fields: z
      .array(FieldSchema)
      .meta({ description: 'The (sub) fields this type has (if not primitive).' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of this type. This would be the segment or datatype name. For example, "PID" or "XPN".',
      })
      .exactOptional(),
    primitive: z
      .enum(['PRIMITIVE_UNSPECIFIED', 'STRING', 'VARIES', 'UNESCAPED_STRING'])
      .meta({
        description:
          'If this is a primitive type then this field is the type of the primitive For example, STRING. Leave unspecified for composite types.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A type definition for some HL7v2 type (incl. Segments and Datatypes).' })

export type Type = z.infer<typeof TypeSchema>

export const Hl7TypesConfigSchema = z
  .object({
    type: z.array(TypeSchema).meta({ description: 'The HL7v2 type definitions.' }).exactOptional(),
    version: z
      .array(VersionSourceSchema)
      .meta({
        description:
          'The version selectors that this config applies to. A message must match ALL version sources to apply.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Root config for HL7v2 datatype definitions for a specific HL7v2 version.' })

export type Hl7TypesConfig = z.infer<typeof Hl7TypesConfigSchema>

export const Hl7V2NotificationConfigSchema = z
  .object({
    filter: z
      .string()
      .meta({
        description:
          'Restricts notifications sent for messages matching a filter. If this is empty, all messages are matched. The following syntax is available: * A string field value can be written as text inside quotation marks, for example `"query text"`. The only valid relational operation for text fields is equality (`=`), where text is searched within the field, rather than having the field be equal to the text. For example, `"Comment = great"` returns messages with `great` in the comment field. * A number field value can be written as an integer, a decimal, or an exponential. The valid relational operators for number fields are the equality operator (`=`), along with the less than/greater than operators (`<`, `<=`, `>`, `>=`). Note that there is no inequality (`!=`) operator. You can prepend the `NOT` operator to an expression to negate it. * A date field value must be written in `yyyy-mm-dd` form. Fields with date and time use the RFC3339 time format. Leading zeros are required for one-digit months and days. The valid relational operators for date fields are the equality operator (`=`) , along with the less than/greater than operators (`<`, `<=`, `>`, `>=`). Note that there is no inequality (`!=`) operator. You can prepend the `NOT` operator to an expression to negate it. * Multiple field query expressions can be combined in one query by adding `AND` or `OR` operators between the expressions. If a boolean operator appears within a quoted string, it is not treated as special, it\'s just another part of the character string to be matched. You can prepend the `NOT` operator to an expression to negate it. Fields/functions available for filtering are: * `message_type`, from the MSH-9.1 field. For example, `NOT message_type = "ADT"`. * `send_date` or `sendDate`, the YYYY-MM-DD date the message was sent in the dataset\'s time_zone, from the MSH-7 segment. For example, `send_date < "2017-01-02"`. * `send_time`, the timestamp when the message was sent, using the RFC3339 time format for comparisons, from the MSH-7 segment. For example, `send_time < "2017-01-02T00:00:00-05:00"`. * `create_time`, the timestamp when the message was created in the HL7v2 store. Use the RFC3339 time format for comparisons. For example, `create_time < "2017-01-02T00:00:00-05:00"`. * `send_facility`, the care center that the message came from, from the MSH-4 segment. For example, `send_facility = "ABC"`. * `PatientId(value, type)`, which matches if the message lists a patient having an ID of the given value and type in the PID-2, PID-3, or PID-4 segments. For example, `PatientId("123456", "MRN")`. * `labels.x`, a string value of the label with key `x` as set using the Message.labels map. For example, `labels."priority"="high"`. The operator `:*` can be used to assert the existence of a label. For example, `labels."priority":*`.',
      })
      .exactOptional(),
    pubsubTopic: z
      .string()
      .meta({
        description:
          "The [Pub/Sub](https://cloud.google.com/pubsub/docs/) topic that notifications of changes are published on. Supplied by the client. The notification is a `PubsubMessage` with the following fields: * `PubsubMessage.Data` contains the resource name. * `PubsubMessage.MessageId` is the ID of this notification. It is guaranteed to be unique within the topic. * `PubsubMessage.PublishTime` is the time when the message was published. Note that notifications are only sent if the topic is non-empty. [Topic names](https://cloud.google.com/pubsub/docs/overview#names) must be scoped to a project. Cloud Healthcare API service account must have publisher permissions on the given Pub/Sub topic. Not having adequate permissions causes the calls that send notifications to fail. If a notification can't be published to Pub/Sub, errors are logged to Cloud Logging. For more information, see [Viewing error logs in Cloud Logging](https://cloud.google.com/healthcare/docs/how-tos/logging).",
      })
      .exactOptional(),
  })
  .meta({
    description: 'Specifies where and whether to send notifications upon changes to a data store.',
  })

export type Hl7V2NotificationConfig = z.infer<typeof Hl7V2NotificationConfigSchema>

export const SchemaPackageSchema = z
  .object({
    ignoreMinOccurs: z
      .boolean()
      .meta({
        description:
          'Flag to ignore all min_occurs restrictions in the schema. This means that incoming messages can omit any group, segment, field, component, or subcomponent.',
      })
      .exactOptional(),
    schemas: z
      .array(Hl7SchemaConfigSchema)
      .meta({
        description:
          'Schema configs that are layered based on their VersionSources that match the incoming message. Schema configs present in higher indices override those in lower indices with the same message type and trigger event if their VersionSources all match an incoming message.',
      })
      .exactOptional(),
    schematizedParsingType: z
      .enum(['SCHEMATIZED_PARSING_TYPE_UNSPECIFIED', 'SOFT_FAIL', 'HARD_FAIL'])
      .meta({ description: 'Determines how messages that fail to parse are handled.' })
      .exactOptional(),
    types: z
      .array(Hl7TypesConfigSchema)
      .meta({
        description:
          'Schema type definitions that are layered based on their VersionSources that match the incoming message. Type definitions present in higher indices override those in lower indices with the same type name if their VersionSources all match an incoming message.',
      })
      .exactOptional(),
    unexpectedSegmentHandling: z
      .enum(['UNEXPECTED_SEGMENT_HANDLING_MODE_UNSPECIFIED', 'FAIL', 'SKIP', 'PARSE'])
      .meta({
        description:
          'Determines how unexpected segments (segments not matched to the schema) are handled.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A schema package contains a set of schemas and type definitions.' })

export type SchemaPackage = z.infer<typeof SchemaPackageSchema>

export const ParserConfigSchema = z
  .object({
    allowNullHeader: z
      .boolean()
      .meta({ description: 'Determines whether messages with no header are allowed.' })
      .exactOptional(),
    schema: SchemaPackageSchema.meta({
      description:
        'Schemas used to parse messages in this store, if schematized parsing is desired.',
    }).exactOptional(),
    segmentTerminator: z
      .string()
      .meta({
        description:
          "Byte(s) to use as the segment terminator. If this is unset, '\\r' is used as segment terminator, matching the HL7 version 2 specification.",
      })
      .exactOptional(),
    version: z
      .enum(['PARSER_VERSION_UNSPECIFIED', 'V1', 'V2', 'V3'])
      .meta({
        description:
          'Immutable. Determines the version of both the default parser to be used when `schema` is not given, as well as the schematized parser used when `schema` is specified. This field is immutable after HL7v2 store creation.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The configuration for the parser. It determines how the server parses the messages.',
  })

export type ParserConfig = z.infer<typeof ParserConfigSchema>

export const Hl7V2StoreSchema = z
  .object({
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'User-supplied key-value pairs used to organize HL7v2 stores. Label keys must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: \\p{Ll}\\p{Lo}{0,62} Label values are optional, must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} No more than 64 labels can be associated with a given store.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Resource name of the HL7v2 store, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/hl7V2Stores/{hl7v2_store_id}`.',
      })
      .exactOptional(),
    notificationConfig: NotificationConfigSchema.meta({
      description:
        'The notification destination all messages (both Ingest & Create) are published on. Only the message name is sent as part of the notification. If this is unset, no notifications are sent. Supplied by the client.',
    }).exactOptional(),
    notificationConfigs: z
      .array(Hl7V2NotificationConfigSchema)
      .meta({
        description:
          'A list of notification configs. Each configuration uses a filter to determine whether to publish a message (both Ingest & Create) on the corresponding notification destination. Only the message name is sent as part of the notification. Supplied by the client.',
      })
      .exactOptional(),
    parserConfig: ParserConfigSchema.meta({
      description:
        'The configuration for the parser. It determines how the server parses the messages.',
    }).exactOptional(),
    rejectDuplicateMessage: z
      .boolean()
      .meta({
        description:
          'Determines whether to reject duplicate messages. A duplicate message is a message with the same raw bytes as a message that has already been ingested/created in this HL7v2 store. The default value is false, meaning that the store accepts the duplicate messages and it also returns the same ACK message in the IngestMessageResponse as has been returned previously. Note that only one resource is created in the store. When this field is set to true, CreateMessage/IngestMessage requests with a duplicate message will be rejected by the store, and IngestMessageErrorDetail returns a NACK message upon rejection.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents an HL7v2 store.' })

export type Hl7V2Store = z.infer<typeof Hl7V2StoreSchema>

export const HttpBodySchema = z
  .object({
    contentType: z
      .string()
      .meta({
        description: 'The HTTP Content-Type header value specifying the content type of the body.',
      })
      .exactOptional(),
    data: z
      .string()
      .meta({ description: 'The HTTP request/response body as raw binary.' })
      .exactOptional(),
    extensions: z
      .array(
        z.record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        ),
      )
      .meta({
        description:
          'Application specific response metadata. Must be set in the first response for streaming APIs.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Message that represents an arbitrary HTTP body. It should only be used for payload formats that can't be represented as JSON, such as raw binary or an HTML page. This message can be used both in streaming and non-streaming API methods in the request as well as the response. It can be used as a top-level request field, which is convenient if one wants to extract parameters from either the URL or HTTP template into the request fields and also want access to the raw HTTP body. Example: message GetResourceRequest { // A unique request id. string request_id = 1; // The raw HTTP body is bound to this field. google.api.HttpBody http_body = 2; } service ResourceService { rpc GetResource(GetResourceRequest) returns (google.api.HttpBody); rpc UpdateResource(google.api.HttpBody) returns (google.protobuf.Empty); } Example with streaming methods: service CaldavService { rpc GetCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); rpc UpdateCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); } Use of this type only changes how the request and response bodies are handled, all other features will continue to work unchanged.",
  })

export type HttpBody = z.infer<typeof HttpBodySchema>

export const ImportAnnotationsRequestSchema = z
  .object({ gcsSource: GoogleCloudHealthcareV1beta1AnnotationGcsSourceSchema.exactOptional() })
  .meta({
    description:
      'Request to import Annotations. The Annotations to be imported must have client-supplied resource names which indicate the annotation resource. The import operation is not atomic. If a failure occurs, any annotations already imported are not removed.',
  })

export type ImportAnnotationsRequest = z.infer<typeof ImportAnnotationsRequestSchema>

export const ImportAnnotationsResponseSchema = z
  .object({})
  .meta({
    description:
      'Final response of importing Annotations in successful case. This structure is included in the response. It is only included when the operation finishes.',
  })

export type ImportAnnotationsResponse = z.infer<typeof ImportAnnotationsResponseSchema>

export const ImportDicomDataRequestSchema = z
  .object({
    gcsSource: GoogleCloudHealthcareV1beta1DicomGcsSourceSchema.meta({
      description:
        'Cloud Storage source data location and import configuration. The Cloud Healthcare Service Agent requires the `roles/storage.objectViewer` Cloud IAM roles on the Cloud Storage location.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Imports data into the specified DICOM store. Returns an error if any of the files to import are not DICOM files. This API accepts duplicate DICOM instances by ignoring the newly-pushed instance. It does not overwrite.',
  })

export type ImportDicomDataRequest = z.infer<typeof ImportDicomDataRequestSchema>

export const ImportDicomDataResponseSchema = z
  .object({})
  .meta({
    description: 'Returns additional information in regards to a completed DICOM store import.',
  })

export type ImportDicomDataResponse = z.infer<typeof ImportDicomDataResponseSchema>

export const ImportMessagesRequestSchema = z
  .object({
    gcsSource: GcsSourceSchema.meta({
      description:
        'Cloud Storage source data location and import configuration. The Cloud Healthcare Service Agent requires the `roles/storage.objectViewer` Cloud IAM roles on the Cloud Storage location.',
    }).exactOptional(),
  })
  .meta({ description: 'Request to import messages.' })

export type ImportMessagesRequest = z.infer<typeof ImportMessagesRequestSchema>

export const ImportMessagesResponseSchema = z
  .object({})
  .meta({
    description:
      'Final response of importing messages. This structure is included in the response to describe the detailed outcome. It is only included when the operation finishes successfully.',
  })

export type ImportMessagesResponse = z.infer<typeof ImportMessagesResponseSchema>

export const ImportResourcesRequestSchema = z
  .object({
    contentStructure: z
      .enum([
        'CONTENT_STRUCTURE_UNSPECIFIED',
        'BUNDLE',
        'RESOURCE',
        'BUNDLE_PRETTY',
        'RESOURCE_PRETTY',
      ])
      .meta({
        description:
          'The content structure in the source location. If not specified, the server treats the input source files as BUNDLE.',
      })
      .exactOptional(),
    gcsSource: GoogleCloudHealthcareV1beta1FhirGcsSourceSchema.meta({
      description:
        'Cloud Storage source data location and import configuration. The Cloud Healthcare Service Agent requires the `roles/storage.objectViewer` Cloud IAM roles on the Cloud Storage location. The Healthcare Service Agent Each Cloud Storage object should be a text file that contains the format specified in ContentStructure.',
    }).exactOptional(),
  })
  .meta({ description: 'Request to import resources.' })

export type ImportResourcesRequest = z.infer<typeof ImportResourcesRequestSchema>

export const IngestMessageRequestSchema = z
  .object({
    message: MessageSchema.meta({ description: 'HL7v2 message to ingest.' }).exactOptional(),
  })
  .meta({ description: 'Ingests a message into the specified HL7v2 store.' })

export type IngestMessageRequest = z.infer<typeof IngestMessageRequestSchema>

export const IngestMessageResponseSchema = z
  .object({
    hl7Ack: z.string().meta({ description: 'HL7v2 ACK message.' }).exactOptional(),
    message: MessageSchema.meta({ description: 'Created message resource.' }).exactOptional(),
  })
  .meta({
    description: 'Acknowledges that a message has been ingested into the specified HL7v2 store.',
  })

export type IngestMessageResponse = z.infer<typeof IngestMessageResponseSchema>

export const ListAnnotationStoresResponseSchema = z
  .object({
    annotationStores: z
      .array(AnnotationStoreSchema)
      .meta({
        description:
          "The returned Annotation stores. Won't be more Annotation stores than the value of page_size in the request.",
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results or empty if there are no more results in the list.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Lists the Annotation stores in the given dataset.' })

export type ListAnnotationStoresResponse = z.infer<typeof ListAnnotationStoresResponseSchema>

export const ListAnnotationsResponseSchema = z
  .object({
    annotations: z
      .array(AnnotationSchema)
      .meta({
        description:
          "The returned Annotations. Won't be more values than the value of page_size in the request. See `AnnotationView` in the request for populated fields.",
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results or empty if there are no more results in the list.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Lists the Annotations in the specified Annotation store.' })

export type ListAnnotationsResponse = z.infer<typeof ListAnnotationsResponseSchema>

export const ListAttributeDefinitionsResponseSchema = z.object({
  attributeDefinitions: z
    .array(AttributeDefinitionSchema)
    .meta({
      description:
        'The returned Attribute definitions. The maximum number of attributes returned is determined by the value of page_size in the ListAttributeDefinitionsRequest.',
    })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    })
    .exactOptional(),
})

export type ListAttributeDefinitionsResponse = z.infer<
  typeof ListAttributeDefinitionsResponseSchema
>

export const ListConsentArtifactsResponseSchema = z.object({
  consentArtifacts: z
    .array(ConsentArtifactSchema)
    .meta({
      description:
        'The returned Consent artifacts. The maximum number of artifacts returned is determined by the value of page_size in the ListConsentArtifactsRequest.',
    })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    })
    .exactOptional(),
})

export type ListConsentArtifactsResponse = z.infer<typeof ListConsentArtifactsResponseSchema>

export const ListConsentRevisionsResponseSchema = z.object({
  consents: z
    .array(ConsentSchema)
    .meta({
      description:
        'The returned Consent revisions. The maximum number of revisions returned is determined by the value of `page_size` in the ListConsentRevisionsRequest.',
    })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    })
    .exactOptional(),
})

export type ListConsentRevisionsResponse = z.infer<typeof ListConsentRevisionsResponseSchema>

export const ListConsentStoresResponseSchema = z.object({
  consentStores: z
    .array(ConsentStoreSchema)
    .meta({
      description:
        'The returned consent stores. The maximum number of stores returned is determined by the value of page_size in the ListConsentStoresRequest.',
    })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    })
    .exactOptional(),
})

export type ListConsentStoresResponse = z.infer<typeof ListConsentStoresResponseSchema>

export const ListConsentsResponseSchema = z.object({
  consents: z
    .array(ConsentSchema)
    .meta({
      description:
        'The returned Consents. The maximum number of Consents returned is determined by the value of page_size in the ListConsentsRequest.',
    })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    })
    .exactOptional(),
})

export type ListConsentsResponse = z.infer<typeof ListConsentsResponseSchema>

export const ListDatasetsResponseSchema = z
  .object({
    datasets: z
      .array(DatasetSchema)
      .meta({ description: 'The first page of datasets.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Lists the available datasets.' })

export type ListDatasetsResponse = z.infer<typeof ListDatasetsResponseSchema>

export const ListDicomStoresResponseSchema = z
  .object({
    dicomStores: z
      .array(DicomStoreSchema)
      .meta({
        description:
          "The returned DICOM stores. Won't be more DICOM stores than the value of page_size in the request.",
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results or empty if there are no more results in the list.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Lists the DICOM stores in the given dataset.' })

export type ListDicomStoresResponse = z.infer<typeof ListDicomStoresResponseSchema>

export const ListFhirStoresResponseSchema = z
  .object({
    fhirStores: z
      .array(FhirStoreSchema)
      .meta({
        description:
          "The returned FHIR stores. Won't be more FHIR stores than the value of page_size in the request.",
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results or empty if there are no more results in the list.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Lists the FHIR stores in the given dataset.' })

export type ListFhirStoresResponse = z.infer<typeof ListFhirStoresResponseSchema>

export const ListHl7V2StoresResponseSchema = z
  .object({
    hl7V2Stores: z
      .array(Hl7V2StoreSchema)
      .meta({
        description:
          "The returned HL7v2 stores. Won't be more HL7v2 stores than the value of page_size in the request.",
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results or empty if there are no more results in the list.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Lists the HL7v2 stores in the given dataset.' })

export type ListHl7V2StoresResponse = z.infer<typeof ListHl7V2StoresResponseSchema>

export const LocationSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
      })
      .exactOptional(),
    locationId: z
      .string()
      .meta({ description: 'The canonical id for this location. For example: `"us-east1"`.' })
      .exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Service-specific metadata. For example the available capacity at the given location.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
      })
      .exactOptional(),
  })
  .meta({ description: 'A resource that represents Google Cloud Platform location.' })

export type Location = z.infer<typeof LocationSchema>

export const ListLocationsResponseSchema = z
  .object({
    locations: z
      .array(LocationSchema)
      .meta({
        description: 'A list of locations that matches the specified filter in the request.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Locations.ListLocations.' })

export type ListLocationsResponse = z.infer<typeof ListLocationsResponseSchema>

export const ListMessagesResponseSchema = z
  .object({
    hl7V2Messages: z
      .array(MessageSchema)
      .meta({
        description:
          "The returned Messages. Won't be more Messages than the value of page_size in the request. See view for populated fields.",
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results or empty if there are no more results in the list.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Lists the messages in the specified HL7v2 store.' })

export type ListMessagesResponse = z.infer<typeof ListMessagesResponseSchema>

export const StatusSchema = z
  .object({
    code: z
      .int32()
      .meta({ description: 'The status code, which should be an enum value of google.rpc.Code.' })
      .exactOptional(),
    details: z
      .array(
        z.record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        ),
      )
      .meta({
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })

export type Status = z.infer<typeof StatusSchema>

export const OperationSchema = z
  .object({
    done: z
      .boolean()
      .meta({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      })
      .exactOptional(),
    error: StatusSchema.meta({
      description: 'The error result of the operation in case of failure or cancellation.',
    }).exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      })
      .exactOptional(),
    response: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  })

export type Operation = z.infer<typeof OperationSchema>

export const ListOperationsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
    operations: z
      .array(OperationSchema)
      .meta({
        description: 'A list of operations that matches the specified filter in the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Operations.ListOperations.' })

export type ListOperationsResponse = z.infer<typeof ListOperationsResponseSchema>

export const UserDataMappingSchema = z
  .object({
    archiveTime: z
      .string()
      .meta({
        description: 'Output only. Indicates the time when this mapping was archived.',
        readOnly: true,
      })
      .exactOptional(),
    archived: z
      .boolean()
      .meta({
        description: 'Output only. Indicates whether this mapping is archived.',
        readOnly: true,
      })
      .exactOptional(),
    dataId: z
      .string()
      .meta({ description: 'Required. A unique identifier for the mapped resource.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Resource name of the User data mapping, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}/userDataMappings/{user_data_mapping_id}`.',
      })
      .exactOptional(),
    resourceAttributes: z
      .array(AttributeSchema)
      .meta({
        description:
          'Attributes of the resource. Only explicitly set attributes are displayed here. Attribute definitions with defaults set implicitly apply to these User data mappings. Attributes listed here must be single valued, that is, exactly one value is specified for the field "values" in each Attribute.',
      })
      .exactOptional(),
    userId: z
      .string()
      .meta({ description: "Required. User's UUID provided by the client." })
      .exactOptional(),
  })
  .meta({ description: 'Maps a resource to the associated user and Attributes.' })

export type UserDataMapping = z.infer<typeof UserDataMappingSchema>

export const ListUserDataMappingsResponseSchema = z.object({
  nextPageToken: z
    .string()
    .meta({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    })
    .exactOptional(),
  userDataMappings: z
    .array(UserDataMappingSchema)
    .meta({
      description:
        'The returned User data mappings. The maximum number of User data mappings returned is determined by the value of page_size in the ListUserDataMappingsRequest.',
    })
    .exactOptional(),
})

export type ListUserDataMappingsResponse = z.infer<typeof ListUserDataMappingsResponseSchema>

export const ProgressCounterSchema = z
  .object({
    failure: z
      .string()
      .meta({ description: 'The number of units that failed in the operation.' })
      .exactOptional(),
    pending: z
      .string()
      .meta({ description: 'The number of units that are pending in the operation.' })
      .exactOptional(),
    success: z
      .string()
      .meta({ description: 'The number of units that succeeded in the operation.' })
      .exactOptional(),
  })
  .meta({ description: "ProgressCounter provides counters to describe an operation's progress." })

export type ProgressCounter = z.infer<typeof ProgressCounterSchema>

export const OperationMetadataSchema = z
  .object({
    apiMethodName: z
      .string()
      .meta({ description: 'The name of the API method that initiated the operation.' })
      .exactOptional(),
    cancelRequested: z
      .boolean()
      .meta({ description: 'Specifies if cancellation was requested for the operation.' })
      .exactOptional(),
    counter: ProgressCounterSchema.exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'The time at which the operation was created by the API.' })
      .exactOptional(),
    endTime: z
      .string()
      .meta({ description: 'The time at which execution was completed.' })
      .exactOptional(),
    logsUrl: z
      .string()
      .meta({
        description:
          'A link to audit and error logs in the log viewer. Error logs are generated only by some operations, listed at [Viewing error logs in Cloud Logging](https://cloud.google.com/healthcare/docs/how-tos/logging).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "OperationMetadata provides information about the operation execution. Returned in the long-running operation's metadata field.",
  })

export type OperationMetadata = z.infer<typeof OperationMetadataSchema>

export const PolicySchema = z
  .object({
    auditConfigs: z
      .array(AuditConfigSchema)
      .meta({ description: 'Specifies cloud audit logging configuration for this policy.' })
      .exactOptional(),
    bindings: z
      .array(BindingSchema)
      .meta({
        description:
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
      })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
      })
      .exactOptional(),
    version: z
      .int32()
      .meta({
        description:
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  })

export type Policy = z.infer<typeof PolicySchema>

export const QueryAccessibleDataRequestSchema = z
  .object({
    gcsDestination: GoogleCloudHealthcareV1beta1ConsentGcsDestinationSchema.meta({
      description:
        'The Cloud Storage destination. The Cloud Healthcare API service account must have the `roles/storage.objectAdmin` Cloud IAM role for this Cloud Storage location. The object name is in the following format: query-accessible-data-result-{operation_id}.txt where each line contains a single data_id.',
    }).exactOptional(),
    requestAttributes: z
      .record(z.string(), z.string())
      .meta({
        description: 'The values of request attributes associated with this access request.',
      })
      .exactOptional(),
    resourceAttributes: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. The values of resource attributes associated with the type of resources being requested. If no values are specified, then all resource types are included in the output.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Queries all data_ids that are consented for a given use in the given consent store and writes them to a specified destination. The returned Operation includes a progress counter for the number of User data mappings processed. Errors are logged to Cloud Logging (see [Viewing error logs in Cloud Logging] (https://cloud.google.com/healthcare/docs/how-tos/logging) and [QueryAccessibleData] for a sample log entry).',
  })

export type QueryAccessibleDataRequest = z.infer<typeof QueryAccessibleDataRequestSchema>

export const QueryAccessibleDataResponseSchema = z
  .object({
    gcsUris: z
      .array(z.string())
      .meta({
        description:
          'List of files, each of which contains a list of data_id(s) that are consented for a specified use in the request.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Response for successful QueryAccessibleData operations. This structure is included in the response upon operation completion.',
  })

export type QueryAccessibleDataResponse = z.infer<typeof QueryAccessibleDataResponseSchema>

export const RejectConsentRequestSchema = z
  .object({
    consentArtifact: z
      .string()
      .meta({
        description:
          "Optional. The resource name of the Consent artifact that contains documentation of the user's rejection of the draft Consent, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}/consentArtifacts/{consent_artifact_id}`. If the draft Consent had a Consent artifact, this Consent artifact overwrites it.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Rejects the latest revision of the specified Consent by committing a new revision with `state` updated to `REJECTED`. If the latest revision of the given Consent is in the `REJECTED` state, no new revision is committed.',
  })

export type RejectConsentRequest = z.infer<typeof RejectConsentRequestSchema>

export const RevokeConsentRequestSchema = z
  .object({
    consentArtifact: z
      .string()
      .meta({
        description:
          "Optional. The resource name of the Consent artifact that contains proof of the user's revocation of the Consent, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}/consentArtifacts/{consent_artifact_id}`.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Revokes the latest revision of the specified Consent by committing a new revision with `state` updated to `REVOKED`. If the latest revision of the given Consent is in the `REVOKED` state, no new revision is committed.',
  })

export type RevokeConsentRequest = z.infer<typeof RevokeConsentRequestSchema>

export const SearchResourcesRequestSchema = z
  .object({
    resourceType: z
      .string()
      .meta({
        description:
          'The FHIR resource type to search, such as Patient or Observation. For a complete list, see the FHIR Resource Index ([DSTU2](https://hl7.org/implement/standards/fhir/DSTU2/resourcelist.html), [STU3](https://hl7.org/implement/standards/fhir/STU3/resourcelist.html), [R4](https://hl7.org/implement/standards/fhir/R4/resourcelist.html)).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request to search the resources in the specified FHIR store.' })

export type SearchResourcesRequest = z.infer<typeof SearchResourcesRequestSchema>

export const SetIamPolicyRequestSchema = z
  .object({
    policy: PolicySchema.meta({
      description:
        'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
    }).exactOptional(),
    updateMask: z
      .string()
      .meta({
        description:
          'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for `SetIamPolicy` method.' })

export type SetIamPolicyRequest = z.infer<typeof SetIamPolicyRequestSchema>

export const TestIamPermissionsRequestSchema = z
  .object({
    permissions: z
      .array(z.string())
      .meta({
        description:
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for `TestIamPermissions` method.' })

export type TestIamPermissionsRequest = z.infer<typeof TestIamPermissionsRequestSchema>

export const TestIamPermissionsResponseSchema = z
  .object({
    permissions: z
      .array(z.string())
      .meta({
        description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for `TestIamPermissions` method.' })

export type TestIamPermissionsResponse = z.infer<typeof TestIamPermissionsResponseSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  param: z.object({ consentStore: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CheckDataAccessRequestSchema,
  response: CheckDataAccessResponseSchema,
})

export const postV1beta1ConsentStoreEvaluateUserConsentsHandler = defineHandler({
  param: z.object({ consentStore: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: EvaluateUserConsentsRequestSchema,
  response: EvaluateUserConsentsResponseSchema,
})

export const postV1beta1ConsentStoreQueryAccessibleDataHandler = defineHandler({
  param: z.object({ consentStore: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: QueryAccessibleDataRequestSchema,
  response: OperationSchema,
})

export const getV1beta1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    view: z
      .enum([
        'MESSAGE_VIEW_UNSPECIFIED',
        'RAW_ONLY',
        'PARSED_ONLY',
        'FULL',
        'SCHEMATIZED_ONLY',
        'BASIC',
      ])
      .exactOptional(),
  }),
  response: OperationSchema,
})

export const putV1beta1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: HttpBodySchema,
  response: HttpBodySchema,
})

export const deleteV1beta1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const patchV1beta1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
  }),
  json: MessageSchema,
  response: MessageSchema,
})

export const getV1beta1NameEverythingHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    _count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    _page_token: z.string().exactOptional(),
    _since: z.string().exactOptional(),
    _type: z.string().exactOptional(),
    end: z.string().exactOptional(),
    start: z.string().exactOptional(),
  }),
  response: HttpBodySchema,
})

export const deleteV1beta1NamePurgeHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const getV1beta1NameTranslateHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    code: z.string().exactOptional(),
    conceptMapVersion: z.string().exactOptional(),
    system: z.string().exactOptional(),
  }),
  response: HttpBodySchema,
})

export const getV1beta1NameHistoryHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    _at: z.string().exactOptional(),
    _count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    _page_token: z.string().exactOptional(),
    _since: z.string().exactOptional(),
  }),
  response: HttpBodySchema,
})

export const getV1beta1NameFhirMetadataHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: HttpBodySchema,
})

export const getV1beta1NameLocationsHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListLocationsResponseSchema,
})

export const getV1beta1NameOperationsHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListOperationsResponseSchema,
})

export const postV1beta1NameActivateHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ActivateConsentRequestSchema,
  response: ConsentSchema,
})

export const postV1beta1NameArchiveHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ArchiveUserDataMappingRequestSchema,
  response: ArchiveUserDataMappingResponseSchema,
})

export const postV1beta1NameCancelHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CancelOperationRequestSchema,
  response: EmptySchema,
})

export const postV1beta1NameConfigureSearchHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ConfigureSearchRequestSchema,
  response: OperationSchema,
})

export const deleteV1beta1NameDeleteRevisionHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const postV1beta1NameEvaluateHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: EvaluateAnnotationStoreRequestSchema,
  response: OperationSchema,
})

export const postV1beta1NameExportHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ExportMessagesRequestSchema,
  response: OperationSchema,
})

export const getV1beta1NameGetFHIRStoreMetricsHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: FhirStoreMetricsSchema,
})

export const postV1beta1NameImportHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ImportMessagesRequestSchema,
  response: OperationSchema,
})

export const getV1beta1NameListRevisionsHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListConsentRevisionsResponseSchema,
})

export const postV1beta1NameRejectHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: RejectConsentRequestSchema,
  response: ConsentSchema,
})

export const postV1beta1NameRevokeHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: RevokeConsentRequestSchema,
  response: ConsentSchema,
})

export const postV1beta1NlpServiceAnalyzeEntitiesHandler = defineHandler({
  param: z.object({ nlpService: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: AnalyzeEntitiesRequestSchema,
  response: AnalyzeEntitiesResponseSchema,
})

export const getV1beta1ParentAnnotationStoresHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListAnnotationStoresResponseSchema,
})

export const postV1beta1ParentAnnotationStoresHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    annotationStoreId: z.string().exactOptional(),
  }),
  json: AnnotationStoreSchema,
  response: AnnotationStoreSchema,
})

export const getV1beta1ParentAnnotationsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    view: z
      .enum(['ANNOTATION_VIEW_UNSPECIFIED', 'ANNOTATION_VIEW_BASIC', 'ANNOTATION_VIEW_FULL'])
      .exactOptional(),
  }),
  response: ListAnnotationsResponseSchema,
})

export const postV1beta1ParentAnnotationsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: AnnotationSchema,
  response: AnnotationSchema,
})

export const getV1beta1ParentAttributeDefinitionsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListAttributeDefinitionsResponseSchema,
})

export const postV1beta1ParentAttributeDefinitionsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    attributeDefinitionId: z.string().exactOptional(),
  }),
  json: AttributeDefinitionSchema,
  response: AttributeDefinitionSchema,
})

export const getV1beta1ParentConsentArtifactsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListConsentArtifactsResponseSchema,
})

export const postV1beta1ParentConsentArtifactsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ConsentArtifactSchema,
  response: ConsentArtifactSchema,
})

export const getV1beta1ParentConsentStoresHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListConsentStoresResponseSchema,
})

export const postV1beta1ParentConsentStoresHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    consentStoreId: z.string().exactOptional(),
  }),
  json: ConsentStoreSchema,
  response: ConsentStoreSchema,
})

export const getV1beta1ParentConsentsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListConsentsResponseSchema,
})

export const postV1beta1ParentConsentsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ConsentSchema,
  response: ConsentSchema,
})

export const getV1beta1ParentDatasetsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListDatasetsResponseSchema,
})

export const postV1beta1ParentDatasetsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    datasetId: z.string().exactOptional(),
  }),
  json: DatasetSchema,
  response: OperationSchema,
})

export const getV1beta1ParentDicomStoresHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListDicomStoresResponseSchema,
})

export const postV1beta1ParentDicomStoresHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    dicomStoreId: z.string().exactOptional(),
  }),
  json: DicomStoreSchema,
  response: DicomStoreSchema,
})

export const getV1beta1ParentDicomWebDicomWebPathHandler = defineHandler({
  param: z.object({ parent: z.string(), dicomWebPath: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: HttpBodySchema,
})

export const postV1beta1ParentDicomWebDicomWebPathHandler = defineHandler({
  param: z.object({ parent: z.string(), dicomWebPath: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: HttpBodySchema,
  response: HttpBodySchema,
})

export const deleteV1beta1ParentDicomWebDicomWebPathHandler = defineHandler({
  param: z.object({ parent: z.string(), dicomWebPath: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const postV1beta1ParentFhirHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: HttpBodySchema,
  response: HttpBodySchema,
})

export const getV1beta1ParentFhirReferencesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    _count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    _page_token: z.string().exactOptional(),
    _summary: z.string().exactOptional(),
    _type: z.string().exactOptional(),
    target: z.string().exactOptional(),
  }),
  response: HttpBodySchema,
})

export const getV1beta1ParentFhirConceptMapTranslateHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    code: z.string().exactOptional(),
    conceptMapVersion: z.string().exactOptional(),
    source: z.string().exactOptional(),
    system: z.string().exactOptional(),
    target: z.string().exactOptional(),
    url: z.string().exactOptional(),
  }),
  response: HttpBodySchema,
})

export const getV1beta1ParentFhirObservationLastnHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: HttpBodySchema,
})

export const postV1beta1ParentFhirSearchHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: SearchResourcesRequestSchema,
  response: HttpBodySchema,
})

export const postV1beta1ParentFhirResourceTypeSearchHandler = defineHandler({
  param: z.object({ parent: z.string(), resourceType: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: SearchResourcesRequestSchema,
  response: HttpBodySchema,
})

export const putV1beta1ParentFhirTypeHandler = defineHandler({
  param: z.object({ parent: z.string(), type: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: HttpBodySchema,
  response: HttpBodySchema,
})

export const postV1beta1ParentFhirTypeHandler = defineHandler({
  param: z.object({ parent: z.string(), type: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: HttpBodySchema,
  response: HttpBodySchema,
})

export const deleteV1beta1ParentFhirTypeHandler = defineHandler({
  param: z.object({ parent: z.string(), type: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const patchV1beta1ParentFhirTypeHandler = defineHandler({
  param: z.object({ parent: z.string(), type: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: HttpBodySchema,
  response: HttpBodySchema,
})

export const postV1beta1ParentFhirTypeValidateHandler = defineHandler({
  param: z.object({ parent: z.string(), type: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    profile: z.string().exactOptional(),
  }),
  json: HttpBodySchema,
  response: HttpBodySchema,
})

export const getV1beta1ParentFhirStoresHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListFhirStoresResponseSchema,
})

export const postV1beta1ParentFhirStoresHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    fhirStoreId: z.string().exactOptional(),
  }),
  json: FhirStoreSchema,
  response: FhirStoreSchema,
})

export const getV1beta1ParentHl7V2StoresHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListHl7V2StoresResponseSchema,
})

export const postV1beta1ParentHl7V2StoresHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    hl7V2StoreId: z.string().exactOptional(),
  }),
  json: Hl7V2StoreSchema,
  response: Hl7V2StoreSchema,
})

export const getV1beta1ParentMessagesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    view: z
      .enum([
        'MESSAGE_VIEW_UNSPECIFIED',
        'RAW_ONLY',
        'PARSED_ONLY',
        'FULL',
        'SCHEMATIZED_ONLY',
        'BASIC',
      ])
      .exactOptional(),
  }),
  response: ListMessagesResponseSchema,
})

export const postV1beta1ParentMessagesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CreateMessageRequestSchema,
  response: MessageSchema,
})

export const getV1beta1ParentMessagesBatchGetHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    view: z
      .enum([
        'MESSAGE_VIEW_UNSPECIFIED',
        'RAW_ONLY',
        'PARSED_ONLY',
        'FULL',
        'SCHEMATIZED_ONLY',
        'BASIC',
      ])
      .exactOptional(),
  }),
  response: BatchGetMessagesResponseSchema,
})

export const postV1beta1ParentMessagesIngestHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: IngestMessageRequestSchema,
  response: IngestMessageResponseSchema,
})

export const getV1beta1ParentUserDataMappingsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListUserDataMappingsResponseSchema,
})

export const postV1beta1ParentUserDataMappingsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: UserDataMappingSchema,
  response: UserDataMappingSchema,
})

export const getV1beta1ResourceGetIamPolicyHandler = defineHandler({
  param: z.object({ resource: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    'options.requestedPolicyVersion': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: PolicySchema,
})

export const postV1beta1ResourceSetIamPolicyHandler = defineHandler({
  param: z.object({ resource: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: SetIamPolicyRequestSchema,
  response: PolicySchema,
})

export const postV1beta1ResourceTestIamPermissionsHandler = defineHandler({
  param: z.object({ resource: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: TestIamPermissionsRequestSchema,
  response: TestIamPermissionsResponseSchema,
})

export const postV1beta1SourceDatasetDeidentifyHandler = defineHandler({
  param: z.object({ sourceDataset: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: DeidentifyDatasetRequestSchema,
  response: OperationSchema,
})

export const postV1beta1SourceStoreDeidentifyHandler = defineHandler({
  param: z.object({ sourceStore: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: DeidentifyFhirStoreRequestSchema,
  response: OperationSchema,
})
