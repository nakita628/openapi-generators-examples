import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const ImageConfigSchema = Schema.Struct({
  additionalInfoTypes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Additional InfoTypes to redact in the images in addition to those used by `text_redaction_mode`. Can only be used when `text_redaction_mode` is set to `REDACT_SENSITIVE_TEXT`, `REDACT_SENSITIVE_TEXT_CLEAN_DESCRIPTORS` or `TEXT_REDACTION_MODE_UNSPECIFIED`.',
    }),
  ),
  excludeInfoTypes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'InfoTypes to skip redacting, overriding those used by `text_redaction_mode`. Can only be used when `text_redaction_mode` is set to `REDACT_SENSITIVE_TEXT` or `REDACT_SENSITIVE_TEXT_CLEAN_DESCRIPTORS`.',
    }),
  ),
  textRedactionMode: Schema.optionalKey(
    Schema.Literals([
      'TEXT_REDACTION_MODE_UNSPECIFIED',
      'REDACT_ALL_TEXT',
      'REDACT_SENSITIVE_TEXT',
      'REDACT_NO_TEXT',
      'REDACT_SENSITIVE_TEXT_CLEAN_DESCRIPTORS',
    ]).annotate({ description: 'Determines how to redact text from image.' }),
  ),
}).annotate({ description: 'Specifies how to handle de-identification of image pixels.' })

export type ImageConfig = Schema.Schema.Type<typeof ImageConfigSchema>

export const CleanTextTagSchema = Schema.Struct({}).annotate({
  description:
    'Inspect text and transform sensitive text. Configurable using `TextConfig`. Supported [Value Representations] (http://dicom.nema.org/medical/dicom/2018e/output/chtml/part05/sect_6.2.html#table_6.2-1): AE, LO, LT, PN, SH, ST, UC, UT, DA, DT, AS',
})

export type CleanTextTag = Schema.Schema.Type<typeof CleanTextTagSchema>

export const DeleteTagSchema = Schema.Struct({}).annotate({ description: 'Delete tag.' })

export type DeleteTag = Schema.Schema.Type<typeof DeleteTagSchema>

export const KeepTagSchema = Schema.Struct({}).annotate({ description: 'Keep tag unchanged.' })

export type KeepTag = Schema.Schema.Type<typeof KeepTagSchema>

export const RecurseTagSchema = Schema.Struct({}).annotate({
  description:
    'Recursively apply DICOM de-id to tags nested in a sequence. Supported [Value Representation] (http://dicom.nema.org/medical/dicom/2018e/output/chtml/part05/sect_6.2.html#table_6.2-1): SQ',
})

export type RecurseTag = Schema.Schema.Type<typeof RecurseTagSchema>

export const RegenUidTagSchema = Schema.Struct({}).annotate({
  description:
    'Replace UID with a new generated UID. Supported [Value Representation] (http://dicom.nema.org/medical/dicom/2018e/output/chtml/part05/sect_6.2.html#table_6.2-1): UI',
})

export type RegenUidTag = Schema.Schema.Type<typeof RegenUidTagSchema>

export const RemoveTagSchema = Schema.Struct({}).annotate({
  description: 'Replace with empty tag.',
})

export type RemoveTag = Schema.Schema.Type<typeof RemoveTagSchema>

export const ResetTagSchema = Schema.Struct({}).annotate({
  description: 'Reset tag to a placeholder value.',
})

export type ResetTag = Schema.Schema.Type<typeof ResetTagSchema>

export const ActionSchema = Schema.Struct({
  cleanImageTag: Schema.optionalKey(
    ImageConfigSchema.annotate({
      description:
        "Inspect image and transform sensitive burnt-in text. Doesn't apply to elements nested in a sequence, which revert to `Keep`. Supported [tags](http://dicom.nema.org/medical/dicom/2018e/output/chtml/part06/chapter_6.html): PixelData",
    }),
  ),
  cleanTextTag: Schema.optionalKey(
    CleanTextTagSchema.annotate({
      description:
        'Inspect text and transform sensitive text. Configurable via TextConfig. Supported Value Representations: AE, LO, LT, PN, SH, ST, UC, UT, DA, DT, AS',
    }),
  ),
  deleteTag: Schema.optionalKey(DeleteTagSchema.annotate({ description: 'Delete tag.' })),
  keepTag: Schema.optionalKey(KeepTagSchema.annotate({ description: 'Keep tag unchanged.' })),
  queries: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Select all tags with the listed tag IDs, names, or Value Representations (VRs). Examples: ID: "00100010" Keyword: "PatientName" VR: "PN"',
    }),
  ),
  recurseTag: Schema.optionalKey(
    RecurseTagSchema.annotate({
      description:
        'Recursively apply DICOM de-id to tags nested in a sequence. Supported [Value Representation] (http://dicom.nema.org/medical/dicom/2018e/output/chtml/part05/sect_6.2.html#table_6.2-1): SQ',
    }),
  ),
  regenUidTag: Schema.optionalKey(
    RegenUidTagSchema.annotate({
      description:
        'Replace UID with a new generated UID. Supported [Value Representation] (http://dicom.nema.org/medical/dicom/2018e/output/chtml/part05/sect_6.2.html#table_6.2-1): UI',
    }),
  ),
  removeTag: Schema.optionalKey(
    RemoveTagSchema.annotate({ description: 'Replace with empty tag.' }),
  ),
  resetTag: Schema.optionalKey(
    ResetTagSchema.annotate({ description: 'Reset tag to a placeholder value.' }),
  ),
}).annotate({ description: 'Specifies a selection of tags and an `Action` to apply to each one.' })

export type Action = Schema.Schema.Type<typeof ActionSchema>

export const ActivateConsentRequestSchema = Schema.Struct({
  consentArtifact: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. The resource name of the Consent artifact that contains documentation of the user's consent, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}/consentArtifacts/{consent_artifact_id}`. If the draft Consent had a Consent artifact, this Consent artifact overwrites it.",
    }),
  ),
  expireTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timestamp in UTC of when this Consent is considered expired.',
    }),
  ),
  ttl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time to live for this Consent from when it is marked as active.',
    }),
  ),
}).annotate({
  description:
    'Activates the latest revision of the specified Consent by committing a new revision with `state` updated to `ACTIVE`. If the latest revision of the given Consent is in the `ACTIVE` state, no new revision is committed. A FAILED_PRECONDITION error occurs if the latest revision of the given consent is in the `REJECTED` or `REVOKED` state.',
})

export type ActivateConsentRequest = Schema.Schema.Type<typeof ActivateConsentRequestSchema>

export const AnalyzeEntitiesRequestSchema = Schema.Struct({
  documentContent: Schema.optionalKey(
    Schema.String.annotate({ description: 'document_content is a document to be annotated.' }),
  ),
  licensedVocabularies: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['LICENSED_VOCABULARY_UNSPECIFIED', 'ICD10CM', 'SNOMEDCT_US']),
    ).annotate({
      description:
        'A list of licensed vocabularies to use in the request, in addition to the default unlicensed vocabularies.',
    }),
  ),
}).annotate({ description: 'The request to analyze healthcare entities in a document.' })

export type AnalyzeEntitiesRequest = Schema.Schema.Type<typeof AnalyzeEntitiesRequestSchema>

export const EntitySchema = Schema.Struct({
  entityId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'entity_id is a first class field entity_id uniquely identifies this concept and its meta-vocabulary. For example, "UMLS/C0000970".',
    }),
  ),
  preferredTerm: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'preferred_term is the preferred term for this concept. For example, "Acetaminophen". For ad hoc entities formed by normalization, this is the most popular unnormalized string.',
    }),
  ),
  vocabularyCodes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Vocabulary codes are first-class fields and differentiated from the concept unique identifier (entity_id). vocabulary_codes contains the representation of this concept in particular vocabularies, such as ICD-10, SNOMED-CT and RxNORM. These are prefixed by the name of the vocabulary, followed by the unique code within that vocabulary. For example, "RXNORM/A10334543".',
    }),
  ),
}).annotate({ description: 'The candidate entities that an entity mention could link to.' })

export type Entity = Schema.Schema.Type<typeof EntitySchema>

export const FeatureSchema = Schema.Struct({
  confidence: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The model's confidence in this feature annotation. A number between 0 and 1.",
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The value of this feature annotation. Its range depends on the type of the feature.',
    }),
  ),
}).annotate({ description: 'A feature of an entity mention.' })

export type Feature = Schema.Schema.Type<typeof FeatureSchema>

export const LinkedEntitySchema = Schema.Struct({
  entityId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'entity_id is a concept unique identifier. These are prefixed by a string that identifies the entity coding system, followed by the unique identifier within that system. For example, "UMLS/C0000970". This also supports ad hoc entities, which are formed by normalizing entity mention content.',
    }),
  ),
}).annotate({
  description:
    'EntityMentions can be linked to multiple entities using a LinkedEntity message lets us add other fields, e.g. confidence.',
})

export type LinkedEntity = Schema.Schema.Type<typeof LinkedEntitySchema>

export const TextSpanSchema = Schema.Struct({
  beginOffset: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The unicode codepoint index of the beginning of this span.',
    }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({ description: 'The original text contained in this span.' }),
  ),
}).annotate({ description: 'A span of text in the provided document.' })

export type TextSpan = Schema.Schema.Type<typeof TextSpanSchema>

export const EntityMentionSchema = Schema.Struct({
  certaintyAssessment: Schema.optionalKey(
    FeatureSchema.annotate({
      description:
        'The certainty assessment of the entity mention. Its value is one of: LIKELY, SOMEWHAT_LIKELY, UNCERTAIN, SOMEWHAT_UNLIKELY, UNLIKELY, CONDITIONAL',
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The model's confidence in this entity mention annotation. A number between 0 and 1.",
    }),
  ),
  linkedEntities: Schema.optionalKey(
    Schema.Array(LinkedEntitySchema).annotate({
      description:
        'linked_entities are candidate ontological concepts that this entity mention may refer to. They are sorted by decreasing confidence.',
    }),
  ),
  mentionId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'mention_id uniquely identifies each entity mention in a single response.',
    }),
  ),
  subject: Schema.optionalKey(
    FeatureSchema.annotate({
      description:
        'The subject this entity mention relates to. Its value is one of: PATIENT, FAMILY_MEMBER, OTHER',
    }),
  ),
  temporalAssessment: Schema.optionalKey(
    FeatureSchema.annotate({
      description:
        'How this entity mention relates to the subject temporally. Its value is one of: CURRENT, CLINICAL_HISTORY, FAMILY_HISTORY, UPCOMING, ALLERGY',
    }),
  ),
  text: Schema.optionalKey(
    TextSpanSchema.annotate({
      description: 'text is the location of the entity mention in the document.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The semantic type of the entity: UNKNOWN_ENTITY_TYPE, ALONE, ANATOMICAL_STRUCTURE, ASSISTED_LIVING, BF_RESULT, BM_RESULT, BM_UNIT, BM_VALUE, BODY_FUNCTION, BODY_MEASUREMENT, COMPLIANT, DOESNOT_FOLLOWUP, FAMILY, FOLLOWSUP, LABORATORY_DATA, LAB_RESULT, LAB_UNIT, LAB_VALUE, MEDICAL_DEVICE, MEDICINE, MED_DOSE, MED_DURATION, MED_FORM, MED_FREQUENCY, MED_ROUTE, MED_STATUS, MED_STRENGTH, MED_TOTALDOSE, MED_UNIT, NON_COMPLIANT, OTHER_LIVINGSTATUS, PROBLEM, PROCEDURE, PROCEDURE_RESULT, PROC_METHOD, REASON_FOR_NONCOMPLIANCE, SEVERITY, SUBSTANCE_ABUSE, UNCLEAR_FOLLOWUP.',
    }),
  ),
}).annotate({ description: 'An entity mention in the document.' })

export type EntityMention = Schema.Schema.Type<typeof EntityMentionSchema>

export const EntityMentionRelationshipSchema = Schema.Struct({
  confidence: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The model's confidence in this annotation. A number between 0 and 1.",
    }),
  ),
  objectId: Schema.optionalKey(
    Schema.String.annotate({ description: 'object_id is the id of the object entity mention.' }),
  ),
  subjectId: Schema.optionalKey(
    Schema.String.annotate({ description: 'subject_id is the id of the subject entity mention.' }),
  ),
}).annotate({ description: 'Defines directed relationship from one entity mention to another.' })

export type EntityMentionRelationship = Schema.Schema.Type<typeof EntityMentionRelationshipSchema>

export const AnalyzeEntitiesResponseSchema = Schema.Struct({
  entities: Schema.optionalKey(
    Schema.Array(EntitySchema).annotate({
      description:
        'The union of all the candidate entities that the entity_mentions in this response could link to. These are UMLS concepts or normalized mention content.',
    }),
  ),
  entityMentions: Schema.optionalKey(
    Schema.Array(EntityMentionSchema).annotate({
      description:
        'entity_mentions contains all the annotated medical entities that were mentioned in the provided document.',
    }),
  ),
  relationships: Schema.optionalKey(
    Schema.Array(EntityMentionRelationshipSchema).annotate({
      description:
        'relationships contains all the binary relationships that were identified between entity mentions within the provided document.',
    }),
  ),
}).annotate({ description: 'Includes recognized entity mentions and relationships between them.' })

export type AnalyzeEntitiesResponse = Schema.Schema.Type<typeof AnalyzeEntitiesResponseSchema>

export const CloudHealthcareSourceSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Full path of a Cloud Healthcare API resource.' }),
  ),
}).annotate({ description: 'Cloud Healthcare API resource.' })

export type CloudHealthcareSource = Schema.Schema.Type<typeof CloudHealthcareSourceSchema>

export const AnnotationSourceSchema = Schema.Struct({
  cloudHealthcareSource: Schema.optionalKey(
    CloudHealthcareSourceSchema.annotate({ description: 'Cloud Healthcare API resource.' }),
  ),
}).annotate({ description: 'AnnotationSource holds the source information of the annotation.' })

export type AnnotationSource = Schema.Schema.Type<typeof AnnotationSourceSchema>

export const VertexSchema = Schema.Struct({
  x: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'X coordinate.' }),
  ),
  y: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Y coordinate.' }),
  ),
}).annotate({ description: 'A 2D coordinate in an image. The origin is the top-left.' })

export type Vertex = Schema.Schema.Type<typeof VertexSchema>

export const BoundingPolySchema = Schema.Struct({
  label: Schema.optionalKey(
    Schema.String.annotate({ description: 'A description of this polygon.' }),
  ),
  vertices: Schema.optionalKey(
    Schema.Array(VertexSchema).annotate({ description: 'List of the vertices of this polygon.' }),
  ),
}).annotate({ description: 'A bounding polygon for the detected image annotation.' })

export type BoundingPoly = Schema.Schema.Type<typeof BoundingPolySchema>

export const ImageAnnotationSchema = Schema.Struct({
  boundingPolys: Schema.optionalKey(
    Schema.Array(BoundingPolySchema).annotate({
      description: 'The list of polygons outlining the sensitive regions in the image.',
    }),
  ),
  frameIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        '0-based index of the image frame. For example, an image frame in a DICOM instance.',
    }),
  ),
}).annotate({ description: 'Image annotation.' })

export type ImageAnnotation = Schema.Schema.Type<typeof ImageAnnotationSchema>

export const ResourceAnnotationSchema = Schema.Struct({
  label: Schema.optionalKey(
    Schema.String.annotate({ description: 'A description of the annotation record.' }),
  ),
}).annotate({ description: 'Resource level annotation.' })

export type ResourceAnnotation = Schema.Schema.Type<typeof ResourceAnnotationSchema>

export const FindingSchema = Schema.Struct({
  end: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Zero-based ending index of the found text, exclusively.',
    }),
  ),
  infoType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of information stored in this text range. For example, HumanName, BirthDate, or Address.',
    }),
  ),
  quote: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The snippet of the sensitive text. This field is only populated during deidentification if `store_quote` is set to true in DeidentifyConfig.',
    }),
  ),
  start: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Zero-based starting index of the found text, inclusively.',
    }),
  ),
})

export type Finding = Schema.Schema.Type<typeof FindingSchema>

export const DetailSchema = Schema.Struct({
  findings: Schema.optionalKey(Schema.Array(FindingSchema)),
}).annotate({
  description: 'Contains multiple sensitive information findings for each resource slice.',
})

export type Detail = Schema.Schema.Type<typeof DetailSchema>

export const SensitiveTextAnnotationSchema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Record(Schema.String, DetailSchema).annotate({
      description:
        'Maps from a resource slice. For example, FHIR resource field path to a set of sensitive text findings. For example, Appointment.Narrative text1 --> {findings_1, findings_2, findings_3}',
    }),
  ),
}).annotate({
  description: 'A TextAnnotation specifies a text range that includes sensitive information.',
})

export type SensitiveTextAnnotation = Schema.Schema.Type<typeof SensitiveTextAnnotationSchema>

export const AnnotationSchema = Schema.Struct({
  annotationSource: Schema.optionalKey(
    AnnotationSourceSchema.annotate({ description: 'Details of the source.' }),
  ),
  customData: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional information for this annotation record, such as annotator and verifier information or study campaign.',
    }),
  ),
  imageAnnotation: Schema.optionalKey(
    ImageAnnotationSchema.annotate({
      description: 'Annotations for images. For example, bounding polygons.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name of the Annotation, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/annotationStores/{annotation_store_id}/annotations/{annotation_id}`.',
    }),
  ),
  resourceAnnotation: Schema.optionalKey(
    ResourceAnnotationSchema.annotate({
      description: 'Annotations for resource. For example, classification tags.',
    }),
  ),
  textAnnotation: Schema.optionalKey(
    SensitiveTextAnnotationSchema.annotate({
      description:
        'Annotations for sensitive texts. For example, a range that describes the location of sensitive text.',
    }),
  ),
}).annotate({ description: 'An annotation record.' })

export type Annotation = Schema.Schema.Type<typeof AnnotationSchema>

export const AnnotationConfigSchema = Schema.Struct({
  annotationStoreName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the annotation store, in the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/annotationStores/{annotation_store_id}`). * The destination annotation store must be in the same project as the source data. De-identifying data across multiple projects is not supported. * The destination annotation store must exist when using DeidentifyDicomStore or DeidentifyFhirStore. DeidentifyDataset automatically creates the destination annotation store.',
    }),
  ),
  storeQuote: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If set to true, the sensitive texts are included in SensitiveTextAnnotation of Annotation.',
    }),
  ),
}).annotate({
  description: 'Specifies how to store annotations during de-identification operation.',
})

export type AnnotationConfig = Schema.Schema.Type<typeof AnnotationConfigSchema>

export const AnnotationStoreSchema = Schema.Struct({
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. User-supplied key-value pairs used to organize Annotation stores. Label keys must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: \\p{Ll}\\p{Lo}{0,62} Label values must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} No more than 64 labels can be associated with a given store.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name of the Annotation store, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/annotationStores/{annotation_store_id}`.',
    }),
  ),
}).annotate({
  description:
    'An Annotation store that can store annotation resources such as labels and tags for text, image and audio.',
})

export type AnnotationStore = Schema.Schema.Type<typeof AnnotationStoreSchema>

export const ArchiveUserDataMappingRequestSchema = Schema.Struct({}).annotate({
  description: 'Archives the specified User data mapping.',
})

export type ArchiveUserDataMappingRequest = Schema.Schema.Type<
  typeof ArchiveUserDataMappingRequestSchema
>

export const ArchiveUserDataMappingResponseSchema = Schema.Struct({}).annotate({
  description: 'Archives the specified User data mapping.',
})

export type ArchiveUserDataMappingResponse = Schema.Schema.Type<
  typeof ArchiveUserDataMappingResponseSchema
>

export const AttributeSchema = Schema.Struct({
  attributeDefinitionId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Indicates the name of an attribute defined in the consent store.',
    }),
  ),
  values: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The value of the attribute. Must be an acceptable value as defined in the consent store. For example, if the consent store defines "data type" with acceptable values "questionnaire" and "step-count", when the attribute name is data type, this field must contain one of those values.',
    }),
  ),
}).annotate({
  description:
    'An attribute value for a Consent or User data mapping. Each Attribute must have a corresponding AttributeDefinition in the consent store that defines the default and allowed values.',
})

export type Attribute = Schema.Schema.Type<typeof AttributeSchema>

export const AttributeDefinitionSchema = Schema.Struct({
  allowedValues: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Required. Possible values for the attribute. The number of allowed values must not exceed 500. An empty list is invalid. The list can only be expanded after creation.',
    }),
  ),
  category: Schema.optionalKey(
    Schema.Literals(['CATEGORY_UNSPECIFIED', 'RESOURCE', 'REQUEST']).annotate({
      description:
        'Required. The category of the attribute. The value of this field cannot be changed after creation.',
    }),
  ),
  consentDefaultValues: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. Default values of the attribute in Consents. If no default values are specified, it defaults to an empty value.',
    }),
  ),
  dataMappingDefaultValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Default value of the attribute in User data mappings. If no default value is specified, it defaults to an empty value. This field is only applicable to attributes of the category `RESOURCE`.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. A description of the attribute.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name of the Attribute definition, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}/attributeDefinitions/{attribute_definition_id}`. Cannot be changed after creation.',
    }),
  ),
}).annotate({ description: 'A client-defined consent attribute.' })

export type AttributeDefinition = Schema.Schema.Type<typeof AttributeDefinitionSchema>

export const AuditLogConfigSchema = Schema.Struct({
  exemptedMembers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
    }),
  ),
  logType: Schema.optionalKey(
    Schema.Literals(['LOG_TYPE_UNSPECIFIED', 'ADMIN_READ', 'DATA_WRITE', 'DATA_READ']).annotate({
      description: 'The log type that this config enables.',
    }),
  ),
}).annotate({
  description:
    'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
})

export type AuditLogConfig = Schema.Schema.Type<typeof AuditLogConfigSchema>

export const AuditConfigSchema = Schema.Struct({
  auditLogConfigs: Schema.optionalKey(
    Schema.Array(AuditLogConfigSchema).annotate({
      description: 'The configuration for logging of each type of permission.',
    }),
  ),
  service: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
    }),
  ),
}).annotate({
  description:
    'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
})

export type AuditConfig = Schema.Schema.Type<typeof AuditConfigSchema>

export const SegmentSchema = Schema.Struct({
  fields: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'A mapping from the positional location to the value. The key string uses zero-based indexes separated by dots to identify Fields, components and sub-components. A bracket notation is also used to identify different instances of a repeated field. Regex for key: (\\d+)(\\[\\d+\\])?(.\\d+)?(.\\d+)? Examples of (key, value) pairs: * (0.1, "hemoglobin") denotes that the first component of Field 0 has the value "hemoglobin". * (1.1.2, "CBC") denotes that the second sub-component of the first component of Field 1 has the value "CBC". * (1[0].1, "HbA1c") denotes that the first component of the first Instance of Field 1, which is repeated, has the value "HbA1c".',
    }),
  ),
  segmentId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string that indicates the type of segment. For example, EVN or PID.',
    }),
  ),
  setId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Set ID for segments that can be in a set. This can be empty if it's missing or isn't applicable.",
    }),
  ),
}).annotate({ description: 'A segment in a structured format.' })

export type Segment = Schema.Schema.Type<typeof SegmentSchema>

export const ParsedDataSchema = Schema.Struct({
  segments: Schema.optionalKey(Schema.Array(SegmentSchema)),
}).annotate({ description: 'The content of an HL7v2 message in a structured format.' })

export type ParsedData = Schema.Schema.Type<typeof ParsedDataSchema>

export const PatientIdSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID type. For example, MRN or NHS.' }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({ description: "The patient's unique identifier." }),
  ),
}).annotate({ description: 'A patient identifier and associated type.' })

export type PatientId = Schema.Schema.Type<typeof PatientIdSchema>

export const SchematizedDataSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.String.annotate({ description: 'JSON output of the parser.' })),
  error: Schema.optionalKey(
    Schema.String.annotate({ description: 'The error output of the parser.' }),
  ),
}).annotate({
  description: 'The content of an HL7v2 message in a structured format as specified by a schema.',
})

export type SchematizedData = Schema.Schema.Type<typeof SchematizedDataSchema>

export const MessageSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The datetime when the message was created. Set by the server.',
      readOnly: true,
    }),
  ),
  data: Schema.optionalKey(Schema.String.annotate({ description: 'Raw message bytes.' })),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'User-supplied key-value pairs used to organize HL7v2 stores. Label keys must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: \\p{Ll}\\p{Lo}{0,62} Label values are optional, must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} No more than 64 labels can be associated with a given store.',
    }),
  ),
  messageType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The message type for this message. MSH-9.1.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name of the Message, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/hl7V2Stores/{hl7_v2_store_id}/messages/{message_id}`. Assigned by the server.',
    }),
  ),
  parsedData: Schema.optionalKey(
    ParsedDataSchema.annotate({
      description: 'Output only. The parsed version of the raw message data.',
      readOnly: true,
    }),
  ),
  patientIds: Schema.optionalKey(
    Schema.Array(PatientIdSchema).annotate({
      description:
        'All patient IDs listed in the PID-2, PID-3, and PID-4 segments of this message.',
    }),
  ),
  schematizedData: Schema.optionalKey(
    SchematizedDataSchema.annotate({
      description:
        "The parsed version of the raw message data schematized according to this store's schemas and type definitions.",
    }),
  ),
  sendFacility: Schema.optionalKey(
    Schema.String.annotate({ description: 'The hospital that this message came from. MSH-4.' }),
  ),
  sendTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The datetime the sending application sent this message. MSH-7.',
    }),
  ),
}).annotate({
  description:
    'A complete HL7v2 message. See [Introduction to HL7 Standards] (https://www.hl7.org/implement/standards/index.cfm?ref=common) for details on the standard.',
})

export type Message = Schema.Schema.Type<typeof MessageSchema>

export const BatchGetMessagesResponseSchema = Schema.Struct({
  messages: Schema.optionalKey(
    Schema.Array(MessageSchema).annotate({
      description: 'The returned Messages. See `MessageView` for populated fields.',
    }),
  ),
}).annotate({ description: 'Gets multiple messages in a specified HL7v2 store.' })

export type BatchGetMessagesResponse = Schema.Schema.Type<typeof BatchGetMessagesResponseSchema>

export const ExprSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
    }),
  ),
  expression: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Textual representation of an expression in Common Expression Language syntax.',
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
    }),
  ),
}).annotate({
  description:
    'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
})

export type Expr = Schema.Schema.Type<typeof ExprSchema>

export const BindingSchema = Schema.Struct({
  condition: Schema.optionalKey(
    ExprSchema.annotate({
      description:
        'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
    }),
  ),
  members: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
    }),
  ),
  role: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
    }),
  ),
}).annotate({ description: 'Associates `members`, or principals, with a `role`.' })

export type Binding = Schema.Schema.Type<typeof BindingSchema>

export const CancelOperationRequestSchema = Schema.Struct({}).annotate({
  description: 'The request message for Operations.CancelOperation.',
})

export type CancelOperationRequest = Schema.Schema.Type<typeof CancelOperationRequestSchema>

export const CharacterMaskConfigSchema = Schema.Struct({
  maskingCharacter: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Character to mask the sensitive values. If not supplied, defaults to "*".',
    }),
  ),
}).annotate({ description: 'Mask a string by replacing its characters with a fixed character.' })

export type CharacterMaskConfig = Schema.Schema.Type<typeof CharacterMaskConfigSchema>

export const CharacterMaskFieldSchema = Schema.Struct({}).annotate({
  description:
    'Replace field value with masking character. Supported [types](https://www.hl7.org/fhir/datatypes.html): Code, Decimal, HumanName, Id, LanguageCode, Markdown, Oid, String, Uri, Uuid, Xhtml',
})

export type CharacterMaskField = Schema.Schema.Type<typeof CharacterMaskFieldSchema>

export const ConsentListSchema = Schema.Struct({
  consents: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The resource names of the Consents to evaluate against, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}/consents/{consent_id}`.',
    }),
  ),
}).annotate({ description: 'List of resource names of Consent resources.' })

export type ConsentList = Schema.Schema.Type<typeof ConsentListSchema>

export const CheckDataAccessRequestSchema = Schema.Struct({
  consentList: Schema.optionalKey(
    ConsentListSchema.annotate({
      description:
        'Optional. Specific Consents to evaluate the access request against. These Consents must have the same `user_id` as the evaluated User data mapping, must exist in the current `consent_store`, and have a `state` of either `ACTIVE` or `DRAFT`. A maximum of 100 Consents can be provided here. If no selection is specified, the access request is evaluated against all `ACTIVE` unexpired Consents with the same `user_id` as the evaluated User data mapping.',
    }),
  ),
  dataId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The unique identifier of the resource to check access for. This identifier must correspond to a User data mapping in the given consent store.',
    }),
  ),
  requestAttributes: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'The values of request attributes associated with this access request.',
    }),
  ),
  responseView: Schema.optionalKey(
    Schema.Literals(['RESPONSE_VIEW_UNSPECIFIED', 'BASIC', 'FULL']).annotate({
      description:
        'Optional. The view for CheckDataAccessResponse. If unspecified, defaults to `BASIC` and returns `consented` as `TRUE` or `FALSE`.',
    }),
  ),
}).annotate({
  description:
    'Checks if a particular data_id of a User data mapping in the given consent store is consented for a given use.',
})

export type CheckDataAccessRequest = Schema.Schema.Type<typeof CheckDataAccessRequestSchema>

export const ConsentEvaluationSchema = Schema.Struct({
  evaluationResult: Schema.optionalKey(
    Schema.Literals([
      'EVALUATION_RESULT_UNSPECIFIED',
      'NOT_APPLICABLE',
      'NO_MATCHING_POLICY',
      'NO_SATISFIED_POLICY',
      'HAS_SATISFIED_POLICY',
    ]).annotate({ description: 'The evaluation result.' }),
  ),
}).annotate({ description: 'The detailed evaluation of a particular Consent.' })

export type ConsentEvaluation = Schema.Schema.Type<typeof ConsentEvaluationSchema>

export const CheckDataAccessResponseSchema = Schema.Struct({
  consentDetails: Schema.optionalKey(
    Schema.Record(Schema.String, ConsentEvaluationSchema).annotate({
      description: 'The resource names of all evaluated Consents mapped to their evaluation.',
    }),
  ),
  consented: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the requested resource is consented for the given use.',
    }),
  ),
}).annotate({
  description:
    'Checks if a particular data_id of a User data mapping in the given consent store is consented for a given use.',
})

export type CheckDataAccessResponse = Schema.Schema.Type<typeof CheckDataAccessResponseSchema>

export const CleanDescriptorsOptionSchema = Schema.Struct({}).annotate({
  description:
    'This option is based on the DICOM Standard\'s [Clean Descriptors Option](http://dicom.nema.org/medical/dicom/2018e/output/chtml/part15/sect_E.3.5.html), and the `CleanText` `Action` is applied to all the specified fields. When cleaning text, the process attempts to transform phrases matching any of the tags marked for removal (action codes D, Z, X, and U) in the [Basic Profile](http://dicom.nema.org/medical/dicom/2018e/output/chtml/part15/chapter_E.html). These contextual phrases are replaced with the token "[CTX]". This option uses an additional `InfoType` during inspection.',
})

export type CleanDescriptorsOption = Schema.Schema.Type<typeof CleanDescriptorsOptionSchema>

export const CleanTextFieldSchema = Schema.Struct({}).annotate({
  description:
    'Inspect text and transform sensitive text. Configure using `TextConfig`. Supported [types](https://www.hl7.org/fhir/datatypes.html): Code, Date, DateTime, Decimal, HumanName, Id, LanguageCode, Markdown, Oid, String, Uri, Uuid, Xhtml',
})

export type CleanTextField = Schema.Schema.Type<typeof CleanTextFieldSchema>

export const ConfigureSearchRequestSchema = Schema.Struct({
  canonicalUrls: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The canonical URLs of the search parameters that are intended to be used for the FHIR store. See https://www.hl7.org/fhir/references.html#canonical for explanation on FHIR canonical urls',
    }),
  ),
  validateOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If `validate_only` is set to true, the method will compile all the search parameters without actually setting the search config for the store and triggering the reindex.',
    }),
  ),
}).annotate({
  description: 'Request to configure the search parameters for the specified FHIR store.',
})

export type ConfigureSearchRequest = Schema.Schema.Type<typeof ConfigureSearchRequestSchema>

export const GoogleCloudHealthcareV1beta1ConsentPolicySchema = Schema.Struct({
  authorizationRule: Schema.optionalKey(
    ExprSchema.annotate({
      description:
        'Required. The request conditions to meet to grant access. In addition to any supported comparison operators, authorization rules may have `IN` operator as well as at most 10 logical operators that are limited to `AND` (`&&`), `OR` (`||`).',
    }),
  ),
  resourceAttributes: Schema.optionalKey(
    Schema.Array(AttributeSchema).annotate({
      description:
        'The resources that this policy applies to. A resource is a match if it matches all the attributes listed here. If empty, this policy applies to all User data mappings for the given user.',
    }),
  ),
}).annotate({
  description:
    "Represents a user's consent in terms of the resources that can be accessed and under what conditions.",
})

export type GoogleCloudHealthcareV1beta1ConsentPolicy = Schema.Schema.Type<
  typeof GoogleCloudHealthcareV1beta1ConsentPolicySchema
>

export const ConsentSchema = Schema.Struct({
  consentArtifact: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. The resource name of the Consent artifact that contains proof of the end user's consent, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}/consentArtifacts/{consent_artifact_id}`.",
    }),
  ),
  expireTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timestamp in UTC of when this Consent is considered expired.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. User-supplied key-value pairs used to organize Consent resources. Metadata keys must: - be between 1 and 63 characters long - have a UTF-8 encoding of maximum 128 bytes - begin with a letter - consist of up to 63 characters including lowercase letters, numeric characters, underscores, and dashes Metadata values must be: - be between 1 and 63 characters long - have a UTF-8 encoding of maximum 128 bytes - consist of up to 63 characters including lowercase letters, numeric characters, underscores, and dashes No more than 64 metadata entries can be associated with a given consent.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name of the Consent, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}/consents/{consent_id}`. Cannot be changed after creation.',
    }),
  ),
  policies: Schema.optionalKey(
    Schema.Array(GoogleCloudHealthcareV1beta1ConsentPolicySchema).annotate({
      description:
        "Optional. Represents a user's consent in terms of the resources that can be accessed and under what conditions.",
    }),
  ),
  revisionCreateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The timestamp that the revision was created.',
      readOnly: true,
    }),
  ),
  revisionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. The revision ID of the Consent. The format is an 8-character hexadecimal string. Refer to a specific revision of a Consent by appending `@{revision_id}` to the Consent's resource name.",
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'ACTIVE',
      'ARCHIVED',
      'REVOKED',
      'DRAFT',
      'REJECTED',
    ]).annotate({ description: 'Required. Indicates the current state of this Consent.' }),
  ),
  ttl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Input only. The time to live for this Consent from when it is created.',
    }),
  ),
  userId: Schema.optionalKey(
    Schema.String.annotate({ description: "Required. User's UUID provided by the client." }),
  ),
}).annotate({ description: "Represents a user's consent." })

export type Consent = Schema.Schema.Type<typeof ConsentSchema>

export const ImageSchema = Schema.Struct({
  gcsUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Input only. Points to a Cloud Storage URI containing the consent artifact content. The URI must be in the following format: `gs://{bucket_id}/{object_id}`. The Cloud Healthcare API service account must have the `roles/storage.objectViewer` Cloud IAM role for this Cloud Storage location. The consent artifact content at this URI is copied to a Cloud Storage location managed by the Cloud Healthcare API. Responses to fetching requests return the consent artifact content in raw_bytes.',
    }),
  ),
  rawBytes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Consent artifact content represented as a stream of bytes. This field is populated when returned in GetConsentArtifact response, but not included in CreateConsentArtifact and ListConsentArtifact response.',
    }),
  ),
}).annotate({ description: 'Raw bytes representing consent artifact content.' })

export type Image = Schema.Schema.Type<typeof ImageSchema>

export const SignatureSchema = Schema.Struct({
  image: Schema.optionalKey(
    ImageSchema.annotate({ description: "Optional. An image of the user's signature." }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        "Optional. Metadata associated with the user's signature. For example, the user's name or the user's title.",
    }),
  ),
  signatureTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. Timestamp of the signature.' }),
  ),
  userId: Schema.optionalKey(
    Schema.String.annotate({ description: "Required. User's UUID provided by the client." }),
  ),
}).annotate({ description: 'User signature.' })

export type Signature = Schema.Schema.Type<typeof SignatureSchema>

export const ConsentArtifactSchema = Schema.Struct({
  consentContentScreenshots: Schema.optionalKey(
    Schema.Array(ImageSchema).annotate({
      description:
        "Optional. Screenshots, PDFs, or other binary information documenting the user's consent.",
    }),
  ),
  consentContentVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. An string indicating the version of the consent information shown to the user.',
    }),
  ),
  guardianSignature: Schema.optionalKey(
    SignatureSchema.annotate({ description: 'Optional. A signature from a guardian.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. Metadata associated with the Consent artifact. For example, the consent locale or user agent version.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name of the Consent artifact, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}/consentArtifacts/{consent_artifact_id}`. Cannot be changed after creation.',
    }),
  ),
  userId: Schema.optionalKey(
    Schema.String.annotate({ description: "Required. User's UUID provided by the client." }),
  ),
  userSignature: Schema.optionalKey(
    SignatureSchema.annotate({ description: "Optional. User's signature." }),
  ),
  witnessSignature: Schema.optionalKey(
    SignatureSchema.annotate({ description: 'Optional. A signature from a witness.' }),
  ),
}).annotate({ description: "Documentation of a user's consent." })

export type ConsentArtifact = Schema.Schema.Type<typeof ConsentArtifactSchema>

export const ConsentStoreSchema = Schema.Struct({
  defaultConsentTtl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Default time to live for Consents created in this store. Must be at least 24 hours. Updating this field will not affect the expiration time of existing consents.',
    }),
  ),
  enableConsentCreateOnUpdate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. If `true`, UpdateConsent creates the Consent if it does not already exist. If unspecified, defaults to `false`.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. User-supplied key-value pairs used to organize consent stores. Label keys must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: \\p{Ll}\\p{Lo}{0,62}. Label values must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63}. No more than 64 labels can be associated with a given store. For more information: https://cloud.google.com/healthcare/docs/how-tos/labeling-resources',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name of the consent store, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}`. Cannot be changed after creation.',
    }),
  ),
}).annotate({ description: 'Represents a consent store.' })

export type ConsentStore = Schema.Schema.Type<typeof ConsentStoreSchema>

export const ContextualDeidConfigSchema = Schema.Struct({}).annotate({
  description:
    'The fields that aren\'t marked `Keep` or `CleanText` in the `BASIC` profile are collected into a contextual phrase list. For fields marked `CleanText`, the process attempts to transform phrases matching these contextual entries. These contextual phrases are replaced with the token "[CTX]". This feature uses an additional InfoType during inspection.',
})

export type ContextualDeidConfig = Schema.Schema.Type<typeof ContextualDeidConfigSchema>

export const CreateMessageRequestSchema = Schema.Struct({
  message: Schema.optionalKey(MessageSchema.annotate({ description: 'HL7v2 message.' })),
}).annotate({ description: 'Creates a new message.' })

export type CreateMessageRequest = Schema.Schema.Type<typeof CreateMessageRequestSchema>

export const KmsWrappedCryptoKeySchema = Schema.Struct({
  cryptoKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The resource name of the KMS CryptoKey to use for unwrapping. For example, `projects/{project_id}/locations/{location_id}/keyRings/{keyring}/cryptoKeys/{key}`.',
    }),
  ),
  wrappedKey: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The wrapped data crypto key.' }),
  ),
}).annotate({
  description:
    "Include to use an existing data crypto key wrapped by KMS. The wrapped key must be a 128-, 192-, or 256-bit key. The key must grant the Cloud IAM permission `cloudkms.cryptoKeyVersions.useToDecrypt` to the project's Cloud Healthcare Service Agent service account. For more information, see [Creating a wrapped key] (https://cloud.google.com/dlp/docs/create-wrapped-key).",
})

export type KmsWrappedCryptoKey = Schema.Schema.Type<typeof KmsWrappedCryptoKeySchema>

export const CryptoHashConfigSchema = Schema.Struct({
  cryptoKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An AES 128/192/256 bit key. Causes the hash to be computed based on this key. A default key is generated for each Deidentify operation and is used when neither `crypto_key` nor `kms_wrapped` is specified. Must not be set if `kms_wrapped` is set.',
    }),
  ),
  kmsWrapped: Schema.optionalKey(
    KmsWrappedCryptoKeySchema.annotate({
      description: 'KMS wrapped key. Must not be set if `crypto_key` is set.',
    }),
  ),
}).annotate({
  description:
    'Pseudonymization method that generates surrogates via cryptographic hashing. Uses SHA-256. Outputs a base64-encoded representation of the hashed output. For example, `L7k0BHmF1ha5U3NfGykjro4xWi1MPVQPjhMAZbSV9mM=`.',
})

export type CryptoHashConfig = Schema.Schema.Type<typeof CryptoHashConfigSchema>

export const CryptoHashFieldSchema = Schema.Struct({}).annotate({
  description:
    'Replace field value with a hash of that value. Supported [types](https://www.hl7.org/fhir/datatypes.html): Code, Decimal, HumanName, Id, LanguageCode, Markdown, Oid, String, Uri, Uuid, Xhtml',
})

export type CryptoHashField = Schema.Schema.Type<typeof CryptoHashFieldSchema>

export const DatasetSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name of the dataset, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}`.',
    }),
  ),
  timeZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The default timezone used by this dataset. Must be a either a valid IANA time zone name such as "America/New_York" or empty, which defaults to UTC. This is used for parsing times in resources, such as HL7 messages, where no explicit timezone is specified.',
    }),
  ),
}).annotate({
  description:
    'A message representing a health dataset. A health dataset represents a collection of healthcare data pertaining to one or more patients. This may include multiple modalities of healthcare data, such as electronic medical records or medical imaging data.',
})

export type Dataset = Schema.Schema.Type<typeof DatasetSchema>

export const DateShiftConfigSchema = Schema.Struct({
  cryptoKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An AES 128/192/256 bit key. The date shift is computed based on this key and the patient ID. If the patient ID is empty for a DICOM resource, the date shift is computed based on this key and the study instance UID. If `crypto_key` is not set, then `kms_wrapped` is used to calculate the date shift. If neither is set, a default key is generated for each de-identify operation. Must not be set if `kms_wrapped` is set.',
    }),
  ),
  kmsWrapped: Schema.optionalKey(
    KmsWrappedCryptoKeySchema.annotate({
      description:
        'KMS wrapped key. If `kms_wrapped` is not set, then `crypto_key` is used to calculate the date shift. If neither is set, a default key is generated for each de-identify operation. Must not be set if `crypto_key` is set.',
    }),
  ),
}).annotate({
  description:
    'Shift a date forward or backward in time by a random amount which is consistent for a given patient and crypto key combination.',
})

export type DateShiftConfig = Schema.Schema.Type<typeof DateShiftConfigSchema>

export const DateShiftFieldSchema = Schema.Struct({}).annotate({
  description:
    'Shift the date by a randomized number of days. See [date shifting](https://cloud.google.com/dlp/docs/concepts-date-shifting) for more information. Supported [types](https://www.hl7.org/fhir/datatypes.html): Date, DateTime',
})

export type DateShiftField = Schema.Schema.Type<typeof DateShiftFieldSchema>

export const TagFilterListSchema = Schema.Struct({
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Tags to be filtered. Tags must be DICOM Data Elements, File Meta Elements, or Directory Structuring Elements, as defined at: http://dicom.nema.org/medical/dicom/current/output/html/part06.html#table_6-1,. They may be provided by "Keyword" or "Tag". For example, "PatientID", "00100010".',
    }),
  ),
}).annotate({ description: 'List of tags to be filtered.' })

export type TagFilterList = Schema.Schema.Type<typeof TagFilterListSchema>

export const DicomConfigSchema = Schema.Struct({
  filterProfile: Schema.optionalKey(
    Schema.Literals([
      'TAG_FILTER_PROFILE_UNSPECIFIED',
      'MINIMAL_KEEP_LIST_PROFILE',
      'ATTRIBUTE_CONFIDENTIALITY_BASIC_PROFILE',
      'KEEP_ALL_PROFILE',
      'DEIDENTIFY_TAG_CONTENTS',
    ]).annotate({
      description: 'Tag filtering profile that determines which tags to keep/remove.',
    }),
  ),
  keepList: Schema.optionalKey(
    TagFilterListSchema.annotate({ description: 'List of tags to keep. Remove all other tags.' }),
  ),
  removeList: Schema.optionalKey(
    TagFilterListSchema.annotate({ description: 'List of tags to remove. Keep all other tags.' }),
  ),
  skipIdRedaction: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, skip replacing StudyInstanceUID, SeriesInstanceUID, SOPInstanceUID, and MediaStorageSOPInstanceUID and leave them untouched. The Cloud Healthcare API regenerates these UIDs by default based on the DICOM Standard\'s reasoning: "Whilst these UIDs cannot be mapped directly to an individual out of context, given access to the original images, or to a database of the original images containing the UIDs, it would be possible to recover the individual\'s identity." http://dicom.nema.org/medical/dicom/current/output/chtml/part15/sect_E.3.9.html',
    }),
  ),
}).annotate({
  description: 'Specifies the parameters needed for de-identification of DICOM stores.',
})

export type DicomConfig = Schema.Schema.Type<typeof DicomConfigSchema>

export const OptionsSchema = Schema.Struct({
  cleanDescriptors: Schema.optionalKey(
    CleanDescriptorsOptionSchema.annotate({ description: 'Set Clean Descriptors Option.' }),
  ),
  cleanImage: Schema.optionalKey(
    ImageConfigSchema.annotate({
      description:
        'Apply `Action.clean_image` to [`PixelData`](http://dicom.nema.org/medical/dicom/2018e/output/chtml/part06/chapter_6.html) as configured.',
    }),
  ),
  primaryIds: Schema.optionalKey(
    Schema.Literals(['PRIMARY_IDS_OPTION_UNSPECIFIED', 'KEEP', 'REGEN']).annotate({
      description:
        'Set `Action` for [`StudyInstanceUID`, `SeriesInstanceUID`, `SOPInstanceUID`, and `MediaStorageSOPInstanceUID`](http://dicom.nema.org/medical/dicom/2018e/output/chtml/part06/chapter_6.html).',
    }),
  ),
}).annotate({ description: 'Specifies additional options to apply to the base profile.' })

export type Options = Schema.Schema.Type<typeof OptionsSchema>

export const DicomTagConfigSchema = Schema.Struct({
  actions: Schema.optionalKey(
    Schema.Array(ActionSchema).annotate({
      description:
        'Specifies custom tag selections and `Actions` to apply to them. Overrides `options` and `profile`. Conflicting `Actions` are applied in the order given.',
    }),
  ),
  options: Schema.optionalKey(
    OptionsSchema.annotate({
      description: 'Specifies additional options to apply, overriding the base `profile`.',
    }),
  ),
  profileType: Schema.optionalKey(
    Schema.Literals([
      'PROFILE_TYPE_UNSPECIFIED',
      'MINIMAL_KEEP_LIST_PROFILE',
      'ATTRIBUTE_CONFIDENTIALITY_BASIC_PROFILE',
      'KEEP_ALL_PROFILE',
      'DEIDENTIFY_TAG_CONTENTS',
    ]).annotate({ description: 'Base profile type for handling DICOM tags.' }),
  ),
}).annotate({
  description: 'Specifies the parameters needed for the de-identification of DICOM stores.',
})

export type DicomTagConfig = Schema.Schema.Type<typeof DicomTagConfigSchema>

export const FieldMetadataSchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.Literals([
      'ACTION_UNSPECIFIED',
      'TRANSFORM',
      'INSPECT_AND_TRANSFORM',
      'DO_NOT_TRANSFORM',
    ]).annotate({ description: 'Deidentify action for one field.' }),
  ),
  paths: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of paths to FHIR fields to redact. Each path is a period-separated list where each component is either a field name or FHIR type name. All types begin with an upper case letter. For example, the resource field "Patient.Address.city", which uses a string type, can be matched by "Patient.Address.String". Path also supports partial matching. For example, "Patient.Address.city" can be matched by "Address.city" (Patient omitted). Partial matching and type matching can be combined. For example, "Patient.Address.city" can be matched by "Address.String". For "choice" types (those defined in the FHIR spec with the form: field[x]), use two separate components. For example, "deceasedAge.unit" is matched by "Deceased.Age.unit". Supported types are: AdministrativeGenderCode, Base64Binary, Boolean, Code, Date, DateTime, Decimal, HumanName, Id, Instant, Integer, LanguageCode, Markdown, Oid, PositiveInt, String, UnsignedInt, Uri, Uuid, Xhtml. The sub-type for HumanName(for example HumanName.given, HumanName.family) can be omitted.',
    }),
  ),
}).annotate({
  description:
    'Specifies FHIR paths to match, and how to handle de-identification of matching fields.',
})

export type FieldMetadata = Schema.Schema.Type<typeof FieldMetadataSchema>

export const FhirConfigSchema = Schema.Struct({
  defaultKeepExtensions: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The behaviour for handling FHIR extensions that aren't otherwise specified for de-identification. If true, all extensions are preserved during de-identification by default. If false or unspecified, all extensions are removed during de-identification by default.",
    }),
  ),
  fieldMetadataList: Schema.optionalKey(
    Schema.Array(FieldMetadataSchema).annotate({
      description:
        'Specifies FHIR paths to match and how to transform them. Any field that is not matched by a FieldMetadata is passed through to the output dataset unmodified. All extensions will be processed according to `default_keep_extensions`. If a field can be matched by more than one FieldMetadata, the first FieldMetadata.Action is applied.',
    }),
  ),
}).annotate({ description: 'Specifies how to handle de-identification of a FHIR store.' })

export type FhirConfig = Schema.Schema.Type<typeof FhirConfigSchema>

export const KeepFieldSchema = Schema.Struct({}).annotate({ description: 'Keep field unchanged.' })

export type KeepField = Schema.Schema.Type<typeof KeepFieldSchema>

export const RemoveFieldSchema = Schema.Struct({}).annotate({ description: 'Remove field.' })

export type RemoveField = Schema.Schema.Type<typeof RemoveFieldSchema>

export const GoogleCloudHealthcareV1beta1DeidentifyFieldMetadataSchema = Schema.Struct({
  characterMaskField: Schema.optionalKey(
    CharacterMaskFieldSchema.annotate({
      description:
        "Replace the field's value with a masking character. Supported [types](https://www.hl7.org/fhir/datatypes.html): Code, Decimal, HumanName, Id, LanguageCode, Markdown, Oid, String, Uri, Uuid, Xhtml",
    }),
  ),
  cleanTextField: Schema.optionalKey(
    CleanTextFieldSchema.annotate({
      description:
        "Inspect the field's text and transform sensitive text. Configure using `TextConfig`. Supported [types](https://www.hl7.org/fhir/datatypes.html): Code, Date, DateTime, Decimal, HumanName, Id, LanguageCode, Markdown, Oid, String, Uri, Uuid, Xhtml",
    }),
  ),
  cryptoHashField: Schema.optionalKey(
    CryptoHashFieldSchema.annotate({
      description:
        'Replace field value with a hash of that value. Supported [types](https://www.hl7.org/fhir/datatypes.html): Code, Decimal, HumanName, Id, LanguageCode, Markdown, Oid, String, Uri, Uuid, Xhtml',
    }),
  ),
  dateShiftField: Schema.optionalKey(
    DateShiftFieldSchema.annotate({
      description:
        'Shift the date by a randomized number of days. See [date shifting](https://cloud.google.com/dlp/docs/concepts-date-shifting) for more information. Supported [types](https://www.hl7.org/fhir/datatypes.html): Date, DateTime',
    }),
  ),
  keepField: Schema.optionalKey(
    KeepFieldSchema.annotate({ description: 'Keep the field unchanged.' }),
  ),
  paths: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of paths to FHIR fields to redact. Each path is a period-separated list where each component is either a field name or FHIR type name. All types begin with an upper case letter. For example, the resource field "Patient.Address.city", which uses a string type, can be matched by "Patient.Address.String". Path also supports partialkk matching. For example, "Patient.Address.city" can be matched by "Address.city" (Patient omitted). Partial matching and type matching can be combined, for example "Patient.Address.city" can be matched by "Address.String". For "choice" types (those defined in the FHIR spec with the form: field[x]), use two separate components. For example, "deceasedAge.unit" is matched by "Deceased.Age.unit". Supported [types](https://www.hl7.org/fhir/datatypes.html) are: AdministrativeGenderCode, Base64Binary, Boolean, Code, Date, DateTime, Decimal, HumanName, Id, Instant, Integer, LanguageCode, Markdown, Oid, PositiveInt, String, UnsignedInt, Uri, Uuid, Xhtml. The sub-type for HumanName (for example HumanName.given, HumanName.family) can be omitted.',
    }),
  ),
  removeField: Schema.optionalKey(RemoveFieldSchema.annotate({ description: 'Remove the field.' })),
}).annotate({
  description:
    'Specifies the FHIR paths to match and how to handle the de-identification of matching fields.',
})

export type GoogleCloudHealthcareV1beta1DeidentifyFieldMetadata = Schema.Schema.Type<
  typeof GoogleCloudHealthcareV1beta1DeidentifyFieldMetadataSchema
>

export const KeepExtensionsConfigSchema = Schema.Struct({}).annotate({
  description:
    "The behaviour for handling FHIR extensions that aren't otherwise specified for de-identification. If provided, all extensions are preserved during de-identification by default. If unspecified, all extensions are removed during de-identification by default.",
})

export type KeepExtensionsConfig = Schema.Schema.Type<typeof KeepExtensionsConfigSchema>

export const GoogleCloudHealthcareV1beta1DeidentifyOptionsSchema = Schema.Struct({
  characterMaskConfig: Schema.optionalKey(
    CharacterMaskConfigSchema.annotate({
      description: 'Character mask config for `CharacterMaskField` `FieldMetadatas`.',
    }),
  ),
  contextualDeid: Schema.optionalKey(
    ContextualDeidConfigSchema.annotate({ description: 'Configure contextual de-id.' }),
  ),
  cryptoHashConfig: Schema.optionalKey(
    CryptoHashConfigSchema.annotate({
      description: 'Crypo hash config for `CharacterMaskField` `FieldMetadatas`.',
    }),
  ),
  dateShiftConfig: Schema.optionalKey(
    DateShiftConfigSchema.annotate({
      description: 'Date shifting config for `CharacterMaskField` `FieldMetadatas`.',
    }),
  ),
  keepExtensions: Schema.optionalKey(
    KeepExtensionsConfigSchema.annotate({
      description: 'Configure keeping extensions by default.',
    }),
  ),
}).annotate({ description: 'Specifies additional options to apply to the base `profile`.' })

export type GoogleCloudHealthcareV1beta1DeidentifyOptions = Schema.Schema.Type<
  typeof GoogleCloudHealthcareV1beta1DeidentifyOptionsSchema
>

export const FhirFieldConfigSchema = Schema.Struct({
  fieldMetadataList: Schema.optionalKey(
    Schema.Array(GoogleCloudHealthcareV1beta1DeidentifyFieldMetadataSchema).annotate({
      description:
        'Specifies FHIR paths to match and how to transform them. Any field that is not matched by a `FieldMetadata` is passed through to the output dataset unmodified. All extensions will be processed according to `keep_extensions`. If a field can be matched by more than one `FieldMetadata`, the first `FieldMetadata.Action` is applied. Overrides `options` and `profile`.',
    }),
  ),
  options: Schema.optionalKey(
    GoogleCloudHealthcareV1beta1DeidentifyOptionsSchema.annotate({
      description: 'Specifies additional options, overriding the base `profile`.',
    }),
  ),
  profileType: Schema.optionalKey(
    Schema.Literals(['PROFILE_TYPE_UNSPECIFIED', 'KEEP_ALL', 'BASIC', 'CLEAN_ALL']).annotate({
      description: 'Base profile type for handling FHIR fields.',
    }),
  ),
}).annotate({ description: 'Specifies how to handle the de-identification of a FHIR store.' })

export type FhirFieldConfig = Schema.Schema.Type<typeof FhirFieldConfigSchema>

export const FhirOutputSchema = Schema.Struct({
  fhirStore: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Name of the output FHIR store, which must already exist. You must grant the healthcare.fhirResources.update permission on the destination store to your project's **Cloud Healthcare Service Agent** [service account](https://cloud.google.com/healthcare/docs/how-tos/permissions-healthcare-api-gcp-products#the_cloud_healthcare_service_agent). The destination store must set `enable_update_create` to true. The destination store must use FHIR version R4. Writing these resources will consume FHIR operations quota from the project containing the source data. De-identify operation metadata is only generated for DICOM de-identification operations.",
    }),
  ),
}).annotate({ description: 'Details about the FHIR store to write the output to.' })

export type FhirOutput = Schema.Schema.Type<typeof FhirOutputSchema>

export const DeidentifyOperationMetadataSchema = Schema.Struct({
  fhirOutput: Schema.optionalKey(
    FhirOutputSchema.annotate({
      description: 'Details about the FHIR store to write the output to.',
    }),
  ),
}).annotate({ description: 'Details about the work the de-identify operation performed.' })

export type DeidentifyOperationMetadata = Schema.Schema.Type<
  typeof DeidentifyOperationMetadataSchema
>

export const RedactConfigSchema = Schema.Struct({}).annotate({
  description:
    'Define how to redact sensitive values. Default behaviour is erase. For example, "My name is Jane." becomes "My name is ."',
})

export type RedactConfig = Schema.Schema.Type<typeof RedactConfigSchema>

export const ReplaceWithInfoTypeConfigSchema = Schema.Struct({}).annotate({
  description:
    'When using the INSPECT_AND_TRANSFORM action, each match is replaced with the name of the info_type. For example, "My name is Jane" becomes "My name is [PERSON_NAME]." The TRANSFORM action is equivalent to redacting.',
})

export type ReplaceWithInfoTypeConfig = Schema.Schema.Type<typeof ReplaceWithInfoTypeConfigSchema>

export const InfoTypeTransformationSchema = Schema.Struct({
  characterMaskConfig: Schema.optionalKey(
    CharacterMaskConfigSchema.annotate({ description: 'Config for character mask.' }),
  ),
  cryptoHashConfig: Schema.optionalKey(
    CryptoHashConfigSchema.annotate({ description: 'Config for crypto hash.' }),
  ),
  dateShiftConfig: Schema.optionalKey(
    DateShiftConfigSchema.annotate({ description: 'Config for date shift.' }),
  ),
  infoTypes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        '`InfoTypes` to apply this transformation to. If this is not specified, this transformation becomes the default transformation, and is used for any `info_type` that is not specified in another transformation.',
    }),
  ),
  redactConfig: Schema.optionalKey(
    RedactConfigSchema.annotate({ description: 'Config for text redaction.' }),
  ),
  replaceWithInfoTypeConfig: Schema.optionalKey(
    ReplaceWithInfoTypeConfigSchema.annotate({ description: 'Config for replace with InfoType.' }),
  ),
}).annotate({
  description: 'A transformation to apply to text that is identified as a specific info_type.',
})

export type InfoTypeTransformation = Schema.Schema.Type<typeof InfoTypeTransformationSchema>

export const TextConfigSchema = Schema.Struct({
  additionalTransformations: Schema.optionalKey(
    Schema.Array(InfoTypeTransformationSchema).annotate({
      description:
        'Additional transformations to apply to the detected data, overriding `profile`.',
    }),
  ),
  excludeInfoTypes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'InfoTypes to skip transforming, overriding `profile`.',
    }),
  ),
  profileType: Schema.optionalKey(
    Schema.Literals(['PROFILE_TYPE_UNSPECIFIED', 'EMPTY', 'BASIC']).annotate({
      description: 'Base profile type for text transformation.',
    }),
  ),
  transformations: Schema.optionalKey(
    Schema.Array(InfoTypeTransformationSchema).annotate({
      description:
        'The transformations to apply to the detected data. Deprecated. Use `additional_transformations` instead.',
    }),
  ),
}).annotate({ description: 'Configures how to transform sensitive text `InfoTypes`.' })

export type TextConfig = Schema.Schema.Type<typeof TextConfigSchema>

export const DeidentifyConfigSchema = Schema.Struct({
  annotation: Schema.optionalKey(
    AnnotationConfigSchema.annotate({
      description:
        'Configures how annotations, meaning that the location and infoType of sensitive information findings, are created during de-identification. If unspecified, no annotations are created.',
    }),
  ),
  dicom: Schema.optionalKey(
    DicomConfigSchema.annotate({
      description:
        'Configures de-id of application/DICOM content. Deprecated. Use `dicom_tag_config` instead.',
    }),
  ),
  dicomTagConfig: Schema.optionalKey(
    DicomTagConfigSchema.annotate({
      description: 'Configures de-id of application/DICOM content.',
    }),
  ),
  fhir: Schema.optionalKey(
    FhirConfigSchema.annotate({
      description:
        'Configures de-id of application/FHIR content. Deprecated. Use `fhir_field_config` instead.',
    }),
  ),
  fhirFieldConfig: Schema.optionalKey(
    FhirFieldConfigSchema.annotate({
      description: 'Configures de-id of application/FHIR content.',
    }),
  ),
  image: Schema.optionalKey(
    ImageConfigSchema.annotate({
      description:
        'Configures the de-identification of image pixels in the source_dataset. Deprecated. Use `dicom_tag_config.options.clean_image` instead.',
    }),
  ),
  operationMetadata: Schema.optionalKey(
    DeidentifyOperationMetadataSchema.annotate({
      description: 'Details about the work the de-identify operation performed.',
    }),
  ),
  text: Schema.optionalKey(
    TextConfigSchema.annotate({
      description:
        'Configures de-identification of text wherever it is found in the source_dataset.',
    }),
  ),
}).annotate({
  description:
    'Configures de-id options specific to different types of content. Each submessage customizes the handling of an https://tools.ietf.org/html/rfc6838 media type or subtype. Configs are applied in a nested manner at runtime.',
})

export type DeidentifyConfig = Schema.Schema.Type<typeof DeidentifyConfigSchema>

export const DeidentifiedStoreDestinationSchema = Schema.Struct({
  config: Schema.optionalKey(
    DeidentifyConfigSchema.annotate({
      description:
        'The configuration to use when de-identifying resources that are added to this store.',
    }),
  ),
  store: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The full resource name of a Cloud Healthcare FHIR store, for example, `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/fhirStores/{fhir_store_id}`.',
    }),
  ),
}).annotate({ description: 'Contains configuration for streaming de-identified FHIR export.' })

export type DeidentifiedStoreDestination = Schema.Schema.Type<
  typeof DeidentifiedStoreDestinationSchema
>

export const DeidentifyDatasetRequestSchema = Schema.Struct({
  config: Schema.optionalKey(
    DeidentifyConfigSchema.annotate({
      description:
        'Deidentify configuration. Only one of `config` and `gcs_config_uri` can be specified.',
    }),
  ),
  destinationDataset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the dataset resource to create and write the redacted data to. * The destination dataset must not exist. * The destination dataset must be in the same location as the source dataset. De-identifying data across multiple locations is not supported.',
    }),
  ),
  gcsConfigUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Cloud Storage location to read the JSON cloud.healthcare.deidentify.DeidentifyConfig from, overriding the default config. Must be of the form `gs://{bucket_id}/path/to/object`. The Cloud Storage location must grant the Cloud IAM role `roles/storage.objectViewer` to the project's Cloud Healthcare Service Agent service account. Only one of `config` and `gcs_config_uri` can be specified.",
    }),
  ),
}).annotate({ description: 'Redacts identifying information from the specified dataset.' })

export type DeidentifyDatasetRequest = Schema.Schema.Type<typeof DeidentifyDatasetRequestSchema>

export const DicomFilterConfigSchema = Schema.Struct({
  resourcePathsGcsUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Cloud Storage location of the filter configuration file. The `gcs_uri` must be in the format `gs://bucket/path/to/object`. The filter configuration file must contain a list of resource paths separated by newline characters (\\n or \\r\\n). Each resource path must be in the format "/studies/{studyUID}[/series/{seriesUID}[/instances/{instanceUID}]]" The Cloud Healthcare API service account must have the `roles/storage.objectViewer` Cloud IAM role for this Cloud Storage location.',
    }),
  ),
}).annotate({ description: 'Specifies the filter configuration for DICOM resources.' })

export type DicomFilterConfig = Schema.Schema.Type<typeof DicomFilterConfigSchema>

export const DeidentifyDicomStoreRequestSchema = Schema.Struct({
  config: Schema.optionalKey(
    DeidentifyConfigSchema.annotate({
      description:
        'Deidentify configuration. Only one of `config` and `gcs_config_uri` can be specified.',
    }),
  ),
  destinationStore: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the DICOM store to create and write the redacted data to. For example, `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/dicomStores/{dicom_store_id}`. * The destination dataset must exist. * The source dataset and destination dataset must both reside in the same location. De-identifying data across multiple locations is not supported. * The destination DICOM store must not exist. * The caller must have the necessary permissions to create the destination DICOM store.',
    }),
  ),
  filterConfig: Schema.optionalKey(
    DicomFilterConfigSchema.annotate({ description: 'Filter configuration.' }),
  ),
  gcsConfigUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Cloud Storage location to read the JSON cloud.healthcare.deidentify.DeidentifyConfig from, overriding the default config. Must be of the form `gs://{bucket_id}/path/to/object`. The Cloud Storage location must grant the Cloud IAM role `roles/storage.objectViewer` to the project's Cloud Healthcare Service Agent service account. Only one of `config` and `gcs_config_uri` can be specified.",
    }),
  ),
}).annotate({ description: 'Creates a new DICOM store with sensitive information de-identified.' })

export type DeidentifyDicomStoreRequest = Schema.Schema.Type<
  typeof DeidentifyDicomStoreRequestSchema
>

export const ResourcesSchema = Schema.Struct({
  resources: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of resources IDs. For example, "Patient/1234".',
    }),
  ),
}).annotate({ description: 'A list of FHIR resources.' })

export type Resources = Schema.Schema.Type<typeof ResourcesSchema>

export const FhirFilterSchema = Schema.Struct({
  resources: Schema.optionalKey(
    ResourcesSchema.annotate({
      description:
        'List of resources to include in the output. If this list is empty or not specified, all resources are included in the output.',
    }),
  ),
}).annotate({ description: 'Filter configuration.' })

export type FhirFilter = Schema.Schema.Type<typeof FhirFilterSchema>

export const DeidentifyFhirStoreRequestSchema = Schema.Struct({
  config: Schema.optionalKey(
    DeidentifyConfigSchema.annotate({
      description:
        'Deidentify configuration. Only one of `config` and `gcs_config_uri` can be specified.',
    }),
  ),
  destinationStore: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the FHIR store to create and write the redacted data to. For example, `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/fhirStores/{fhir_store_id}`. * The destination dataset must exist. * The source dataset and destination dataset must both reside in the same location. De-identifying data across multiple locations is not supported. * The destination FHIR store must exist. * The caller must have the healthcare.fhirResources.update permission to write to the destination FHIR store.',
    }),
  ),
  gcsConfigUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Cloud Storage location to read the JSON cloud.healthcare.deidentify.DeidentifyConfig from, overriding the default config. Must be of the form `gs://{bucket_id}/path/to/object`. The Cloud Storage location must grant the Cloud IAM role `roles/storage.objectViewer` to the project's Cloud Healthcare Service Agent service account. Only one of `config` and `gcs_config_uri` can be specified.",
    }),
  ),
  resourceFilter: Schema.optionalKey(
    FhirFilterSchema.annotate({
      description:
        'A filter specifying the resources to include in the output. If not specified, all resources are included in the output.',
    }),
  ),
  skipModifiedResources: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, skips resources that are created or modified after the de-identify operation is created.',
    }),
  ),
}).annotate({ description: 'Creates a new FHIR store with sensitive information de-identified.' })

export type DeidentifyFhirStoreRequest = Schema.Schema.Type<typeof DeidentifyFhirStoreRequestSchema>

export const DeidentifySummarySchema = Schema.Struct({}).annotate({
  description: 'Contains a detailed summary of the Deidentify operation.',
})

export type DeidentifySummary = Schema.Schema.Type<typeof DeidentifySummarySchema>

export const NotificationConfigSchema = Schema.Struct({
  pubsubTopic: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The [Pub/Sub](https://cloud.google.com/pubsub/docs/) topic that notifications of changes are published on. Supplied by the client. PubsubMessage.Data contains the resource name. PubsubMessage.MessageId is the ID of this message. It is guaranteed to be unique within the topic. PubsubMessage.PublishTime is the time at which the message was published. Notifications are only sent if the topic is non-empty. [Topic names](https://cloud.google.com/pubsub/docs/overview#names) must be scoped to a project. Cloud Healthcare API service account must have publisher permissions on the given Pub/Sub topic. Not having adequate permissions causes the calls that send notifications to fail. If a notification can't be published to Pub/Sub, errors are logged to Cloud Logging (see [Viewing error logs in Cloud Logging](https://cloud.google.com/healthcare/docs/how-tos/logging)). If the number of errors exceeds a certain rate, some aren't submitted. Note that not all operations trigger notifications, see [Configuring Pub/Sub notifications](https://cloud.google.com/healthcare/docs/how-tos/pubsub) for specific details.",
    }),
  ),
  sendForBulkImport: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether or not to send Pub/Sub notifications on bulk import. Only supported for DICOM imports.',
    }),
  ),
}).annotate({ description: 'Specifies where to send notifications upon changes to a data store.' })

export type NotificationConfig = Schema.Schema.Type<typeof NotificationConfigSchema>

export const GoogleCloudHealthcareV1beta1DicomBigQueryDestinationSchema = Schema.Struct({
  force: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Use `write_disposition` instead. If `write_disposition` is specified, this parameter is ignored. force=false is equivalent to write_disposition=WRITE_EMPTY and force=true is equivalent to write_disposition=WRITE_TRUNCATE.',
    }),
  ),
  tableUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'BigQuery URI to a table, up to 2000 characters long, in the format `bq://projectId.bqDatasetId.tableId`',
    }),
  ),
  writeDisposition: Schema.optionalKey(
    Schema.Literals([
      'WRITE_DISPOSITION_UNSPECIFIED',
      'WRITE_EMPTY',
      'WRITE_TRUNCATE',
      'WRITE_APPEND',
    ]).annotate({
      description:
        'Determines whether the existing table in the destination is to be overwritten or appended to. If a write_disposition is specified, the `force` parameter is ignored.',
    }),
  ),
}).annotate({ description: 'The BigQuery table where the server writes output.' })

export type GoogleCloudHealthcareV1beta1DicomBigQueryDestination = Schema.Schema.Type<
  typeof GoogleCloudHealthcareV1beta1DicomBigQueryDestinationSchema
>

export const GoogleCloudHealthcareV1beta1DicomStreamConfigSchema = Schema.Struct({
  bigqueryDestination: Schema.optionalKey(
    GoogleCloudHealthcareV1beta1DicomBigQueryDestinationSchema.annotate({
      description:
        "Results are appended to this table. The server creates a new table in the given BigQuery dataset if the specified table does not exist. To enable the Cloud Healthcare API to write to your BigQuery table, you must give the Cloud Healthcare API service account the bigquery.dataEditor role. The service account is: `service-{PROJECT_NUMBER}@gcp-sa-healthcare.iam.gserviceaccount.com`. The PROJECT_NUMBER identifies the project that the DICOM store resides in. To get the project number, go to the Cloud Console Dashboard. It is recommended to not have a custom schema in the destination table which could conflict with the schema created by the Cloud Healthcare API. Instance deletions are not applied to the destination table. The destination's table schema will be automatically updated in case a new instance's data is incompatible with the current schema. The schema should not be updated manually as this can cause incompatibilies that cannot be resolved automatically. One resolution in this case is to delete the incompatible table and let the server recreate one, though the newly created table only contains data after the table recreation. BigQuery imposes a 1 MB limit on streaming insert row size, therefore any instance that generates more than 1 MB of BigQuery data will not be streamed. If an instance cannot be streamed to BigQuery, errors will be logged to Cloud Logging (see [Viewing error logs in Cloud Logging](https://cloud.google.com/healthcare/docs/how-tos/logging)).",
    }),
  ),
}).annotate({ description: 'StreamConfig specifies configuration for a streaming DICOM export.' })

export type GoogleCloudHealthcareV1beta1DicomStreamConfig = Schema.Schema.Type<
  typeof GoogleCloudHealthcareV1beta1DicomStreamConfigSchema
>

export const DicomStoreSchema = Schema.Struct({
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'User-supplied key-value pairs used to organize DICOM stores. Label keys must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: \\p{Ll}\\p{Lo}{0,62} Label values are optional, must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} No more than 64 labels can be associated with a given store.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name of the DICOM store, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/dicomStores/{dicom_store_id}`.',
    }),
  ),
  notificationConfig: Schema.optionalKey(
    NotificationConfigSchema.annotate({
      description: 'Notification destination for new DICOM instances. Supplied by the client.',
    }),
  ),
  streamConfigs: Schema.optionalKey(
    Schema.Array(GoogleCloudHealthcareV1beta1DicomStreamConfigSchema).annotate({
      description:
        'A list of streaming configs used to configure the destination of streaming exports for every DICOM instance insertion in this DICOM store. After a new config is added to `stream_configs`, DICOM instance insertions are streamed to the new destination. When a config is removed from `stream_configs`, the server stops streaming to that destination. Each config must contain a unique destination.',
    }),
  ),
}).annotate({ description: 'Represents a DICOM store.' })

export type DicomStore = Schema.Schema.Type<typeof DicomStoreSchema>

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const GoogleCloudHealthcareV1beta1AnnotationBigQueryDestinationSchema = Schema.Struct({
  force: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Use `write_disposition` instead. If `write_disposition` is specified, this parameter is ignored. force=false is equivalent to write_disposition=WRITE_EMPTY and force=true is equivalent to write_disposition=WRITE_TRUNCATE.',
    }),
  ),
  schemaType: Schema.optionalKey(
    Schema.Literals(['SCHEMA_TYPE_UNSPECIFIED', 'SIMPLE']).annotate({
      description: 'Specifies the schema format to export.',
    }),
  ),
  tableUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'BigQuery URI to a table, up to 2000 characters long, must be of the form bq://projectId.bqDatasetId.tableId.',
    }),
  ),
  writeDisposition: Schema.optionalKey(
    Schema.Literals([
      'WRITE_DISPOSITION_UNSPECIFIED',
      'WRITE_EMPTY',
      'WRITE_TRUNCATE',
      'WRITE_APPEND',
    ]).annotate({
      description:
        'Determines if existing data in the destination dataset is overwritten, appended to, or not written if the tables contain data. If a write_disposition is specified, the `force` parameter is ignored.',
    }),
  ),
}).annotate({ description: 'The BigQuery table for export.' })

export type GoogleCloudHealthcareV1beta1AnnotationBigQueryDestination = Schema.Schema.Type<
  typeof GoogleCloudHealthcareV1beta1AnnotationBigQueryDestinationSchema
>

export const FilterListSchema = Schema.Struct({
  infoTypes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'These infoTypes are based on after the `eval_info_type_mapping` and `golden_info_type_mapping`.',
    }),
  ),
}).annotate({ description: 'List of infoTypes to be filtered.' })

export type FilterList = Schema.Schema.Type<typeof FilterListSchema>

export const InfoTypeConfigSchema = Schema.Struct({
  evaluateList: Schema.optionalKey(FilterListSchema),
  ignoreList: Schema.optionalKey(FilterListSchema),
  strictMatching: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If `TRUE`, infoTypes described by `filter` are used for evaluation. Otherwise, infoTypes are not considered for evaluation. For example: * Annotated text: "Toronto is a location" * Finding 1: `{"infoType": "PERSON", "quote": "Toronto", "start": 0, "end": 7}` * Finding 2: `{"infoType": "CITY", "quote": "Toronto", "start": 0, "end": 7}` * Finding 3: `{}` * Ground truth: `{"infoType": "LOCATION", "quote": "Toronto", "start": 0, "end": 7}` When `strict_matching` is `TRUE`: * Finding 1: 1 false positive * Finding 2: 1 false positive * Finding 3: 1 false negative When `strict_matching` is `FALSE`: * Finding 1: 1 true positive * Finding 2: 1 true positive * Finding 3: 1 false negative',
    }),
  ),
}).annotate({
  description:
    'Specifies how to use infoTypes for evaluation. For example, a user might only want to evaluate `PERSON`, `LOCATION`, and `AGE`.',
})

export type InfoTypeConfig = Schema.Schema.Type<typeof InfoTypeConfigSchema>

export const EvaluateAnnotationStoreRequestSchema = Schema.Struct({
  bigqueryDestination: Schema.optionalKey(
    GoogleCloudHealthcareV1beta1AnnotationBigQueryDestinationSchema.annotate({
      description:
        'The BigQuery table where the server writes the output. BigQueryDestination requires the `roles/bigquery.dataEditor` and `roles/bigquery.jobUser` Cloud IAM roles.',
    }),
  ),
  evalInfoTypeMapping: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. InfoType mapping for `eval_store`. Different resources can map to the same infoType. For example, `PERSON_NAME`, `PERSON`, `NAME`, and `HUMAN` are different. To map all of these into a single infoType (such as `PERSON_NAME`), specify the following mapping: ``` info_type_mapping["PERSON"] = "PERSON_NAME" info_type_mapping["NAME"] = "PERSON_NAME" info_type_mapping["HUMAN"] = "PERSON_NAME" ``` Unmentioned infoTypes, such as `DATE`, are treated as identity mapping. For example: ``` info_type_mapping["DATE"] = "DATE" ``` InfoTypes are case-insensitive.',
    }),
  ),
  goldenInfoTypeMapping: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. Similar to `eval_info_type_mapping`, infoType mapping for `golden_store`.',
    }),
  ),
  goldenStore: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Annotation store to use as ground truth, in the format of `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/annotationStores/{annotation_store_id}`.',
    }),
  ),
  infoTypeConfig: Schema.optionalKey(InfoTypeConfigSchema),
}).annotate({
  description: 'Request to evaluate an Annotation store against a ground truth [Annotation store].',
})

export type EvaluateAnnotationStoreRequest = Schema.Schema.Type<
  typeof EvaluateAnnotationStoreRequestSchema
>

export const EvaluateAnnotationStoreResponseSchema = Schema.Struct({}).annotate({
  description:
    'Response for successful Annotation store evaluation operations. This structure is included in the response upon operation completion.',
})

export type EvaluateAnnotationStoreResponse = Schema.Schema.Type<
  typeof EvaluateAnnotationStoreResponseSchema
>

export const EvaluateUserConsentsRequestSchema = Schema.Struct({
  consentList: Schema.optionalKey(
    ConsentListSchema.annotate({
      description:
        'Optional. Specific Consents to evaluate the access request against. These Consents must have the same `user_id` as the User data mappings being evalauted, must exist in the current `consent_store`, and must have a `state` of either `ACTIVE` or `DRAFT`. A maximum of 100 Consents can be provided here. If unspecified, all `ACTIVE` unexpired Consents in the current `consent_store` will be evaluated.',
    }),
  ),
  pageSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. Limit on the number of User data mappings to return in a single response. If not specified, 100 is used. May not be larger than 1000.',
    }),
  ),
  pageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Token to retrieve the next page of results, or empty to get the first page.',
    }),
  ),
  requestAttributes: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Required. The values of request attributes associated with this access request.',
    }),
  ),
  resourceAttributes: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. The values of resource attributes associated with the resources being requested. If no values are specified, then all resources are queried.',
    }),
  ),
  responseView: Schema.optionalKey(
    Schema.Literals(['RESPONSE_VIEW_UNSPECIFIED', 'BASIC', 'FULL']).annotate({
      description:
        'Optional. The view for EvaluateUserConsentsResponse. If unspecified, defaults to `BASIC` and returns `consented` as `TRUE` or `FALSE`.',
    }),
  ),
  userId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. User ID to evaluate consents for.' }),
  ),
}).annotate({
  description:
    "Evaluate a user's Consents for all matching User data mappings. Note: User data mappings are indexed asynchronously, causing slight delays between the time mappings are created or updated and when they are included in EvaluateUserConsents results.",
})

export type EvaluateUserConsentsRequest = Schema.Schema.Type<
  typeof EvaluateUserConsentsRequestSchema
>

export const ResultSchema = Schema.Struct({
  consentDetails: Schema.optionalKey(
    Schema.Record(Schema.String, ConsentEvaluationSchema).annotate({
      description: 'The resource names of all evaluated Consents mapped to their evaluation.',
    }),
  ),
  consented: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the resource is consented for the given use.',
    }),
  ),
  dataId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique identifier of the evaluated resource.' }),
  ),
}).annotate({ description: 'The consent evaluation result for a single `data_id`.' })

export type Result = Schema.Schema.Type<typeof ResultSchema>

export const EvaluateUserConsentsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list. This token is valid for 72 hours after it is created.',
    }),
  ),
  results: Schema.optionalKey(
    Schema.Array(ResultSchema).annotate({
      description: 'The consent evaluation result for each `data_id`.',
    }),
  ),
})

export type EvaluateUserConsentsResponse = Schema.Schema.Type<
  typeof EvaluateUserConsentsResponseSchema
>

export const GoogleCloudHealthcareV1beta1AnnotationGcsDestinationSchema = Schema.Struct({
  uriPrefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Cloud Storage destination to export to. URI for a Cloud Storage directory where the server writes result files, in the format `gs://{bucket-id}/{path/to/destination/dir}`. If there is no trailing slash, the service appends one when composing the object path. The user is responsible for creating the Cloud Storage bucket referenced in `uri_prefix`.',
    }),
  ),
}).annotate({ description: 'The Cloud Storage location for export.' })

export type GoogleCloudHealthcareV1beta1AnnotationGcsDestination = Schema.Schema.Type<
  typeof GoogleCloudHealthcareV1beta1AnnotationGcsDestinationSchema
>

export const ExportAnnotationsRequestSchema = Schema.Struct({
  bigqueryDestination: Schema.optionalKey(
    GoogleCloudHealthcareV1beta1AnnotationBigQueryDestinationSchema.annotate({
      description:
        'The BigQuery output destination, which requires two IAM roles: `roles/bigquery.dataEditor` and `roles/bigquery.jobUser`.',
    }),
  ),
  gcsDestination: Schema.optionalKey(
    GoogleCloudHealthcareV1beta1AnnotationGcsDestinationSchema.annotate({
      description:
        'The Cloud Storage destination, which requires the `roles/storage.objectAdmin` Cloud IAM role.',
    }),
  ),
}).annotate({
  description:
    'Request to export Annotations. The export operation is not atomic. If a failure occurs, any annotations already exported are not removed.',
})

export type ExportAnnotationsRequest = Schema.Schema.Type<typeof ExportAnnotationsRequestSchema>

export const ExportAnnotationsResponseSchema = Schema.Struct({}).annotate({
  description:
    'Response for successful annotation export operations. This structure is included in response upon operation completion.',
})

export type ExportAnnotationsResponse = Schema.Schema.Type<typeof ExportAnnotationsResponseSchema>

export const GoogleCloudHealthcareV1beta1DicomGcsDestinationSchema = Schema.Struct({
  mimeType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'MIME types supported by DICOM spec. Each file is written in the following format: `.../{study_id}/{series_id}/{instance_id}[/{frame_number}].{extension}` The frame_number component exists only for multi-frame instances. Supported MIME types are consistent with supported formats in DICOMweb: https://cloud.google.com/healthcare/docs/dicom#retrieve_transaction. Specifically, the following are supported: - application/dicom; transfer-syntax=1.2.840.10008.1.2.1 (uncompressed DICOM) - application/dicom; transfer-syntax=1.2.840.10008.1.2.4.50 (DICOM with embedded JPEG Baseline) - application/dicom; transfer-syntax=1.2.840.10008.1.2.4.90 (DICOM with embedded JPEG 2000 Lossless Only) - application/dicom; transfer-syntax=1.2.840.10008.1.2.4.91 (DICOM with embedded JPEG 2000)h - application/dicom; transfer-syntax=* (DICOM with no transcoding) - application/octet-stream; transfer-syntax=1.2.840.10008.1.2.1 (raw uncompressed PixelData) - application/octet-stream; transfer-syntax=* (raw PixelData in whatever format it was uploaded in) - image/jpeg; transfer-syntax=1.2.840.10008.1.2.4.50 (Consumer JPEG) - image/png The following extensions are used for output files: - application/dicom -> .dcm - image/jpeg -> .jpg - image/png -> .png - application/octet-stream -> no extension If unspecified, the instances are exported in the original DICOM format they were uploaded in.',
    }),
  ),
  uriPrefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Cloud Storage destination to export to. URI for a Cloud Storage directory where the server writes the result files, in the format `gs://{bucket-id}/{path/to/destination/dir}`). If there is no trailing slash, the service appends one when composing the object path. The user is responsible for creating the Cloud Storage bucket referenced in `uri_prefix`.',
    }),
  ),
}).annotate({
  description:
    'The Cloud Storage location where the server writes the output and the export configuration.',
})

export type GoogleCloudHealthcareV1beta1DicomGcsDestination = Schema.Schema.Type<
  typeof GoogleCloudHealthcareV1beta1DicomGcsDestinationSchema
>

export const ExportDicomDataRequestSchema = Schema.Struct({
  bigqueryDestination: Schema.optionalKey(
    GoogleCloudHealthcareV1beta1DicomBigQueryDestinationSchema.annotate({
      description:
        "The BigQuery output destination. You can only export to a BigQuery dataset that's in the same project as the DICOM store you're exporting from. The Cloud Healthcare Service Agent requires two IAM roles on the BigQuery location: `roles/bigquery.dataEditor` and `roles/bigquery.jobUser`.",
    }),
  ),
  filterConfig: Schema.optionalKey(
    DicomFilterConfigSchema.annotate({ description: 'Specifies the filter configuration.' }),
  ),
  gcsDestination: Schema.optionalKey(
    GoogleCloudHealthcareV1beta1DicomGcsDestinationSchema.annotate({
      description:
        'The Cloud Storage output destination. The Cloud Healthcare Service Agent requires the `roles/storage.objectAdmin` Cloud IAM roles on the Cloud Storage location.',
    }),
  ),
}).annotate({
  description:
    'Exports data from the specified DICOM store. If a given resource, such as a DICOM object with the same SOPInstance UID, already exists in the output, it is overwritten with the version in the source dataset. Exported DICOM data persists when the DICOM store from which it was exported is deleted.',
})

export type ExportDicomDataRequest = Schema.Schema.Type<typeof ExportDicomDataRequestSchema>

export const ExportDicomDataResponseSchema = Schema.Struct({}).annotate({
  description: 'Returns additional information in regards to a completed DICOM store export.',
})

export type ExportDicomDataResponse = Schema.Schema.Type<typeof ExportDicomDataResponseSchema>

export const GcsDestinationSchema = Schema.Struct({
  contentStructure: Schema.optionalKey(
    Schema.Literals(['CONTENT_STRUCTURE_UNSPECIFIED', 'MESSAGE_JSON']).annotate({
      description: 'The format of the exported HL7v2 message files.',
    }),
  ),
  messageView: Schema.optionalKey(
    Schema.Literals([
      'MESSAGE_VIEW_UNSPECIFIED',
      'RAW_ONLY',
      'PARSED_ONLY',
      'FULL',
      'SCHEMATIZED_ONLY',
      'BASIC',
    ]).annotate({
      description:
        'Specifies the parts of the Message resource to include in the export. If not specified, FULL is used.',
    }),
  ),
  uriPrefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'URI of an existing Cloud Storage directory where the server writes result files, in the format `gs://{bucket-id}/{path/to/destination/dir}`. If there is no trailing slash, the service appends one when composing the object path.',
    }),
  ),
}).annotate({
  description:
    'The Cloud Storage output destination. The Cloud Healthcare Service Agent requires the `roles/storage.objectAdmin` Cloud IAM roles on the Cloud Storage location.',
})

export type GcsDestination = Schema.Schema.Type<typeof GcsDestinationSchema>

export const ExportMessagesRequestSchema = Schema.Struct({
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The end of the range in `send_time` (MSH.7, https://www.hl7.org/documentcenter/public_temp_2E58C1F9-1C23-BA17-0C6126475344DA9D/wg/conf/HL7MSH.htm) to process. If not specified, the time when the export is scheduled is used. This value has to come after the `start_time` defined below. Only messages whose `send_time` lies in the range `start_time` (inclusive) to `end_time` (exclusive) are exported.',
    }),
  ),
  gcsDestination: Schema.optionalKey(
    GcsDestinationSchema.annotate({ description: 'Exports to a Cloud Storage destination.' }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The start of the range in `send_time` (MSH.7, https://www.hl7.org/documentcenter/public_temp_2E58C1F9-1C23-BA17-0C6126475344DA9D/wg/conf/HL7MSH.htm) to process. If not specified, the UNIX epoch (1970-01-01T00:00:00Z) is used. This value has to come before the `end_time` defined below. Only messages whose `send_time` lies in the range `start_time` (inclusive) to `end_time` (exclusive) are exported.',
    }),
  ),
}).annotate({ description: 'Request to schedule an export.' })

export type ExportMessagesRequest = Schema.Schema.Type<typeof ExportMessagesRequestSchema>

export const ExportMessagesResponseSchema = Schema.Struct({}).annotate({
  description:
    'Final response for the export operation. This structure is included in the response to describe the detailed outcome.',
})

export type ExportMessagesResponse = Schema.Schema.Type<typeof ExportMessagesResponseSchema>

export const TimePartitioningSchema = Schema.Struct({
  expirationMs: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Number of milliseconds for which to keep the storage for a partition.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['PARTITION_TYPE_UNSPECIFIED', 'HOUR', 'DAY', 'MONTH', 'YEAR']).annotate({
      description: 'Type of partitioning.',
    }),
  ),
}).annotate({ description: 'Configuration for FHIR BigQuery time-partitioned tables.' })

export type TimePartitioning = Schema.Schema.Type<typeof TimePartitioningSchema>

export const SchemaConfigSchema = Schema.Struct({
  lastUpdatedPartitionConfig: Schema.optionalKey(
    TimePartitioningSchema.annotate({
      description:
        "The configuration for exported BigQuery tables to be partitioned by FHIR resource's last updated time column.",
    }),
  ),
  recursiveStructureDepth: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The depth for all recursive structures in the output analytics schema. For example, `concept` in the CodeSystem resource is a recursive structure; when the depth is 2, the CodeSystem table will have a column called `concept.concept` but not `concept.concept.concept`. If not specified or set to 0, the server will use the default value 2. The maximum depth allowed is 5.',
    }),
  ),
  schemaType: Schema.optionalKey(
    Schema.Literals(['SCHEMA_TYPE_UNSPECIFIED', 'LOSSLESS', 'ANALYTICS', 'ANALYTICS_V2']).annotate({
      description: 'Specifies the output schema type. Schema type is required.',
    }),
  ),
}).annotate({
  description:
    'Configuration for the FHIR BigQuery schema. Determines how the server generates the schema.',
})

export type SchemaConfig = Schema.Schema.Type<typeof SchemaConfigSchema>

export const GoogleCloudHealthcareV1beta1FhirBigQueryDestinationSchema = Schema.Struct({
  datasetUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'BigQuery URI to an existing dataset, up to 2000 characters long, in the format `bq://projectId.bqDatasetId`.',
    }),
  ),
  force: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Use `write_disposition` instead. If `write_disposition` is specified, this parameter is ignored. force=false is equivalent to write_disposition=WRITE_EMPTY and force=true is equivalent to write_disposition=WRITE_TRUNCATE.',
    }),
  ),
  schemaConfig: Schema.optionalKey(
    SchemaConfigSchema.annotate({
      description: 'The configuration for the exported BigQuery schema.',
    }),
  ),
  writeDisposition: Schema.optionalKey(
    Schema.Literals([
      'WRITE_DISPOSITION_UNSPECIFIED',
      'WRITE_EMPTY',
      'WRITE_TRUNCATE',
      'WRITE_APPEND',
    ]).annotate({
      description:
        'Determines if existing data in the destination dataset is overwritten, appended to, or not written if the tables contain data. If a write_disposition is specified, the `force` parameter is ignored.',
    }),
  ),
}).annotate({ description: 'The configuration for exporting to BigQuery.' })

export type GoogleCloudHealthcareV1beta1FhirBigQueryDestination = Schema.Schema.Type<
  typeof GoogleCloudHealthcareV1beta1FhirBigQueryDestinationSchema
>

export const GoogleCloudHealthcareV1beta1FhirGcsDestinationSchema = Schema.Struct({
  uriPrefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'URI for a Cloud Storage directory where result files should be written (in the format `gs://{bucket-id}/{path/to/destination/dir}`). If there is no trailing slash, the service appends one when composing the object path. The Cloud Storage bucket referenced in `uri_prefix` must exist or an error occurs.',
    }),
  ),
}).annotate({ description: 'The configuration for exporting to Cloud Storage.' })

export type GoogleCloudHealthcareV1beta1FhirGcsDestination = Schema.Schema.Type<
  typeof GoogleCloudHealthcareV1beta1FhirGcsDestinationSchema
>

export const ExportResourcesRequestSchema = Schema.Struct({
  _since: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If provided, only resources updated after this time are exported. The time uses the format YYYY-MM-DDThh:mm:ss.sss+zz:zz. For example, `2015-02-07T13:28:17.239+02:00` or `2017-01-01T00:00:00Z`. The time must be specified to the second and include a time zone.',
    }),
  ),
  _type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'String of comma-delimited FHIR resource types. If provided, only resources of the specified resource type(s) are exported.',
    }),
  ),
  bigqueryDestination: Schema.optionalKey(
    GoogleCloudHealthcareV1beta1FhirBigQueryDestinationSchema.annotate({
      description:
        'The BigQuery output destination. The Cloud Healthcare Service Agent requires two IAM roles on the BigQuery location: `roles/bigquery.dataEditor` and `roles/bigquery.jobUser`. The output is one BigQuery table per resource type. Unlike when setting `BigQueryDestination` for `StreamConfig`, `ExportResources` does not create BigQuery views.',
    }),
  ),
  gcsDestination: Schema.optionalKey(
    GoogleCloudHealthcareV1beta1FhirGcsDestinationSchema.annotate({
      description:
        'The Cloud Storage output destination. The Cloud Healthcare Service Agent requires the `roles/storage.objectAdmin` Cloud IAM roles on the Cloud Storage location. The exported outputs are organized by FHIR resource types. The server creates one object per resource type. Each object contains newline delimited JSON, and each line is a FHIR resource.',
    }),
  ),
}).annotate({ description: 'Request to export resources.' })

export type ExportResourcesRequest = Schema.Schema.Type<typeof ExportResourcesRequestSchema>

export const FhirNotificationConfigSchema = Schema.Struct({
  pubsubTopic: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The [Pub/Sub](https://cloud.google.com/pubsub/docs/) topic that notifications of changes are published on. Supplied by the client. The notification is a `PubsubMessage` with the following fields: * `PubsubMessage.Data` contains the resource name. * `PubsubMessage.MessageId` is the ID of this notification. It is guaranteed to be unique within the topic. * `PubsubMessage.PublishTime` is the time when the message was published. Note that notifications are only sent if the topic is non-empty. [Topic names](https://cloud.google.com/pubsub/docs/overview#names) must be scoped to a project. The Cloud Healthcare API service account, service-@gcp-sa-healthcare.iam.gserviceaccount.com, must have publisher permissions on the given Pub/Sub topic. Not having adequate permissions causes the calls that send notifications to fail (https://cloud.google.com/healthcare-api/docs/permissions-healthcare-api-gcp-products#dicom_fhir_and_hl7v2_store_cloud_pubsub_permissions). If a notification can't be published to Pub/Sub, errors are logged to Cloud Logging. For more information, see [Viewing error logs in Cloud Logging](https://cloud.google.com/healthcare-api/docs/how-tos/logging).",
    }),
  ),
  sendFullResource: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to send full FHIR resource to this Pub/Sub topic for Create and Update operation. Note that setting this to true does not guarantee that all resources will be sent in the format of full FHIR resource. When a resource change is too large or during heavy traffic, only the resource name will be sent. Clients should always check the "payloadType" label from a Pub/Sub message to determine whether it needs to fetch the full resource as a separate operation.',
    }),
  ),
}).annotate({ description: 'Contains the configuration for FHIR notifications.' })

export type FhirNotificationConfig = Schema.Schema.Type<typeof FhirNotificationConfigSchema>

export const SearchParameterSchema = Schema.Struct({
  canonicalUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The canonical url of the search parameter resource.' }),
  ),
  parameter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The versioned name of the search parameter resource. The format is projects/{project-id}/locations/{location}/datasets/{dataset-id}/fhirStores/{fhirStore-id}/fhir/SearchParameter/{resource-id}/_history/{version-id} For fhir stores with disable_resource_versioning=true, the format is projects/{project-id}/locations/{location}/datasets/{dataset-id}/fhirStores/{fhirStore-id}/fhir/SearchParameter/{resource-id}/',
    }),
  ),
}).annotate({ description: 'Contains the versioned name and the URL for one SearchParameter.' })

export type SearchParameter = Schema.Schema.Type<typeof SearchParameterSchema>

export const SearchConfigSchema = Schema.Struct({
  searchParameters: Schema.optionalKey(
    Schema.Array(SearchParameterSchema).annotate({
      description:
        'A list of search parameters in this FHIR store that are used to configure this FHIR store.',
    }),
  ),
}).annotate({ description: 'Contains the configuration for FHIR search.' })

export type SearchConfig = Schema.Schema.Type<typeof SearchConfigSchema>

export const StreamConfigSchema = Schema.Struct({
  bigqueryDestination: Schema.optionalKey(
    GoogleCloudHealthcareV1beta1FhirBigQueryDestinationSchema.annotate({
      description:
        'The destination BigQuery structure that contains both the dataset location and corresponding schema config. The output is organized in one table per resource type. The server reuses the existing tables (if any) that are named after the resource types, e.g. "Patient", "Observation". When there is no existing table for a given resource type, the server attempts to create one. When a table schema doesn\'t align with the schema config, either because of existing incompatible schema or out of band incompatible modification, the server does not stream in new data. One resolution in this case is to delete the incompatible table and let the server recreate one, though the newly created table only contains data after the table recreation. BigQuery imposes a 1 MB limit on streaming insert row size, therefore any resource mutation that generates more than 1 MB of BigQuery data will not be streamed. Results are written to BigQuery tables according to the parameters in BigQueryDestination.WriteDisposition. Different versions of the same resource are distinguishable by the meta.versionId and meta.lastUpdated columns. The operation (CREATE/UPDATE/DELETE) that results in the new version is recorded in the meta.tag. The tables contain all historical resource versions since streaming was enabled. For query convenience, the server also creates one view per table of the same name containing only the current resource version. The streamed data in the BigQuery dataset is not guaranteed to be completely unique. The combination of the id and meta.versionId columns should ideally identify a single unique row. But in rare cases, duplicates may exist. At query time, users may use the SQL select statement to keep only one of the duplicate rows given an id and meta.versionId pair. Alternatively, the server created view mentioned above also filters out duplicates. If a resource mutation cannot be streamed to BigQuery, errors will be logged to Cloud Logging (see [Viewing error logs in Cloud Logging](https://cloud.google.com/healthcare/docs/how-tos/logging)).',
    }),
  ),
  deidentifiedStoreDestination: Schema.optionalKey(
    DeidentifiedStoreDestinationSchema.annotate({
      description:
        "The destination FHIR store for de-identified resources. After this field is added, all subsequent creates/updates/patches to the source store will be de-identified using the provided configuration and applied to the destination store. Importing resources to the source store will not trigger the streaming. If the source store already contains resources when this option is enabled, those resources will not be copied to the destination store unless they are subsequently updated. This may result in invalid references in the destination store. Before adding this config, you must grant the healthcare.fhirResources.update permission on the destination store to your project's **Cloud Healthcare Service Agent** [service account](https://cloud.google.com/healthcare/docs/how-tos/permissions-healthcare-api-gcp-products#the_cloud_healthcare_service_agent). The destination store must set enable_update_create to true. The destination store must have disable_referential_integrity set to true. If a resource cannot be de-identified, errors will be logged to Cloud Logging (see [Viewing error logs in Cloud Logging](https://cloud.google.com/healthcare/docs/how-tos/logging)).",
    }),
  ),
  resourceTypes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Supply a FHIR resource type (such as "Patient" or "Observation"). See https://www.hl7.org/fhir/valueset-resource-types.html for a list of all FHIR resource types. The server treats an empty list as an intent to stream all the supported resource types in this FHIR store.',
    }),
  ),
}).annotate({ description: 'Contains configuration for streaming FHIR export.' })

export type StreamConfig = Schema.Schema.Type<typeof StreamConfigSchema>

export const ValidationConfigSchema = Schema.Struct({
  disableFhirpathValidation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to disable FHIRPath validation for incoming resources. Set this to true to disable checking incoming resources for conformance against FHIRPath requirement defined in the FHIR specification. This property only affects resource types that do not have profiles configured for them, any rules in enabled implementation guides will still be enforced.',
    }),
  ),
  disableProfileValidation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to disable profile validation for this FHIR store. Set this to true to disable checking incoming resources for conformance against StructureDefinitions in this FHIR store.',
    }),
  ),
  disableReferenceTypeValidation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to disable reference type validation for incoming resources. Set this to true to disable checking incoming resources for conformance against reference type requirement defined in the FHIR specification. This property only affects resource types that do not have profiles configured for them, any rules in enabled implementation guides will still be enforced.',
    }),
  ),
  disableRequiredFieldValidation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to disable required fields validation for incoming resources. Set this to true to disable checking incoming resources for conformance against required fields requirement defined in the FHIR specification. This property only affects resource types that do not have profiles configured for them, any rules in enabled implementation guides will still be enforced.',
    }),
  ),
  enabledImplementationGuides: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of ImplementationGuide URLs in this FHIR store that are used to configure the profiles to use for validation. For example, to use the US Core profiles for validation, set `enabled_implementation_guides` to `["http://hl7.org/fhir/us/core/ImplementationGuide/ig"]`. If `enabled_implementation_guides` is empty or omitted, then incoming resources are only required to conform to the base FHIR profiles. Otherwise, a resource must conform to at least one profile listed in the `global` property of one of the enabled ImplementationGuides. The Cloud Healthcare API does not currently enforce all of the rules in a StructureDefinition. The following rules are supported: - min/max - minValue/maxValue - maxLength - type - fixed[x] - pattern[x] on simple types - slicing, when using "value" as the discriminator type When a URL cannot be resolved (for example, in a type assertion), the server does not return an error.',
    }),
  ),
}).annotate({ description: 'Contains the configuration for FHIR profiles and validation.' })

export type ValidationConfig = Schema.Schema.Type<typeof ValidationConfigSchema>

export const FhirStoreSchema = Schema.Struct({
  complexDataTypeReferenceParsing: Schema.optionalKey(
    Schema.Literals([
      'COMPLEX_DATA_TYPE_REFERENCE_PARSING_UNSPECIFIED',
      'DISABLED',
      'ENABLED',
    ]).annotate({
      description:
        'Enable parsing of references within complex FHIR data types such as Extensions. If this value is set to ENABLED, then features like referential integrity and Bundle reference rewriting apply to all references. If this flag has not been specified the behavior of the FHIR store will not change, references in complex data types will not be parsed. New stores will have this value set to ENABLED after a notification period. Warning: turning on this flag causes processing existing resources to fail if they contain references to non-existent resources.',
    }),
  ),
  defaultSearchHandlingStrict: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, overrides the default search behavior for this FHIR store to `handling=strict` which returns an error for unrecognized search parameters. If false, uses the FHIR specification default `handling=lenient` which ignores unrecognized search parameters. The handling can always be changed from the default on an individual API call by setting the HTTP header `Prefer: handling=strict` or `Prefer: handling=lenient`.',
    }),
  ),
  disableReferentialIntegrity: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Immutable. Whether to disable referential integrity in this FHIR store. This field is immutable after FHIR store creation. The default value is false, meaning that the API enforces referential integrity and fails the requests that result in inconsistent state in the FHIR store. When this field is set to true, the API skips referential integrity checks. Consequently, operations that rely on references, such as GetPatientEverything, do not return all the results if broken references exist.',
    }),
  ),
  disableResourceVersioning: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Immutable. Whether to disable resource versioning for this FHIR store. This field can not be changed after the creation of FHIR store. If set to false, which is the default behavior, all write operations cause historical versions to be recorded automatically. The historical versions can be fetched through the history APIs, but cannot be updated. If set to true, no historical versions are kept. The server sends errors for attempts to read the historical versions.',
    }),
  ),
  enableUpdateCreate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether this FHIR store has the [updateCreate capability](https://www.hl7.org/fhir/capabilitystatement-definitions.html#CapabilityStatement.rest.resource.updateCreate). This determines if the client can use an Update operation to create a new resource with a client-specified ID. If false, all IDs are server-assigned through the Create operation and attempts to update a non-existent resource return errors. It is strongly advised not to include or encode any sensitive data such as patient identifiers in client-specified resource IDs. Those IDs are part of the FHIR resource path recorded in Cloud audit logs and Pub/Sub notifications. Those IDs can also be contained in reference fields within other resources.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'User-supplied key-value pairs used to organize FHIR stores. Label keys must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: \\p{Ll}\\p{Lo}{0,62} Label values are optional, must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} No more than 64 labels can be associated with a given store.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Resource name of the FHIR store, of the form `projects/{project_id}/datasets/{dataset_id}/fhirStores/{fhir_store_id}`.',
    }),
  ),
  notificationConfig: Schema.optionalKey(
    NotificationConfigSchema.annotate({
      description:
        'If non-empty, publish all resource modifications of this FHIR store to this destination. The Pub/Sub message attributes contain a map with a string describing the action that has triggered the notification. For example, "action":"CreateResource". Deprecated. Use `notification_configs` instead.',
    }),
  ),
  notificationConfigs: Schema.optionalKey(
    Schema.Array(FhirNotificationConfigSchema).annotate({
      description:
        'Specifies where and whether to send notifications upon changes to a Fhir store.',
    }),
  ),
  searchConfig: Schema.optionalKey(
    SearchConfigSchema.annotate({
      description: 'Configuration for how FHIR resources can be searched.',
    }),
  ),
  streamConfigs: Schema.optionalKey(
    Schema.Array(StreamConfigSchema).annotate({
      description:
        "A list of streaming configs that configure the destinations of streaming export for every resource mutation in this FHIR store. Each store is allowed to have up to 10 streaming configs. After a new config is added, the next resource mutation is streamed to the new location in addition to the existing ones. When a location is removed from the list, the server stops streaming to that location. Before adding a new config, you must add the required [`bigquery.dataEditor`](https://cloud.google.com/bigquery/docs/access-control#bigquery.dataEditor) role to your project's **Cloud Healthcare Service Agent** [service account](https://cloud.google.com/iam/docs/service-accounts). Some lag (typically on the order of dozens of seconds) is expected before the results show up in the streaming destination.",
    }),
  ),
  validationConfig: Schema.optionalKey(
    ValidationConfigSchema.annotate({
      description:
        'Configuration for how to validate incoming FHIR resources against configured profiles.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.Literals(['VERSION_UNSPECIFIED', 'DSTU2', 'STU3', 'R4']).annotate({
      description:
        'Immutable. The FHIR specification version that this FHIR store supports natively. This field is immutable after store creation. Requests are rejected if they contain FHIR resources of a different version. Version is required for every FHIR store.',
    }),
  ),
}).annotate({ description: 'Represents a FHIR store.' })

export type FhirStore = Schema.Schema.Type<typeof FhirStoreSchema>

export const FhirStoreMetricSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The total count of FHIR resources in the store of this resource type.',
    }),
  ),
  resourceType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The FHIR resource type this metric applies to.' }),
  ),
  structuredStorageSizeBytes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The total amount of structured storage used by FHIR resources of this resource type in the store.',
    }),
  ),
}).annotate({
  description: 'Count of resources and total storage size by type for a given FHIR store.',
})

export type FhirStoreMetric = Schema.Schema.Type<typeof FhirStoreMetricSchema>

export const FhirStoreMetricsSchema = Schema.Struct({
  metrics: Schema.optionalKey(
    Schema.Array(FhirStoreMetricSchema).annotate({
      description: 'List of FhirStoreMetric by resource type.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the FHIR store to get metrics for, in the format `projects/{project_id}/datasets/{dataset_id}/fhirStores/{fhir_store_id}`.',
    }),
  ),
}).annotate({ description: 'List of metrics for a given FHIR store.' })

export type FhirStoreMetrics = Schema.Schema.Type<typeof FhirStoreMetricsSchema>

export const FieldSchema = Schema.Struct({
  maxOccurs: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum number of times this field can be repeated. 0 or -1 means unbounded.',
    }),
  ),
  minOccurs: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The minimum number of times this field must be present/repeated.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the field. For example, "PID-1" or just "1".',
    }),
  ),
  table: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The HL7v2 table this field refers to. For example, PID-15 (Patient\'s Primary Language) usually refers to table "0296".',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of this field. A Type with this name must be defined in an Hl7TypesConfig.',
    }),
  ),
}).annotate({ description: 'A (sub) field of a type.' })

export type Field = Schema.Schema.Type<typeof FieldSchema>

export const GcsSourceSchema = Schema.Struct({
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Points to a Cloud Storage URI containing file(s) to import. The URI must be in the following format: `gs://{bucket_id}/{object_id}`. The URI can include wildcards in `object_id` and thus identify multiple files. Supported wildcards: * `*` to match 0 or more non-separator characters * `**` to match 0 or more characters (including separators). Must be used at the end of a path and with no other wildcards in the path. Can also be used with a file extension (such as .ndjson), which imports all files with the extension in the specified directory and its sub-directories. For example, `gs://my-bucket/my-directory/**.ndjson` imports all files with `.ndjson` extensions in `my-directory/` and its sub-directories. * `?` to match 1 character Files matching the wildcard are expected to contain content only, no metadata.',
    }),
  ),
}).annotate({ description: 'Specifies the configuration for importing data from Cloud Storage.' })

export type GcsSource = Schema.Schema.Type<typeof GcsSourceSchema>

export const GoogleCloudHealthcareV1beta1AnnotationGcsSourceSchema = Schema.Struct({
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Points to a Cloud Storage URI containing file(s) with content only. The URI must be in the following format: `gs://{bucket_id}/{object_id}`. The URI can include wildcards in `object_id` and thus identify multiple files. Supported wildcards: '*' to match 0 or more non-separator characters '**' to match 0 or more characters (including separators). Must be used at the end of a path and with no other wildcards in the path. Can also be used with a file extension (such as .dcm), which imports all files with the extension in the specified directory and its sub-directories. For example, `gs://my-bucket/my-directory/**.json` imports all files with .json extensions in `my-directory/` and its sub-directories. '?' to match 1 character All other URI formats are invalid. Files matching the wildcard are expected to contain content only, no metadata.",
    }),
  ),
}).annotate({ description: 'Specifies the configuration for importing data from Cloud Storage.' })

export type GoogleCloudHealthcareV1beta1AnnotationGcsSource = Schema.Schema.Type<
  typeof GoogleCloudHealthcareV1beta1AnnotationGcsSourceSchema
>

export const GoogleCloudHealthcareV1beta1ConsentGcsDestinationSchema = Schema.Struct({
  uriPrefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'URI for a Cloud Storage directory where the server writes result files, in the format `gs://{bucket-id}/{path/to/destination/dir}`. If there is no trailing slash, the service appends one when composing the object path. The user is responsible for creating the Cloud Storage bucket and directory referenced in `uri_prefix`.',
    }),
  ),
}).annotate({ description: 'The Cloud Storage location for export.' })

export type GoogleCloudHealthcareV1beta1ConsentGcsDestination = Schema.Schema.Type<
  typeof GoogleCloudHealthcareV1beta1ConsentGcsDestinationSchema
>

export const GoogleCloudHealthcareV1beta1DeidentifyDeidentifyDicomStoreSummarySchema =
  Schema.Struct({}).annotate({
    description: 'Contains a summary of the DeidentifyDicomStore operation.',
  })

export type GoogleCloudHealthcareV1beta1DeidentifyDeidentifyDicomStoreSummary = Schema.Schema.Type<
  typeof GoogleCloudHealthcareV1beta1DeidentifyDeidentifyDicomStoreSummarySchema
>

export const GoogleCloudHealthcareV1beta1DeidentifyDeidentifyFhirStoreSummarySchema = Schema.Struct(
  {},
).annotate({ description: 'Contains a summary of the DeidentifyFhirStore operation.' })

export type GoogleCloudHealthcareV1beta1DeidentifyDeidentifyFhirStoreSummary = Schema.Schema.Type<
  typeof GoogleCloudHealthcareV1beta1DeidentifyDeidentifyFhirStoreSummarySchema
>

export const GoogleCloudHealthcareV1beta1DicomGcsSourceSchema = Schema.Struct({
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Points to a Cloud Storage URI containing file(s) with content only. The URI must be in the following format: `gs://{bucket_id}/{object_id}`. The URI can include wildcards in `object_id` and thus identify multiple files. Supported wildcards: * '*' to match 0 or more non-separator characters * '**' to match 0 or more characters (including separators). Must be used at the end of a path and with no other wildcards in the path. Can also be used with a file extension (such as .dcm), which imports all files with the extension in the specified directory and its sub-directories. For example, `gs://my-bucket/my-directory/**.dcm` imports all files with .dcm extensions in `my-directory/` and its sub-directories. * '?' to match 1 character. All other URI formats are invalid. Files matching the wildcard are expected to contain content only, no metadata.",
    }),
  ),
}).annotate({ description: 'Specifies the configuration for importing data from Cloud Storage.' })

export type GoogleCloudHealthcareV1beta1DicomGcsSource = Schema.Schema.Type<
  typeof GoogleCloudHealthcareV1beta1DicomGcsSourceSchema
>

export const GoogleCloudHealthcareV1beta1FhirExportResourcesResponseSchema = Schema.Struct(
  {},
).annotate({
  description:
    'Response when all resources export successfully. This structure is included in the response to describe the detailed outcome after the operation finishes successfully.',
})

export type GoogleCloudHealthcareV1beta1FhirExportResourcesResponse = Schema.Schema.Type<
  typeof GoogleCloudHealthcareV1beta1FhirExportResourcesResponseSchema
>

export const GoogleCloudHealthcareV1beta1FhirGcsSourceSchema = Schema.Struct({
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Points to a Cloud Storage URI containing file(s) to import. The URI must be in the following format: `gs://{bucket_id}/{object_id}`. The URI can include wildcards in `object_id` and thus identify multiple files. Supported wildcards: * `*` to match 0 or more non-separator characters * `**` to match 0 or more characters (including separators). Must be used at the end of a path and with no other wildcards in the path. Can also be used with a file extension (such as .ndjson), which imports all files with the extension in the specified directory and its sub-directories. For example, `gs://my-bucket/my-directory/**.ndjson` imports all files with `.ndjson` extensions in `my-directory/` and its sub-directories. * `?` to match 1 character Files matching the wildcard are expected to contain content only, no metadata.',
    }),
  ),
}).annotate({ description: 'Specifies the configuration for importing data from Cloud Storage.' })

export type GoogleCloudHealthcareV1beta1FhirGcsSource = Schema.Schema.Type<
  typeof GoogleCloudHealthcareV1beta1FhirGcsSourceSchema
>

export const GoogleCloudHealthcareV1beta1FhirImportResourcesResponseSchema = Schema.Struct(
  {},
).annotate({
  description:
    'Final response of importing resources. This structure is included in the response to describe the detailed outcome after the operation finishes successfully.',
})

export type GoogleCloudHealthcareV1beta1FhirImportResourcesResponse = Schema.Schema.Type<
  typeof GoogleCloudHealthcareV1beta1FhirImportResourcesResponseSchema
>

export const SchemaSegmentSchema = Schema.Struct({
  maxOccurs: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum number of times this segment can be present in this group. 0 or -1 means unbounded.',
    }),
  ),
  minOccurs: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The minimum number of times this segment can be present in this group.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Segment type. For example, "PID".' }),
  ),
}).annotate({ description: 'An HL7v2 Segment.' })

export type SchemaSegment = Schema.Schema.Type<typeof SchemaSegmentSchema>

type GroupOrSegmentType = {
  group?: Schema.Schema.Type<typeof SchemaGroupSchema>
  segment?: Schema.Schema.Type<typeof SchemaSegmentSchema>
}

export const GroupOrSegmentSchema: Schema.Codec<GroupOrSegmentType, unknown> = Schema.Struct({
  group: Schema.optionalKey(Schema.suspend(() => SchemaGroupSchema)),
  segment: Schema.optionalKey(SchemaSegmentSchema),
}).annotate({ description: 'Construct representing a logical group or a segment.' })

export type GroupOrSegment = Schema.Schema.Type<typeof GroupOrSegmentSchema>

type SchemaGroupType = {
  choice?: boolean
  maxOccurs?: number
  members?: readonly Schema.Schema.Type<typeof GroupOrSegmentSchema>[]
  minOccurs?: number
  name?: string
}

export const SchemaGroupSchema: Schema.Codec<SchemaGroupType, unknown> = Schema.Struct({
  choice: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True indicates that this is a choice group, meaning that only one of its segments can exist in a given message.',
    }),
  ),
  maxOccurs: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum number of times this group can be repeated. 0 or -1 means unbounded.',
    }),
  ),
  members: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => GroupOrSegmentSchema)).annotate({
      description: 'Nested groups and/or segments.',
    }),
  ),
  minOccurs: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The minimum number of times this group must be present/repeated.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of this group. For example, "ORDER_DETAIL".' }),
  ),
}).annotate({ description: 'An HL7v2 logical group construct.' })

export type SchemaGroup = Schema.Schema.Type<typeof SchemaGroupSchema>

export const VersionSourceSchema = Schema.Struct({
  mshField: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The field to extract from the MSH segment. For example, "3.1" or "18[1].1".',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The value to match with the field. For example, "My Application Name" or "2.3".',
    }),
  ),
}).annotate({
  description: 'Describes a selector for extracting and matching an MSH field to a value.',
})

export type VersionSource = Schema.Schema.Type<typeof VersionSourceSchema>

export const Hl7SchemaConfigSchema = Schema.Struct({
  messageSchemaConfigs: Schema.optionalKey(
    Schema.Record(Schema.String, SchemaGroupSchema).annotate({
      description:
        'Map from each HL7v2 message type and trigger event pair, such as ADT_A04, to its schema configuration root group.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.Array(VersionSourceSchema).annotate({
      description:
        'Each VersionSource is tested and only if they all match is the schema used for the message.',
    }),
  ),
}).annotate({
  description:
    'Root config message for HL7v2 schema. This contains a schema structure of groups and segments, and filters that determine which messages to apply the schema structure to.',
})

export type Hl7SchemaConfig = Schema.Schema.Type<typeof Hl7SchemaConfigSchema>

export const TypeSchema = Schema.Struct({
  fields: Schema.optionalKey(
    Schema.Array(FieldSchema).annotate({
      description: 'The (sub) fields this type has (if not primitive).',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of this type. This would be the segment or datatype name. For example, "PID" or "XPN".',
    }),
  ),
  primitive: Schema.optionalKey(
    Schema.Literals(['PRIMITIVE_UNSPECIFIED', 'STRING', 'VARIES', 'UNESCAPED_STRING']).annotate({
      description:
        'If this is a primitive type then this field is the type of the primitive For example, STRING. Leave unspecified for composite types.',
    }),
  ),
}).annotate({
  description: 'A type definition for some HL7v2 type (incl. Segments and Datatypes).',
})

export type Type = Schema.Schema.Type<typeof TypeSchema>

export const Hl7TypesConfigSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Array(TypeSchema).annotate({ description: 'The HL7v2 type definitions.' }),
  ),
  version: Schema.optionalKey(
    Schema.Array(VersionSourceSchema).annotate({
      description:
        'The version selectors that this config applies to. A message must match ALL version sources to apply.',
    }),
  ),
}).annotate({
  description: 'Root config for HL7v2 datatype definitions for a specific HL7v2 version.',
})

export type Hl7TypesConfig = Schema.Schema.Type<typeof Hl7TypesConfigSchema>

export const Hl7V2NotificationConfigSchema = Schema.Struct({
  filter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Restricts notifications sent for messages matching a filter. If this is empty, all messages are matched. The following syntax is available: * A string field value can be written as text inside quotation marks, for example `"query text"`. The only valid relational operation for text fields is equality (`=`), where text is searched within the field, rather than having the field be equal to the text. For example, `"Comment = great"` returns messages with `great` in the comment field. * A number field value can be written as an integer, a decimal, or an exponential. The valid relational operators for number fields are the equality operator (`=`), along with the less than/greater than operators (`<`, `<=`, `>`, `>=`). Note that there is no inequality (`!=`) operator. You can prepend the `NOT` operator to an expression to negate it. * A date field value must be written in `yyyy-mm-dd` form. Fields with date and time use the RFC3339 time format. Leading zeros are required for one-digit months and days. The valid relational operators for date fields are the equality operator (`=`) , along with the less than/greater than operators (`<`, `<=`, `>`, `>=`). Note that there is no inequality (`!=`) operator. You can prepend the `NOT` operator to an expression to negate it. * Multiple field query expressions can be combined in one query by adding `AND` or `OR` operators between the expressions. If a boolean operator appears within a quoted string, it is not treated as special, it\'s just another part of the character string to be matched. You can prepend the `NOT` operator to an expression to negate it. Fields/functions available for filtering are: * `message_type`, from the MSH-9.1 field. For example, `NOT message_type = "ADT"`. * `send_date` or `sendDate`, the YYYY-MM-DD date the message was sent in the dataset\'s time_zone, from the MSH-7 segment. For example, `send_date < "2017-01-02"`. * `send_time`, the timestamp when the message was sent, using the RFC3339 time format for comparisons, from the MSH-7 segment. For example, `send_time < "2017-01-02T00:00:00-05:00"`. * `create_time`, the timestamp when the message was created in the HL7v2 store. Use the RFC3339 time format for comparisons. For example, `create_time < "2017-01-02T00:00:00-05:00"`. * `send_facility`, the care center that the message came from, from the MSH-4 segment. For example, `send_facility = "ABC"`. * `PatientId(value, type)`, which matches if the message lists a patient having an ID of the given value and type in the PID-2, PID-3, or PID-4 segments. For example, `PatientId("123456", "MRN")`. * `labels.x`, a string value of the label with key `x` as set using the Message.labels map. For example, `labels."priority"="high"`. The operator `:*` can be used to assert the existence of a label. For example, `labels."priority":*`.',
    }),
  ),
  pubsubTopic: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The [Pub/Sub](https://cloud.google.com/pubsub/docs/) topic that notifications of changes are published on. Supplied by the client. The notification is a `PubsubMessage` with the following fields: * `PubsubMessage.Data` contains the resource name. * `PubsubMessage.MessageId` is the ID of this notification. It is guaranteed to be unique within the topic. * `PubsubMessage.PublishTime` is the time when the message was published. Note that notifications are only sent if the topic is non-empty. [Topic names](https://cloud.google.com/pubsub/docs/overview#names) must be scoped to a project. Cloud Healthcare API service account must have publisher permissions on the given Pub/Sub topic. Not having adequate permissions causes the calls that send notifications to fail. If a notification can't be published to Pub/Sub, errors are logged to Cloud Logging. For more information, see [Viewing error logs in Cloud Logging](https://cloud.google.com/healthcare/docs/how-tos/logging).",
    }),
  ),
}).annotate({
  description: 'Specifies where and whether to send notifications upon changes to a data store.',
})

export type Hl7V2NotificationConfig = Schema.Schema.Type<typeof Hl7V2NotificationConfigSchema>

export const SchemaPackageSchema = Schema.Struct({
  ignoreMinOccurs: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Flag to ignore all min_occurs restrictions in the schema. This means that incoming messages can omit any group, segment, field, component, or subcomponent.',
    }),
  ),
  schemas: Schema.optionalKey(
    Schema.Array(Hl7SchemaConfigSchema).annotate({
      description:
        'Schema configs that are layered based on their VersionSources that match the incoming message. Schema configs present in higher indices override those in lower indices with the same message type and trigger event if their VersionSources all match an incoming message.',
    }),
  ),
  schematizedParsingType: Schema.optionalKey(
    Schema.Literals(['SCHEMATIZED_PARSING_TYPE_UNSPECIFIED', 'SOFT_FAIL', 'HARD_FAIL']).annotate({
      description: 'Determines how messages that fail to parse are handled.',
    }),
  ),
  types: Schema.optionalKey(
    Schema.Array(Hl7TypesConfigSchema).annotate({
      description:
        'Schema type definitions that are layered based on their VersionSources that match the incoming message. Type definitions present in higher indices override those in lower indices with the same type name if their VersionSources all match an incoming message.',
    }),
  ),
  unexpectedSegmentHandling: Schema.optionalKey(
    Schema.Literals([
      'UNEXPECTED_SEGMENT_HANDLING_MODE_UNSPECIFIED',
      'FAIL',
      'SKIP',
      'PARSE',
    ]).annotate({
      description:
        'Determines how unexpected segments (segments not matched to the schema) are handled.',
    }),
  ),
}).annotate({ description: 'A schema package contains a set of schemas and type definitions.' })

export type SchemaPackage = Schema.Schema.Type<typeof SchemaPackageSchema>

export const ParserConfigSchema = Schema.Struct({
  allowNullHeader: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines whether messages with no header are allowed.',
    }),
  ),
  schema: Schema.optionalKey(
    SchemaPackageSchema.annotate({
      description:
        'Schemas used to parse messages in this store, if schematized parsing is desired.',
    }),
  ),
  segmentTerminator: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Byte(s) to use as the segment terminator. If this is unset, '\\r' is used as segment terminator, matching the HL7 version 2 specification.",
    }),
  ),
  version: Schema.optionalKey(
    Schema.Literals(['PARSER_VERSION_UNSPECIFIED', 'V1', 'V2', 'V3']).annotate({
      description:
        'Immutable. Determines the version of both the default parser to be used when `schema` is not given, as well as the schematized parser used when `schema` is specified. This field is immutable after HL7v2 store creation.',
    }),
  ),
}).annotate({
  description:
    'The configuration for the parser. It determines how the server parses the messages.',
})

export type ParserConfig = Schema.Schema.Type<typeof ParserConfigSchema>

export const Hl7V2StoreSchema = Schema.Struct({
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'User-supplied key-value pairs used to organize HL7v2 stores. Label keys must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: \\p{Ll}\\p{Lo}{0,62} Label values are optional, must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} No more than 64 labels can be associated with a given store.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name of the HL7v2 store, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/hl7V2Stores/{hl7v2_store_id}`.',
    }),
  ),
  notificationConfig: Schema.optionalKey(
    NotificationConfigSchema.annotate({
      description:
        'The notification destination all messages (both Ingest & Create) are published on. Only the message name is sent as part of the notification. If this is unset, no notifications are sent. Supplied by the client.',
    }),
  ),
  notificationConfigs: Schema.optionalKey(
    Schema.Array(Hl7V2NotificationConfigSchema).annotate({
      description:
        'A list of notification configs. Each configuration uses a filter to determine whether to publish a message (both Ingest & Create) on the corresponding notification destination. Only the message name is sent as part of the notification. Supplied by the client.',
    }),
  ),
  parserConfig: Schema.optionalKey(
    ParserConfigSchema.annotate({
      description:
        'The configuration for the parser. It determines how the server parses the messages.',
    }),
  ),
  rejectDuplicateMessage: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Determines whether to reject duplicate messages. A duplicate message is a message with the same raw bytes as a message that has already been ingested/created in this HL7v2 store. The default value is false, meaning that the store accepts the duplicate messages and it also returns the same ACK message in the IngestMessageResponse as has been returned previously. Note that only one resource is created in the store. When this field is set to true, CreateMessage/IngestMessage requests with a duplicate message will be rejected by the store, and IngestMessageErrorDetail returns a NACK message upon rejection.',
    }),
  ),
}).annotate({ description: 'Represents an HL7v2 store.' })

export type Hl7V2Store = Schema.Schema.Type<typeof Hl7V2StoreSchema>

export const HttpBodySchema = Schema.Struct({
  contentType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The HTTP Content-Type header value specifying the content type of the body.',
    }),
  ),
  data: Schema.optionalKey(
    Schema.String.annotate({ description: 'The HTTP request/response body as raw binary.' }),
  ),
  extensions: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ).annotate({
      description:
        'Application specific response metadata. Must be set in the first response for streaming APIs.',
    }),
  ),
}).annotate({
  description:
    "Message that represents an arbitrary HTTP body. It should only be used for payload formats that can't be represented as JSON, such as raw binary or an HTML page. This message can be used both in streaming and non-streaming API methods in the request as well as the response. It can be used as a top-level request field, which is convenient if one wants to extract parameters from either the URL or HTTP template into the request fields and also want access to the raw HTTP body. Example: message GetResourceRequest { // A unique request id. string request_id = 1; // The raw HTTP body is bound to this field. google.api.HttpBody http_body = 2; } service ResourceService { rpc GetResource(GetResourceRequest) returns (google.api.HttpBody); rpc UpdateResource(google.api.HttpBody) returns (google.protobuf.Empty); } Example with streaming methods: service CaldavService { rpc GetCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); rpc UpdateCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); } Use of this type only changes how the request and response bodies are handled, all other features will continue to work unchanged.",
})

export type HttpBody = Schema.Schema.Type<typeof HttpBodySchema>

export const ImportAnnotationsRequestSchema = Schema.Struct({
  gcsSource: Schema.optionalKey(GoogleCloudHealthcareV1beta1AnnotationGcsSourceSchema),
}).annotate({
  description:
    'Request to import Annotations. The Annotations to be imported must have client-supplied resource names which indicate the annotation resource. The import operation is not atomic. If a failure occurs, any annotations already imported are not removed.',
})

export type ImportAnnotationsRequest = Schema.Schema.Type<typeof ImportAnnotationsRequestSchema>

export const ImportAnnotationsResponseSchema = Schema.Struct({}).annotate({
  description:
    'Final response of importing Annotations in successful case. This structure is included in the response. It is only included when the operation finishes.',
})

export type ImportAnnotationsResponse = Schema.Schema.Type<typeof ImportAnnotationsResponseSchema>

export const ImportDicomDataRequestSchema = Schema.Struct({
  gcsSource: Schema.optionalKey(
    GoogleCloudHealthcareV1beta1DicomGcsSourceSchema.annotate({
      description:
        'Cloud Storage source data location and import configuration. The Cloud Healthcare Service Agent requires the `roles/storage.objectViewer` Cloud IAM roles on the Cloud Storage location.',
    }),
  ),
}).annotate({
  description:
    'Imports data into the specified DICOM store. Returns an error if any of the files to import are not DICOM files. This API accepts duplicate DICOM instances by ignoring the newly-pushed instance. It does not overwrite.',
})

export type ImportDicomDataRequest = Schema.Schema.Type<typeof ImportDicomDataRequestSchema>

export const ImportDicomDataResponseSchema = Schema.Struct({}).annotate({
  description: 'Returns additional information in regards to a completed DICOM store import.',
})

export type ImportDicomDataResponse = Schema.Schema.Type<typeof ImportDicomDataResponseSchema>

export const ImportMessagesRequestSchema = Schema.Struct({
  gcsSource: Schema.optionalKey(
    GcsSourceSchema.annotate({
      description:
        'Cloud Storage source data location and import configuration. The Cloud Healthcare Service Agent requires the `roles/storage.objectViewer` Cloud IAM roles on the Cloud Storage location.',
    }),
  ),
}).annotate({ description: 'Request to import messages.' })

export type ImportMessagesRequest = Schema.Schema.Type<typeof ImportMessagesRequestSchema>

export const ImportMessagesResponseSchema = Schema.Struct({}).annotate({
  description:
    'Final response of importing messages. This structure is included in the response to describe the detailed outcome. It is only included when the operation finishes successfully.',
})

export type ImportMessagesResponse = Schema.Schema.Type<typeof ImportMessagesResponseSchema>

export const ImportResourcesRequestSchema = Schema.Struct({
  contentStructure: Schema.optionalKey(
    Schema.Literals([
      'CONTENT_STRUCTURE_UNSPECIFIED',
      'BUNDLE',
      'RESOURCE',
      'BUNDLE_PRETTY',
      'RESOURCE_PRETTY',
    ]).annotate({
      description:
        'The content structure in the source location. If not specified, the server treats the input source files as BUNDLE.',
    }),
  ),
  gcsSource: Schema.optionalKey(
    GoogleCloudHealthcareV1beta1FhirGcsSourceSchema.annotate({
      description:
        'Cloud Storage source data location and import configuration. The Cloud Healthcare Service Agent requires the `roles/storage.objectViewer` Cloud IAM roles on the Cloud Storage location. The Healthcare Service Agent Each Cloud Storage object should be a text file that contains the format specified in ContentStructure.',
    }),
  ),
}).annotate({ description: 'Request to import resources.' })

export type ImportResourcesRequest = Schema.Schema.Type<typeof ImportResourcesRequestSchema>

export const IngestMessageRequestSchema = Schema.Struct({
  message: Schema.optionalKey(MessageSchema.annotate({ description: 'HL7v2 message to ingest.' })),
}).annotate({ description: 'Ingests a message into the specified HL7v2 store.' })

export type IngestMessageRequest = Schema.Schema.Type<typeof IngestMessageRequestSchema>

export const IngestMessageResponseSchema = Schema.Struct({
  hl7Ack: Schema.optionalKey(Schema.String.annotate({ description: 'HL7v2 ACK message.' })),
  message: Schema.optionalKey(MessageSchema.annotate({ description: 'Created message resource.' })),
}).annotate({
  description: 'Acknowledges that a message has been ingested into the specified HL7v2 store.',
})

export type IngestMessageResponse = Schema.Schema.Type<typeof IngestMessageResponseSchema>

export const ListAnnotationStoresResponseSchema = Schema.Struct({
  annotationStores: Schema.optionalKey(
    Schema.Array(AnnotationStoreSchema).annotate({
      description:
        "The returned Annotation stores. Won't be more Annotation stores than the value of page_size in the request.",
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results or empty if there are no more results in the list.',
    }),
  ),
}).annotate({ description: 'Lists the Annotation stores in the given dataset.' })

export type ListAnnotationStoresResponse = Schema.Schema.Type<
  typeof ListAnnotationStoresResponseSchema
>

export const ListAnnotationsResponseSchema = Schema.Struct({
  annotations: Schema.optionalKey(
    Schema.Array(AnnotationSchema).annotate({
      description:
        "The returned Annotations. Won't be more values than the value of page_size in the request. See `AnnotationView` in the request for populated fields.",
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results or empty if there are no more results in the list.',
    }),
  ),
}).annotate({ description: 'Lists the Annotations in the specified Annotation store.' })

export type ListAnnotationsResponse = Schema.Schema.Type<typeof ListAnnotationsResponseSchema>

export const ListAttributeDefinitionsResponseSchema = Schema.Struct({
  attributeDefinitions: Schema.optionalKey(
    Schema.Array(AttributeDefinitionSchema).annotate({
      description:
        'The returned Attribute definitions. The maximum number of attributes returned is determined by the value of page_size in the ListAttributeDefinitionsRequest.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
})

export type ListAttributeDefinitionsResponse = Schema.Schema.Type<
  typeof ListAttributeDefinitionsResponseSchema
>

export const ListConsentArtifactsResponseSchema = Schema.Struct({
  consentArtifacts: Schema.optionalKey(
    Schema.Array(ConsentArtifactSchema).annotate({
      description:
        'The returned Consent artifacts. The maximum number of artifacts returned is determined by the value of page_size in the ListConsentArtifactsRequest.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
})

export type ListConsentArtifactsResponse = Schema.Schema.Type<
  typeof ListConsentArtifactsResponseSchema
>

export const ListConsentRevisionsResponseSchema = Schema.Struct({
  consents: Schema.optionalKey(
    Schema.Array(ConsentSchema).annotate({
      description:
        'The returned Consent revisions. The maximum number of revisions returned is determined by the value of `page_size` in the ListConsentRevisionsRequest.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
})

export type ListConsentRevisionsResponse = Schema.Schema.Type<
  typeof ListConsentRevisionsResponseSchema
>

export const ListConsentStoresResponseSchema = Schema.Struct({
  consentStores: Schema.optionalKey(
    Schema.Array(ConsentStoreSchema).annotate({
      description:
        'The returned consent stores. The maximum number of stores returned is determined by the value of page_size in the ListConsentStoresRequest.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
})

export type ListConsentStoresResponse = Schema.Schema.Type<typeof ListConsentStoresResponseSchema>

export const ListConsentsResponseSchema = Schema.Struct({
  consents: Schema.optionalKey(
    Schema.Array(ConsentSchema).annotate({
      description:
        'The returned Consents. The maximum number of Consents returned is determined by the value of page_size in the ListConsentsRequest.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
})

export type ListConsentsResponse = Schema.Schema.Type<typeof ListConsentsResponseSchema>

export const ListDatasetsResponseSchema = Schema.Struct({
  datasets: Schema.optionalKey(
    Schema.Array(DatasetSchema).annotate({ description: 'The first page of datasets.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
}).annotate({ description: 'Lists the available datasets.' })

export type ListDatasetsResponse = Schema.Schema.Type<typeof ListDatasetsResponseSchema>

export const ListDicomStoresResponseSchema = Schema.Struct({
  dicomStores: Schema.optionalKey(
    Schema.Array(DicomStoreSchema).annotate({
      description:
        "The returned DICOM stores. Won't be more DICOM stores than the value of page_size in the request.",
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results or empty if there are no more results in the list.',
    }),
  ),
}).annotate({ description: 'Lists the DICOM stores in the given dataset.' })

export type ListDicomStoresResponse = Schema.Schema.Type<typeof ListDicomStoresResponseSchema>

export const ListFhirStoresResponseSchema = Schema.Struct({
  fhirStores: Schema.optionalKey(
    Schema.Array(FhirStoreSchema).annotate({
      description:
        "The returned FHIR stores. Won't be more FHIR stores than the value of page_size in the request.",
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results or empty if there are no more results in the list.',
    }),
  ),
}).annotate({ description: 'Lists the FHIR stores in the given dataset.' })

export type ListFhirStoresResponse = Schema.Schema.Type<typeof ListFhirStoresResponseSchema>

export const ListHl7V2StoresResponseSchema = Schema.Struct({
  hl7V2Stores: Schema.optionalKey(
    Schema.Array(Hl7V2StoreSchema).annotate({
      description:
        "The returned HL7v2 stores. Won't be more HL7v2 stores than the value of page_size in the request.",
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results or empty if there are no more results in the list.',
    }),
  ),
}).annotate({ description: 'Lists the HL7v2 stores in the given dataset.' })

export type ListHl7V2StoresResponse = Schema.Schema.Type<typeof ListHl7V2StoresResponseSchema>

export const LocationSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
    }),
  ),
  locationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The canonical id for this location. For example: `"us-east1"`.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'Service-specific metadata. For example the available capacity at the given location.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
    }),
  ),
}).annotate({ description: 'A resource that represents Google Cloud Platform location.' })

export type Location = Schema.Schema.Type<typeof LocationSchema>

export const ListLocationsResponseSchema = Schema.Struct({
  locations: Schema.optionalKey(
    Schema.Array(LocationSchema).annotate({
      description: 'A list of locations that matches the specified filter in the request.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The standard List next-page token.' }),
  ),
}).annotate({ description: 'The response message for Locations.ListLocations.' })

export type ListLocationsResponse = Schema.Schema.Type<typeof ListLocationsResponseSchema>

export const ListMessagesResponseSchema = Schema.Struct({
  hl7V2Messages: Schema.optionalKey(
    Schema.Array(MessageSchema).annotate({
      description:
        "The returned Messages. Won't be more Messages than the value of page_size in the request. See view for populated fields.",
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results or empty if there are no more results in the list.',
    }),
  ),
}).annotate({ description: 'Lists the messages in the specified HL7v2 store.' })

export type ListMessagesResponse = Schema.Schema.Type<typeof ListMessagesResponseSchema>

export const StatusSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The status code, which should be an enum value of google.rpc.Code.',
    }),
  ),
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ).annotate({
      description:
        'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
    }),
  ),
}).annotate({
  description:
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
})

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const OperationSchema = Schema.Struct({
  done: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
    }),
  ),
  error: Schema.optionalKey(
    StatusSchema.annotate({
      description: 'The error result of the operation in case of failure or cancellation.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
    }),
  ),
  response: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
    }),
  ),
}).annotate({
  description:
    'This resource represents a long-running operation that is the result of a network API call.',
})

export type Operation = Schema.Schema.Type<typeof OperationSchema>

export const ListOperationsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The standard List next-page token.' }),
  ),
  operations: Schema.optionalKey(
    Schema.Array(OperationSchema).annotate({
      description: 'A list of operations that matches the specified filter in the request.',
    }),
  ),
}).annotate({ description: 'The response message for Operations.ListOperations.' })

export type ListOperationsResponse = Schema.Schema.Type<typeof ListOperationsResponseSchema>

export const UserDataMappingSchema = Schema.Struct({
  archiveTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Indicates the time when this mapping was archived.',
      readOnly: true,
    }),
  ),
  archived: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Indicates whether this mapping is archived.',
      readOnly: true,
    }),
  ),
  dataId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. A unique identifier for the mapped resource.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name of the User data mapping, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}/userDataMappings/{user_data_mapping_id}`.',
    }),
  ),
  resourceAttributes: Schema.optionalKey(
    Schema.Array(AttributeSchema).annotate({
      description:
        'Attributes of the resource. Only explicitly set attributes are displayed here. Attribute definitions with defaults set implicitly apply to these User data mappings. Attributes listed here must be single valued, that is, exactly one value is specified for the field "values" in each Attribute.',
    }),
  ),
  userId: Schema.optionalKey(
    Schema.String.annotate({ description: "Required. User's UUID provided by the client." }),
  ),
}).annotate({ description: 'Maps a resource to the associated user and Attributes.' })

export type UserDataMapping = Schema.Schema.Type<typeof UserDataMappingSchema>

export const ListUserDataMappingsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
  userDataMappings: Schema.optionalKey(
    Schema.Array(UserDataMappingSchema).annotate({
      description:
        'The returned User data mappings. The maximum number of User data mappings returned is determined by the value of page_size in the ListUserDataMappingsRequest.',
    }),
  ),
})

export type ListUserDataMappingsResponse = Schema.Schema.Type<
  typeof ListUserDataMappingsResponseSchema
>

export const ProgressCounterSchema = Schema.Struct({
  failure: Schema.optionalKey(
    Schema.String.annotate({ description: 'The number of units that failed in the operation.' }),
  ),
  pending: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The number of units that are pending in the operation.',
    }),
  ),
  success: Schema.optionalKey(
    Schema.String.annotate({ description: 'The number of units that succeeded in the operation.' }),
  ),
}).annotate({
  description: "ProgressCounter provides counters to describe an operation's progress.",
})

export type ProgressCounter = Schema.Schema.Type<typeof ProgressCounterSchema>

export const OperationMetadataSchema = Schema.Struct({
  apiMethodName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the API method that initiated the operation.',
    }),
  ),
  cancelRequested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Specifies if cancellation was requested for the operation.',
    }),
  ),
  counter: Schema.optionalKey(ProgressCounterSchema),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time at which the operation was created by the API.',
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time at which execution was completed.' }),
  ),
  logsUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A link to audit and error logs in the log viewer. Error logs are generated only by some operations, listed at [Viewing error logs in Cloud Logging](https://cloud.google.com/healthcare/docs/how-tos/logging).',
    }),
  ),
}).annotate({
  description:
    "OperationMetadata provides information about the operation execution. Returned in the long-running operation's metadata field.",
})

export type OperationMetadata = Schema.Schema.Type<typeof OperationMetadataSchema>

export const PolicySchema = Schema.Struct({
  auditConfigs: Schema.optionalKey(
    Schema.Array(AuditConfigSchema).annotate({
      description: 'Specifies cloud audit logging configuration for this policy.',
    }),
  ),
  bindings: Schema.optionalKey(
    Schema.Array(BindingSchema).annotate({
      description:
        'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
    }),
  ),
}).annotate({
  description:
    'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
})

export type Policy = Schema.Schema.Type<typeof PolicySchema>

export const QueryAccessibleDataRequestSchema = Schema.Struct({
  gcsDestination: Schema.optionalKey(
    GoogleCloudHealthcareV1beta1ConsentGcsDestinationSchema.annotate({
      description:
        'The Cloud Storage destination. The Cloud Healthcare API service account must have the `roles/storage.objectAdmin` Cloud IAM role for this Cloud Storage location. The object name is in the following format: query-accessible-data-result-{operation_id}.txt where each line contains a single data_id.',
    }),
  ),
  requestAttributes: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'The values of request attributes associated with this access request.',
    }),
  ),
  resourceAttributes: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. The values of resource attributes associated with the type of resources being requested. If no values are specified, then all resource types are included in the output.',
    }),
  ),
}).annotate({
  description:
    'Queries all data_ids that are consented for a given use in the given consent store and writes them to a specified destination. The returned Operation includes a progress counter for the number of User data mappings processed. Errors are logged to Cloud Logging (see [Viewing error logs in Cloud Logging] (https://cloud.google.com/healthcare/docs/how-tos/logging) and [QueryAccessibleData] for a sample log entry).',
})

export type QueryAccessibleDataRequest = Schema.Schema.Type<typeof QueryAccessibleDataRequestSchema>

export const QueryAccessibleDataResponseSchema = Schema.Struct({
  gcsUris: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of files, each of which contains a list of data_id(s) that are consented for a specified use in the request.',
    }),
  ),
}).annotate({
  description:
    'Response for successful QueryAccessibleData operations. This structure is included in the response upon operation completion.',
})

export type QueryAccessibleDataResponse = Schema.Schema.Type<
  typeof QueryAccessibleDataResponseSchema
>

export const RejectConsentRequestSchema = Schema.Struct({
  consentArtifact: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. The resource name of the Consent artifact that contains documentation of the user's rejection of the draft Consent, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}/consentArtifacts/{consent_artifact_id}`. If the draft Consent had a Consent artifact, this Consent artifact overwrites it.",
    }),
  ),
}).annotate({
  description:
    'Rejects the latest revision of the specified Consent by committing a new revision with `state` updated to `REJECTED`. If the latest revision of the given Consent is in the `REJECTED` state, no new revision is committed.',
})

export type RejectConsentRequest = Schema.Schema.Type<typeof RejectConsentRequestSchema>

export const RevokeConsentRequestSchema = Schema.Struct({
  consentArtifact: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. The resource name of the Consent artifact that contains proof of the user's revocation of the Consent, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}/consentArtifacts/{consent_artifact_id}`.",
    }),
  ),
}).annotate({
  description:
    'Revokes the latest revision of the specified Consent by committing a new revision with `state` updated to `REVOKED`. If the latest revision of the given Consent is in the `REVOKED` state, no new revision is committed.',
})

export type RevokeConsentRequest = Schema.Schema.Type<typeof RevokeConsentRequestSchema>

export const SearchResourcesRequestSchema = Schema.Struct({
  resourceType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The FHIR resource type to search, such as Patient or Observation. For a complete list, see the FHIR Resource Index ([DSTU2](https://hl7.org/implement/standards/fhir/DSTU2/resourcelist.html), [STU3](https://hl7.org/implement/standards/fhir/STU3/resourcelist.html), [R4](https://hl7.org/implement/standards/fhir/R4/resourcelist.html)).',
    }),
  ),
}).annotate({ description: 'Request to search the resources in the specified FHIR store.' })

export type SearchResourcesRequest = Schema.Schema.Type<typeof SearchResourcesRequestSchema>

export const SetIamPolicyRequestSchema = Schema.Struct({
  policy: Schema.optionalKey(
    PolicySchema.annotate({
      description:
        'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
    }),
  ),
  updateMask: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
    }),
  ),
}).annotate({ description: 'Request message for `SetIamPolicy` method.' })

export type SetIamPolicyRequest = Schema.Schema.Type<typeof SetIamPolicyRequestSchema>

export const TestIamPermissionsRequestSchema = Schema.Struct({
  permissions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
    }),
  ),
}).annotate({ description: 'Request message for `TestIamPermissions` method.' })

export type TestIamPermissionsRequest = Schema.Schema.Type<typeof TestIamPermissionsRequestSchema>

export const TestIamPermissionsResponseSchema = Schema.Struct({
  permissions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
    }),
  ),
}).annotate({ description: 'Response message for `TestIamPermissions` method.' })

export type TestIamPermissionsResponse = Schema.Schema.Type<typeof TestIamPermissionsResponseSchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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
  param: Schema.toStandardSchemaV1(Schema.Struct({ consentStore: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CheckDataAccessRequestSchema),
  response: Schema.toStandardSchemaV1(CheckDataAccessResponseSchema),
})

export const postV1beta1ConsentStoreEvaluateUserConsentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ consentStore: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(EvaluateUserConsentsRequestSchema),
  response: Schema.toStandardSchemaV1(EvaluateUserConsentsResponseSchema),
})

export const postV1beta1ConsentStoreQueryAccessibleDataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ consentStore: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(QueryAccessibleDataRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1beta1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      view: Schema.optionalKey(
        Schema.Literals([
          'MESSAGE_VIEW_UNSPECIFIED',
          'RAW_ONLY',
          'PARSED_ONLY',
          'FULL',
          'SCHEMATIZED_ONLY',
          'BASIC',
        ]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const putV1beta1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(HttpBodySchema),
  response: Schema.toStandardSchemaV1(HttpBodySchema),
})

export const deleteV1beta1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const patchV1beta1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(MessageSchema),
  response: Schema.toStandardSchemaV1(MessageSchema),
})

export const getV1beta1NameEverythingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      _count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      _page_token: Schema.optionalKey(Schema.String),
      _since: Schema.optionalKey(Schema.String),
      _type: Schema.optionalKey(Schema.String),
      end: Schema.optionalKey(Schema.String),
      start: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(HttpBodySchema),
})

export const deleteV1beta1NamePurgeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const getV1beta1NameTranslateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      code: Schema.optionalKey(Schema.String),
      conceptMapVersion: Schema.optionalKey(Schema.String),
      system: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(HttpBodySchema),
})

export const getV1beta1NameHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      _at: Schema.optionalKey(Schema.String),
      _count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      _page_token: Schema.optionalKey(Schema.String),
      _since: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(HttpBodySchema),
})

export const getV1beta1NameFhirMetadataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(HttpBodySchema),
})

export const getV1beta1NameLocationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListLocationsResponseSchema),
})

export const getV1beta1NameOperationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListOperationsResponseSchema),
})

export const postV1beta1NameActivateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ActivateConsentRequestSchema),
  response: Schema.toStandardSchemaV1(ConsentSchema),
})

export const postV1beta1NameArchiveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ArchiveUserDataMappingRequestSchema),
  response: Schema.toStandardSchemaV1(ArchiveUserDataMappingResponseSchema),
})

export const postV1beta1NameCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CancelOperationRequestSchema),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postV1beta1NameConfigureSearchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ConfigureSearchRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteV1beta1NameDeleteRevisionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postV1beta1NameEvaluateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(EvaluateAnnotationStoreRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1beta1NameExportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ExportMessagesRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1beta1NameGetFHIRStoreMetricsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(FhirStoreMetricsSchema),
})

export const postV1beta1NameImportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ImportMessagesRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1beta1NameListRevisionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListConsentRevisionsResponseSchema),
})

export const postV1beta1NameRejectHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(RejectConsentRequestSchema),
  response: Schema.toStandardSchemaV1(ConsentSchema),
})

export const postV1beta1NameRevokeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(RevokeConsentRequestSchema),
  response: Schema.toStandardSchemaV1(ConsentSchema),
})

export const postV1beta1NlpServiceAnalyzeEntitiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ nlpService: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AnalyzeEntitiesRequestSchema),
  response: Schema.toStandardSchemaV1(AnalyzeEntitiesResponseSchema),
})

export const getV1beta1ParentAnnotationStoresHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListAnnotationStoresResponseSchema),
})

export const postV1beta1ParentAnnotationStoresHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      annotationStoreId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AnnotationStoreSchema),
  response: Schema.toStandardSchemaV1(AnnotationStoreSchema),
})

export const getV1beta1ParentAnnotationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      view: Schema.optionalKey(
        Schema.Literals([
          'ANNOTATION_VIEW_UNSPECIFIED',
          'ANNOTATION_VIEW_BASIC',
          'ANNOTATION_VIEW_FULL',
        ]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListAnnotationsResponseSchema),
})

export const postV1beta1ParentAnnotationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AnnotationSchema),
  response: Schema.toStandardSchemaV1(AnnotationSchema),
})

export const getV1beta1ParentAttributeDefinitionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListAttributeDefinitionsResponseSchema),
})

export const postV1beta1ParentAttributeDefinitionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      attributeDefinitionId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AttributeDefinitionSchema),
  response: Schema.toStandardSchemaV1(AttributeDefinitionSchema),
})

export const getV1beta1ParentConsentArtifactsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListConsentArtifactsResponseSchema),
})

export const postV1beta1ParentConsentArtifactsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ConsentArtifactSchema),
  response: Schema.toStandardSchemaV1(ConsentArtifactSchema),
})

export const getV1beta1ParentConsentStoresHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListConsentStoresResponseSchema),
})

export const postV1beta1ParentConsentStoresHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      consentStoreId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ConsentStoreSchema),
  response: Schema.toStandardSchemaV1(ConsentStoreSchema),
})

export const getV1beta1ParentConsentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListConsentsResponseSchema),
})

export const postV1beta1ParentConsentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ConsentSchema),
  response: Schema.toStandardSchemaV1(ConsentSchema),
})

export const getV1beta1ParentDatasetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListDatasetsResponseSchema),
})

export const postV1beta1ParentDatasetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      datasetId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(DatasetSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1beta1ParentDicomStoresHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListDicomStoresResponseSchema),
})

export const postV1beta1ParentDicomStoresHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      dicomStoreId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(DicomStoreSchema),
  response: Schema.toStandardSchemaV1(DicomStoreSchema),
})

export const getV1beta1ParentDicomWebDicomWebPathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ parent: Schema.String, dicomWebPath: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(HttpBodySchema),
})

export const postV1beta1ParentDicomWebDicomWebPathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ parent: Schema.String, dicomWebPath: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(HttpBodySchema),
  response: Schema.toStandardSchemaV1(HttpBodySchema),
})

export const deleteV1beta1ParentDicomWebDicomWebPathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ parent: Schema.String, dicomWebPath: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postV1beta1ParentFhirHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(HttpBodySchema),
  response: Schema.toStandardSchemaV1(HttpBodySchema),
})

export const getV1beta1ParentFhirReferencesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      _count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      _page_token: Schema.optionalKey(Schema.String),
      _summary: Schema.optionalKey(Schema.String),
      _type: Schema.optionalKey(Schema.String),
      target: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(HttpBodySchema),
})

export const getV1beta1ParentFhirConceptMapTranslateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      code: Schema.optionalKey(Schema.String),
      conceptMapVersion: Schema.optionalKey(Schema.String),
      source: Schema.optionalKey(Schema.String),
      system: Schema.optionalKey(Schema.String),
      target: Schema.optionalKey(Schema.String),
      url: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(HttpBodySchema),
})

export const getV1beta1ParentFhirObservationLastnHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(HttpBodySchema),
})

export const postV1beta1ParentFhirSearchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SearchResourcesRequestSchema),
  response: Schema.toStandardSchemaV1(HttpBodySchema),
})

export const postV1beta1ParentFhirResourceTypeSearchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ parent: Schema.String, resourceType: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SearchResourcesRequestSchema),
  response: Schema.toStandardSchemaV1(HttpBodySchema),
})

export const putV1beta1ParentFhirTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String, type: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(HttpBodySchema),
  response: Schema.toStandardSchemaV1(HttpBodySchema),
})

export const postV1beta1ParentFhirTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String, type: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(HttpBodySchema),
  response: Schema.toStandardSchemaV1(HttpBodySchema),
})

export const deleteV1beta1ParentFhirTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String, type: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const patchV1beta1ParentFhirTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String, type: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(HttpBodySchema),
  response: Schema.toStandardSchemaV1(HttpBodySchema),
})

export const postV1beta1ParentFhirTypeValidateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String, type: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      profile: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(HttpBodySchema),
  response: Schema.toStandardSchemaV1(HttpBodySchema),
})

export const getV1beta1ParentFhirStoresHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListFhirStoresResponseSchema),
})

export const postV1beta1ParentFhirStoresHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      fhirStoreId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(FhirStoreSchema),
  response: Schema.toStandardSchemaV1(FhirStoreSchema),
})

export const getV1beta1ParentHl7V2StoresHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListHl7V2StoresResponseSchema),
})

export const postV1beta1ParentHl7V2StoresHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      hl7V2StoreId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(Hl7V2StoreSchema),
  response: Schema.toStandardSchemaV1(Hl7V2StoreSchema),
})

export const getV1beta1ParentMessagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      view: Schema.optionalKey(
        Schema.Literals([
          'MESSAGE_VIEW_UNSPECIFIED',
          'RAW_ONLY',
          'PARSED_ONLY',
          'FULL',
          'SCHEMATIZED_ONLY',
          'BASIC',
        ]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListMessagesResponseSchema),
})

export const postV1beta1ParentMessagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateMessageRequestSchema),
  response: Schema.toStandardSchemaV1(MessageSchema),
})

export const getV1beta1ParentMessagesBatchGetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      view: Schema.optionalKey(
        Schema.Literals([
          'MESSAGE_VIEW_UNSPECIFIED',
          'RAW_ONLY',
          'PARSED_ONLY',
          'FULL',
          'SCHEMATIZED_ONLY',
          'BASIC',
        ]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BatchGetMessagesResponseSchema),
})

export const postV1beta1ParentMessagesIngestHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(IngestMessageRequestSchema),
  response: Schema.toStandardSchemaV1(IngestMessageResponseSchema),
})

export const getV1beta1ParentUserDataMappingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListUserDataMappingsResponseSchema),
})

export const postV1beta1ParentUserDataMappingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(UserDataMappingSchema),
  response: Schema.toStandardSchemaV1(UserDataMappingSchema),
})

export const getV1beta1ResourceGetIamPolicyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resource: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      'options.requestedPolicyVersion': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PolicySchema),
})

export const postV1beta1ResourceSetIamPolicyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resource: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SetIamPolicyRequestSchema),
  response: Schema.toStandardSchemaV1(PolicySchema),
})

export const postV1beta1ResourceTestIamPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resource: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(TestIamPermissionsRequestSchema),
  response: Schema.toStandardSchemaV1(TestIamPermissionsResponseSchema),
})

export const postV1beta1SourceDatasetDeidentifyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sourceDataset: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(DeidentifyDatasetRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1beta1SourceStoreDeidentifyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sourceStore: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(DeidentifyFhirStoreRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})
