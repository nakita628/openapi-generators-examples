import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const ImageConfigSchema = type({
  'additionalInfoTypes?': type('string[]').describe(
    'Additional InfoTypes to redact in the images in addition to those used by `text_redaction_mode`. Can only be used when `text_redaction_mode` is set to `REDACT_SENSITIVE_TEXT`, `REDACT_SENSITIVE_TEXT_CLEAN_DESCRIPTORS` or `TEXT_REDACTION_MODE_UNSPECIFIED`.',
  ),
  'excludeInfoTypes?': type('string[]').describe(
    'InfoTypes to skip redacting, overriding those used by `text_redaction_mode`. Can only be used when `text_redaction_mode` is set to `REDACT_SENSITIVE_TEXT` or `REDACT_SENSITIVE_TEXT_CLEAN_DESCRIPTORS`.',
  ),
  'textRedactionMode?': type(
    "'TEXT_REDACTION_MODE_UNSPECIFIED' | 'REDACT_ALL_TEXT' | 'REDACT_SENSITIVE_TEXT' | 'REDACT_NO_TEXT' | 'REDACT_SENSITIVE_TEXT_CLEAN_DESCRIPTORS'",
  ).describe('Determines how to redact text from image.'),
}).describe('Specifies how to handle de-identification of image pixels.')

export type ImageConfig = typeof ImageConfigSchema.infer

export const CleanTextTagSchema = type({}).describe(
  'Inspect text and transform sensitive text. Configurable using `TextConfig`. Supported [Value Representations] (http://dicom.nema.org/medical/dicom/2018e/output/chtml/part05/sect_6.2.html#table_6.2-1): AE, LO, LT, PN, SH, ST, UC, UT, DA, DT, AS',
)

export type CleanTextTag = typeof CleanTextTagSchema.infer

export const DeleteTagSchema = type({}).describe('Delete tag.')

export type DeleteTag = typeof DeleteTagSchema.infer

export const KeepTagSchema = type({}).describe('Keep tag unchanged.')

export type KeepTag = typeof KeepTagSchema.infer

export const RecurseTagSchema = type({}).describe(
  'Recursively apply DICOM de-id to tags nested in a sequence. Supported [Value Representation] (http://dicom.nema.org/medical/dicom/2018e/output/chtml/part05/sect_6.2.html#table_6.2-1): SQ',
)

export type RecurseTag = typeof RecurseTagSchema.infer

export const RegenUidTagSchema = type({}).describe(
  'Replace UID with a new generated UID. Supported [Value Representation] (http://dicom.nema.org/medical/dicom/2018e/output/chtml/part05/sect_6.2.html#table_6.2-1): UI',
)

export type RegenUidTag = typeof RegenUidTagSchema.infer

export const RemoveTagSchema = type({}).describe('Replace with empty tag.')

export type RemoveTag = typeof RemoveTagSchema.infer

export const ResetTagSchema = type({}).describe('Reset tag to a placeholder value.')

export type ResetTag = typeof ResetTagSchema.infer

export const ActionSchema = type({
  'cleanImageTag?': ImageConfigSchema.describe(
    "Inspect image and transform sensitive burnt-in text. Doesn't apply to elements nested in a sequence, which revert to `Keep`. Supported [tags](http://dicom.nema.org/medical/dicom/2018e/output/chtml/part06/chapter_6.html): PixelData",
  ),
  'cleanTextTag?': CleanTextTagSchema.describe(
    'Inspect text and transform sensitive text. Configurable via TextConfig. Supported Value Representations: AE, LO, LT, PN, SH, ST, UC, UT, DA, DT, AS',
  ),
  'deleteTag?': DeleteTagSchema.describe('Delete tag.'),
  'keepTag?': KeepTagSchema.describe('Keep tag unchanged.'),
  'queries?': type('string[]').describe(
    'Select all tags with the listed tag IDs, names, or Value Representations (VRs). Examples: ID: "00100010" Keyword: "PatientName" VR: "PN"',
  ),
  'recurseTag?': RecurseTagSchema.describe(
    'Recursively apply DICOM de-id to tags nested in a sequence. Supported [Value Representation] (http://dicom.nema.org/medical/dicom/2018e/output/chtml/part05/sect_6.2.html#table_6.2-1): SQ',
  ),
  'regenUidTag?': RegenUidTagSchema.describe(
    'Replace UID with a new generated UID. Supported [Value Representation] (http://dicom.nema.org/medical/dicom/2018e/output/chtml/part05/sect_6.2.html#table_6.2-1): UI',
  ),
  'removeTag?': RemoveTagSchema.describe('Replace with empty tag.'),
  'resetTag?': ResetTagSchema.describe('Reset tag to a placeholder value.'),
}).describe('Specifies a selection of tags and an `Action` to apply to each one.')

export type Action = typeof ActionSchema.infer

export const ActivateConsentRequestSchema = type({
  'consentArtifact?': type('string').describe(
    "Required. The resource name of the Consent artifact that contains documentation of the user's consent, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}/consentArtifacts/{consent_artifact_id}`. If the draft Consent had a Consent artifact, this Consent artifact overwrites it.",
  ),
  'expireTime?': type('string').describe(
    'Timestamp in UTC of when this Consent is considered expired.',
  ),
  'ttl?': type('string').describe(
    'The time to live for this Consent from when it is marked as active.',
  ),
}).describe(
  'Activates the latest revision of the specified Consent by committing a new revision with `state` updated to `ACTIVE`. If the latest revision of the given Consent is in the `ACTIVE` state, no new revision is committed. A FAILED_PRECONDITION error occurs if the latest revision of the given consent is in the `REJECTED` or `REVOKED` state.',
)

export type ActivateConsentRequest = typeof ActivateConsentRequestSchema.infer

export const AnalyzeEntitiesRequestSchema = type({
  'documentContent?': type('string').describe('document_content is a document to be annotated.'),
  'licensedVocabularies?': type("'LICENSED_VOCABULARY_UNSPECIFIED' | 'ICD10CM' | 'SNOMEDCT_US'")
    .array()
    .describe(
      'A list of licensed vocabularies to use in the request, in addition to the default unlicensed vocabularies.',
    ),
}).describe('The request to analyze healthcare entities in a document.')

export type AnalyzeEntitiesRequest = typeof AnalyzeEntitiesRequestSchema.infer

export const EntitySchema = type({
  'entityId?': type('string').describe(
    'entity_id is a first class field entity_id uniquely identifies this concept and its meta-vocabulary. For example, "UMLS/C0000970".',
  ),
  'preferredTerm?': type('string').describe(
    'preferred_term is the preferred term for this concept. For example, "Acetaminophen". For ad hoc entities formed by normalization, this is the most popular unnormalized string.',
  ),
  'vocabularyCodes?': type('string[]').describe(
    'Vocabulary codes are first-class fields and differentiated from the concept unique identifier (entity_id). vocabulary_codes contains the representation of this concept in particular vocabularies, such as ICD-10, SNOMED-CT and RxNORM. These are prefixed by the name of the vocabulary, followed by the unique code within that vocabulary. For example, "RXNORM/A10334543".',
  ),
}).describe('The candidate entities that an entity mention could link to.')

export type Entity = typeof EntitySchema.infer

export const FeatureSchema = type({
  'confidence?': type('number').describe(
    "The model's confidence in this feature annotation. A number between 0 and 1.",
  ),
  'value?': type('string').describe(
    'The value of this feature annotation. Its range depends on the type of the feature.',
  ),
}).describe('A feature of an entity mention.')

export type Feature = typeof FeatureSchema.infer

export const LinkedEntitySchema = type({
  'entityId?': type('string').describe(
    'entity_id is a concept unique identifier. These are prefixed by a string that identifies the entity coding system, followed by the unique identifier within that system. For example, "UMLS/C0000970". This also supports ad hoc entities, which are formed by normalizing entity mention content.',
  ),
}).describe(
  'EntityMentions can be linked to multiple entities using a LinkedEntity message lets us add other fields, e.g. confidence.',
)

export type LinkedEntity = typeof LinkedEntitySchema.infer

export const TextSpanSchema = type({
  'beginOffset?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The unicode codepoint index of the beginning of this span.',
  ),
  'content?': type('string').describe('The original text contained in this span.'),
}).describe('A span of text in the provided document.')

export type TextSpan = typeof TextSpanSchema.infer

export const EntityMentionSchema = type({
  'certaintyAssessment?': FeatureSchema.describe(
    'The certainty assessment of the entity mention. Its value is one of: LIKELY, SOMEWHAT_LIKELY, UNCERTAIN, SOMEWHAT_UNLIKELY, UNLIKELY, CONDITIONAL',
  ),
  'confidence?': type('number').describe(
    "The model's confidence in this entity mention annotation. A number between 0 and 1.",
  ),
  'linkedEntities?': type(LinkedEntitySchema)
    .array()
    .describe(
      'linked_entities are candidate ontological concepts that this entity mention may refer to. They are sorted by decreasing confidence.',
    ),
  'mentionId?': type('string').describe(
    'mention_id uniquely identifies each entity mention in a single response.',
  ),
  'subject?': FeatureSchema.describe(
    'The subject this entity mention relates to. Its value is one of: PATIENT, FAMILY_MEMBER, OTHER',
  ),
  'temporalAssessment?': FeatureSchema.describe(
    'How this entity mention relates to the subject temporally. Its value is one of: CURRENT, CLINICAL_HISTORY, FAMILY_HISTORY, UPCOMING, ALLERGY',
  ),
  'text?': TextSpanSchema.describe('text is the location of the entity mention in the document.'),
  'type?': type('string').describe(
    'The semantic type of the entity: UNKNOWN_ENTITY_TYPE, ALONE, ANATOMICAL_STRUCTURE, ASSISTED_LIVING, BF_RESULT, BM_RESULT, BM_UNIT, BM_VALUE, BODY_FUNCTION, BODY_MEASUREMENT, COMPLIANT, DOESNOT_FOLLOWUP, FAMILY, FOLLOWSUP, LABORATORY_DATA, LAB_RESULT, LAB_UNIT, LAB_VALUE, MEDICAL_DEVICE, MEDICINE, MED_DOSE, MED_DURATION, MED_FORM, MED_FREQUENCY, MED_ROUTE, MED_STATUS, MED_STRENGTH, MED_TOTALDOSE, MED_UNIT, NON_COMPLIANT, OTHER_LIVINGSTATUS, PROBLEM, PROCEDURE, PROCEDURE_RESULT, PROC_METHOD, REASON_FOR_NONCOMPLIANCE, SEVERITY, SUBSTANCE_ABUSE, UNCLEAR_FOLLOWUP.',
  ),
}).describe('An entity mention in the document.')

export type EntityMention = typeof EntityMentionSchema.infer

export const EntityMentionRelationshipSchema = type({
  'confidence?': type('number').describe(
    "The model's confidence in this annotation. A number between 0 and 1.",
  ),
  'objectId?': type('string').describe('object_id is the id of the object entity mention.'),
  'subjectId?': type('string').describe('subject_id is the id of the subject entity mention.'),
}).describe('Defines directed relationship from one entity mention to another.')

export type EntityMentionRelationship = typeof EntityMentionRelationshipSchema.infer

export const AnalyzeEntitiesResponseSchema = type({
  'entities?': type(EntitySchema)
    .array()
    .describe(
      'The union of all the candidate entities that the entity_mentions in this response could link to. These are UMLS concepts or normalized mention content.',
    ),
  'entityMentions?': type(EntityMentionSchema)
    .array()
    .describe(
      'entity_mentions contains all the annotated medical entities that were mentioned in the provided document.',
    ),
  'relationships?': type(EntityMentionRelationshipSchema)
    .array()
    .describe(
      'relationships contains all the binary relationships that were identified between entity mentions within the provided document.',
    ),
}).describe('Includes recognized entity mentions and relationships between them.')

export type AnalyzeEntitiesResponse = typeof AnalyzeEntitiesResponseSchema.infer

export const CloudHealthcareSourceSchema = type({
  'name?': type('string').describe('Full path of a Cloud Healthcare API resource.'),
}).describe('Cloud Healthcare API resource.')

export type CloudHealthcareSource = typeof CloudHealthcareSourceSchema.infer

export const AnnotationSourceSchema = type({
  'cloudHealthcareSource?': CloudHealthcareSourceSchema.describe('Cloud Healthcare API resource.'),
}).describe('AnnotationSource holds the source information of the annotation.')

export type AnnotationSource = typeof AnnotationSourceSchema.infer

export const VertexSchema = type({
  'x?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('X coordinate.'),
  'y?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Y coordinate.'),
}).describe('A 2D coordinate in an image. The origin is the top-left.')

export type Vertex = typeof VertexSchema.infer

export const BoundingPolySchema = type({
  'label?': type('string').describe('A description of this polygon.'),
  'vertices?': type(VertexSchema).array().describe('List of the vertices of this polygon.'),
}).describe('A bounding polygon for the detected image annotation.')

export type BoundingPoly = typeof BoundingPolySchema.infer

export const ImageAnnotationSchema = type({
  'boundingPolys?': type(BoundingPolySchema)
    .array()
    .describe('The list of polygons outlining the sensitive regions in the image.'),
  'frameIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '0-based index of the image frame. For example, an image frame in a DICOM instance.',
  ),
}).describe('Image annotation.')

export type ImageAnnotation = typeof ImageAnnotationSchema.infer

export const ResourceAnnotationSchema = type({
  'label?': type('string').describe('A description of the annotation record.'),
}).describe('Resource level annotation.')

export type ResourceAnnotation = typeof ResourceAnnotationSchema.infer

export const FindingSchema = type({
  'end?': type('string').describe('Zero-based ending index of the found text, exclusively.'),
  'infoType?': type('string').describe(
    'The type of information stored in this text range. For example, HumanName, BirthDate, or Address.',
  ),
  'quote?': type('string').describe(
    'The snippet of the sensitive text. This field is only populated during deidentification if `store_quote` is set to true in DeidentifyConfig.',
  ),
  'start?': type('string').describe('Zero-based starting index of the found text, inclusively.'),
})

export type Finding = typeof FindingSchema.infer

export const DetailSchema = type({ 'findings?': type(FindingSchema).array() }).describe(
  'Contains multiple sensitive information findings for each resource slice.',
)

export type Detail = typeof DetailSchema.infer

export const SensitiveTextAnnotationSchema = type({
  'details?': type({ '[string]': DetailSchema }).describe(
    'Maps from a resource slice. For example, FHIR resource field path to a set of sensitive text findings. For example, Appointment.Narrative text1 --> {findings_1, findings_2, findings_3}',
  ),
}).describe('A TextAnnotation specifies a text range that includes sensitive information.')

export type SensitiveTextAnnotation = typeof SensitiveTextAnnotationSchema.infer

export const AnnotationSchema = type({
  'annotationSource?': AnnotationSourceSchema.describe('Details of the source.'),
  'customData?': type({ '[string]': 'string' }).describe(
    'Additional information for this annotation record, such as annotator and verifier information or study campaign.',
  ),
  'imageAnnotation?': ImageAnnotationSchema.describe(
    'Annotations for images. For example, bounding polygons.',
  ),
  'name?': type('string').describe(
    'Resource name of the Annotation, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/annotationStores/{annotation_store_id}/annotations/{annotation_id}`.',
  ),
  'resourceAnnotation?': ResourceAnnotationSchema.describe(
    'Annotations for resource. For example, classification tags.',
  ),
  'textAnnotation?': SensitiveTextAnnotationSchema.describe(
    'Annotations for sensitive texts. For example, a range that describes the location of sensitive text.',
  ),
}).describe('An annotation record.')

export type Annotation = typeof AnnotationSchema.infer

export const AnnotationConfigSchema = type({
  'annotationStoreName?': type('string').describe(
    'The name of the annotation store, in the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/annotationStores/{annotation_store_id}`). * The destination annotation store must be in the same project as the source data. De-identifying data across multiple projects is not supported. * The destination annotation store must exist when using DeidentifyDicomStore or DeidentifyFhirStore. DeidentifyDataset automatically creates the destination annotation store.',
  ),
  'storeQuote?': type('boolean').describe(
    'If set to true, the sensitive texts are included in SensitiveTextAnnotation of Annotation.',
  ),
}).describe('Specifies how to store annotations during de-identification operation.')

export type AnnotationConfig = typeof AnnotationConfigSchema.infer

export const AnnotationStoreSchema = type({
  'labels?': type({ '[string]': 'string' }).describe(
    'Optional. User-supplied key-value pairs used to organize Annotation stores. Label keys must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: \\p{Ll}\\p{Lo}{0,62} Label values must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} No more than 64 labels can be associated with a given store.',
  ),
  'name?': type('string').describe(
    'Resource name of the Annotation store, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/annotationStores/{annotation_store_id}`.',
  ),
}).describe(
  'An Annotation store that can store annotation resources such as labels and tags for text, image and audio.',
)

export type AnnotationStore = typeof AnnotationStoreSchema.infer

export const ArchiveUserDataMappingRequestSchema = type({}).describe(
  'Archives the specified User data mapping.',
)

export type ArchiveUserDataMappingRequest = typeof ArchiveUserDataMappingRequestSchema.infer

export const ArchiveUserDataMappingResponseSchema = type({}).describe(
  'Archives the specified User data mapping.',
)

export type ArchiveUserDataMappingResponse = typeof ArchiveUserDataMappingResponseSchema.infer

export const AttributeSchema = type({
  'attributeDefinitionId?': type('string').describe(
    'Indicates the name of an attribute defined in the consent store.',
  ),
  'values?': type('string[]').describe(
    'The value of the attribute. Must be an acceptable value as defined in the consent store. For example, if the consent store defines "data type" with acceptable values "questionnaire" and "step-count", when the attribute name is data type, this field must contain one of those values.',
  ),
}).describe(
  'An attribute value for a Consent or User data mapping. Each Attribute must have a corresponding AttributeDefinition in the consent store that defines the default and allowed values.',
)

export type Attribute = typeof AttributeSchema.infer

export const AttributeDefinitionSchema = type({
  'allowedValues?': type('string[]').describe(
    'Required. Possible values for the attribute. The number of allowed values must not exceed 500. An empty list is invalid. The list can only be expanded after creation.',
  ),
  'category?': type("'CATEGORY_UNSPECIFIED' | 'RESOURCE' | 'REQUEST'").describe(
    'Required. The category of the attribute. The value of this field cannot be changed after creation.',
  ),
  'consentDefaultValues?': type('string[]').describe(
    'Optional. Default values of the attribute in Consents. If no default values are specified, it defaults to an empty value.',
  ),
  'dataMappingDefaultValue?': type('string').describe(
    'Optional. Default value of the attribute in User data mappings. If no default value is specified, it defaults to an empty value. This field is only applicable to attributes of the category `RESOURCE`.',
  ),
  'description?': type('string').describe('Optional. A description of the attribute.'),
  'name?': type('string').describe(
    'Resource name of the Attribute definition, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}/attributeDefinitions/{attribute_definition_id}`. Cannot be changed after creation.',
  ),
}).describe('A client-defined consent attribute.')

export type AttributeDefinition = typeof AttributeDefinitionSchema.infer

export const AuditLogConfigSchema = type({
  'exemptedMembers?': type('string[]').describe(
    'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
  ),
  'logType?': type("'LOG_TYPE_UNSPECIFIED' | 'ADMIN_READ' | 'DATA_WRITE' | 'DATA_READ'").describe(
    'The log type that this config enables.',
  ),
}).describe(
  'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
)

export type AuditLogConfig = typeof AuditLogConfigSchema.infer

export const AuditConfigSchema = type({
  'auditLogConfigs?': type(AuditLogConfigSchema)
    .array()
    .describe('The configuration for logging of each type of permission.'),
  'service?': type('string').describe(
    'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
  ),
}).describe(
  'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
)

export type AuditConfig = typeof AuditConfigSchema.infer

export const SegmentSchema = type({
  'fields?': type({ '[string]': 'string' }).describe(
    'A mapping from the positional location to the value. The key string uses zero-based indexes separated by dots to identify Fields, components and sub-components. A bracket notation is also used to identify different instances of a repeated field. Regex for key: (\\d+)(\\[\\d+\\])?(.\\d+)?(.\\d+)? Examples of (key, value) pairs: * (0.1, "hemoglobin") denotes that the first component of Field 0 has the value "hemoglobin". * (1.1.2, "CBC") denotes that the second sub-component of the first component of Field 1 has the value "CBC". * (1[0].1, "HbA1c") denotes that the first component of the first Instance of Field 1, which is repeated, has the value "HbA1c".',
  ),
  'segmentId?': type('string').describe(
    'A string that indicates the type of segment. For example, EVN or PID.',
  ),
  'setId?': type('string').describe(
    "Set ID for segments that can be in a set. This can be empty if it's missing or isn't applicable.",
  ),
}).describe('A segment in a structured format.')

export type Segment = typeof SegmentSchema.infer

export const ParsedDataSchema = type({ 'segments?': type(SegmentSchema).array() }).describe(
  'The content of an HL7v2 message in a structured format.',
)

export type ParsedData = typeof ParsedDataSchema.infer

export const PatientIdSchema = type({
  'type?': type('string').describe('ID type. For example, MRN or NHS.'),
  'value?': type('string').describe("The patient's unique identifier."),
}).describe('A patient identifier and associated type.')

export type PatientId = typeof PatientIdSchema.infer

export const SchematizedDataSchema = type({
  'data?': type('string').describe('JSON output of the parser.'),
  'error?': type('string').describe('The error output of the parser.'),
}).describe('The content of an HL7v2 message in a structured format as specified by a schema.')

export type SchematizedData = typeof SchematizedDataSchema.infer

export const MessageSchema = type({
  'createTime?': type('string').describe(
    'Output only. The datetime when the message was created. Set by the server.',
  ),
  'data?': type('string').describe('Raw message bytes.'),
  'labels?': type({ '[string]': 'string' }).describe(
    'User-supplied key-value pairs used to organize HL7v2 stores. Label keys must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: \\p{Ll}\\p{Lo}{0,62} Label values are optional, must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} No more than 64 labels can be associated with a given store.',
  ),
  'messageType?': type('string').describe('The message type for this message. MSH-9.1.'),
  'name?': type('string').describe(
    'Resource name of the Message, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/hl7V2Stores/{hl7_v2_store_id}/messages/{message_id}`. Assigned by the server.',
  ),
  'parsedData?': ParsedDataSchema.describe(
    'Output only. The parsed version of the raw message data.',
  ),
  'patientIds?': type(PatientIdSchema)
    .array()
    .describe('All patient IDs listed in the PID-2, PID-3, and PID-4 segments of this message.'),
  'schematizedData?': SchematizedDataSchema.describe(
    "The parsed version of the raw message data schematized according to this store's schemas and type definitions.",
  ),
  'sendFacility?': type('string').describe('The hospital that this message came from. MSH-4.'),
  'sendTime?': type('string').describe(
    'The datetime the sending application sent this message. MSH-7.',
  ),
}).describe(
  'A complete HL7v2 message. See [Introduction to HL7 Standards] (https://www.hl7.org/implement/standards/index.cfm?ref=common) for details on the standard.',
)

export type Message = typeof MessageSchema.infer

export const BatchGetMessagesResponseSchema = type({
  'messages?': type(MessageSchema)
    .array()
    .describe('The returned Messages. See `MessageView` for populated fields.'),
}).describe('Gets multiple messages in a specified HL7v2 store.')

export type BatchGetMessagesResponse = typeof BatchGetMessagesResponseSchema.infer

export const ExprSchema = type({
  'description?': type('string').describe(
    'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
  ),
  'expression?': type('string').describe(
    'Textual representation of an expression in Common Expression Language syntax.',
  ),
  'location?': type('string').describe(
    'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
  ),
  'title?': type('string').describe(
    'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
  ),
}).describe(
  'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
)

export type Expr = typeof ExprSchema.infer

export const BindingSchema = type({
  'condition?': ExprSchema.describe(
    'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
  ),
  'members?': type('string[]').describe(
    'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
  ),
  'role?': type('string').describe(
    'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
  ),
}).describe('Associates `members`, or principals, with a `role`.')

export type Binding = typeof BindingSchema.infer

export const CancelOperationRequestSchema = type({}).describe(
  'The request message for Operations.CancelOperation.',
)

export type CancelOperationRequest = typeof CancelOperationRequestSchema.infer

export const CharacterMaskConfigSchema = type({
  'maskingCharacter?': type('string').describe(
    'Character to mask the sensitive values. If not supplied, defaults to "*".',
  ),
}).describe('Mask a string by replacing its characters with a fixed character.')

export type CharacterMaskConfig = typeof CharacterMaskConfigSchema.infer

export const CharacterMaskFieldSchema = type({}).describe(
  'Replace field value with masking character. Supported [types](https://www.hl7.org/fhir/datatypes.html): Code, Decimal, HumanName, Id, LanguageCode, Markdown, Oid, String, Uri, Uuid, Xhtml',
)

export type CharacterMaskField = typeof CharacterMaskFieldSchema.infer

export const ConsentListSchema = type({
  'consents?': type('string[]').describe(
    'The resource names of the Consents to evaluate against, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}/consents/{consent_id}`.',
  ),
}).describe('List of resource names of Consent resources.')

export type ConsentList = typeof ConsentListSchema.infer

export const CheckDataAccessRequestSchema = type({
  'consentList?': ConsentListSchema.describe(
    'Optional. Specific Consents to evaluate the access request against. These Consents must have the same `user_id` as the evaluated User data mapping, must exist in the current `consent_store`, and have a `state` of either `ACTIVE` or `DRAFT`. A maximum of 100 Consents can be provided here. If no selection is specified, the access request is evaluated against all `ACTIVE` unexpired Consents with the same `user_id` as the evaluated User data mapping.',
  ),
  'dataId?': type('string').describe(
    'Required. The unique identifier of the resource to check access for. This identifier must correspond to a User data mapping in the given consent store.',
  ),
  'requestAttributes?': type({ '[string]': 'string' }).describe(
    'The values of request attributes associated with this access request.',
  ),
  'responseView?': type("'RESPONSE_VIEW_UNSPECIFIED' | 'BASIC' | 'FULL'").describe(
    'Optional. The view for CheckDataAccessResponse. If unspecified, defaults to `BASIC` and returns `consented` as `TRUE` or `FALSE`.',
  ),
}).describe(
  'Checks if a particular data_id of a User data mapping in the given consent store is consented for a given use.',
)

export type CheckDataAccessRequest = typeof CheckDataAccessRequestSchema.infer

export const ConsentEvaluationSchema = type({
  'evaluationResult?': type(
    "'EVALUATION_RESULT_UNSPECIFIED' | 'NOT_APPLICABLE' | 'NO_MATCHING_POLICY' | 'NO_SATISFIED_POLICY' | 'HAS_SATISFIED_POLICY'",
  ).describe('The evaluation result.'),
}).describe('The detailed evaluation of a particular Consent.')

export type ConsentEvaluation = typeof ConsentEvaluationSchema.infer

export const CheckDataAccessResponseSchema = type({
  'consentDetails?': type({ '[string]': ConsentEvaluationSchema }).describe(
    'The resource names of all evaluated Consents mapped to their evaluation.',
  ),
  'consented?': type('boolean').describe(
    'Whether the requested resource is consented for the given use.',
  ),
}).describe(
  'Checks if a particular data_id of a User data mapping in the given consent store is consented for a given use.',
)

export type CheckDataAccessResponse = typeof CheckDataAccessResponseSchema.infer

export const CleanDescriptorsOptionSchema = type({}).describe(
  'This option is based on the DICOM Standard\'s [Clean Descriptors Option](http://dicom.nema.org/medical/dicom/2018e/output/chtml/part15/sect_E.3.5.html), and the `CleanText` `Action` is applied to all the specified fields. When cleaning text, the process attempts to transform phrases matching any of the tags marked for removal (action codes D, Z, X, and U) in the [Basic Profile](http://dicom.nema.org/medical/dicom/2018e/output/chtml/part15/chapter_E.html). These contextual phrases are replaced with the token "[CTX]". This option uses an additional `InfoType` during inspection.',
)

export type CleanDescriptorsOption = typeof CleanDescriptorsOptionSchema.infer

export const CleanTextFieldSchema = type({}).describe(
  'Inspect text and transform sensitive text. Configure using `TextConfig`. Supported [types](https://www.hl7.org/fhir/datatypes.html): Code, Date, DateTime, Decimal, HumanName, Id, LanguageCode, Markdown, Oid, String, Uri, Uuid, Xhtml',
)

export type CleanTextField = typeof CleanTextFieldSchema.infer

export const ConfigureSearchRequestSchema = type({
  'canonicalUrls?': type('string[]').describe(
    'The canonical URLs of the search parameters that are intended to be used for the FHIR store. See https://www.hl7.org/fhir/references.html#canonical for explanation on FHIR canonical urls',
  ),
  'validateOnly?': type('boolean').describe(
    'If `validate_only` is set to true, the method will compile all the search parameters without actually setting the search config for the store and triggering the reindex.',
  ),
}).describe('Request to configure the search parameters for the specified FHIR store.')

export type ConfigureSearchRequest = typeof ConfigureSearchRequestSchema.infer

export const GoogleCloudHealthcareV1beta1ConsentPolicySchema = type({
  'authorizationRule?': ExprSchema.describe(
    'Required. The request conditions to meet to grant access. In addition to any supported comparison operators, authorization rules may have `IN` operator as well as at most 10 logical operators that are limited to `AND` (`&&`), `OR` (`||`).',
  ),
  'resourceAttributes?': type(AttributeSchema)
    .array()
    .describe(
      'The resources that this policy applies to. A resource is a match if it matches all the attributes listed here. If empty, this policy applies to all User data mappings for the given user.',
    ),
}).describe(
  "Represents a user's consent in terms of the resources that can be accessed and under what conditions.",
)

export type GoogleCloudHealthcareV1beta1ConsentPolicy =
  typeof GoogleCloudHealthcareV1beta1ConsentPolicySchema.infer

export const ConsentSchema = type({
  'consentArtifact?': type('string').describe(
    "Required. The resource name of the Consent artifact that contains proof of the end user's consent, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}/consentArtifacts/{consent_artifact_id}`.",
  ),
  'expireTime?': type('string').describe(
    'Timestamp in UTC of when this Consent is considered expired.',
  ),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Optional. User-supplied key-value pairs used to organize Consent resources. Metadata keys must: - be between 1 and 63 characters long - have a UTF-8 encoding of maximum 128 bytes - begin with a letter - consist of up to 63 characters including lowercase letters, numeric characters, underscores, and dashes Metadata values must be: - be between 1 and 63 characters long - have a UTF-8 encoding of maximum 128 bytes - consist of up to 63 characters including lowercase letters, numeric characters, underscores, and dashes No more than 64 metadata entries can be associated with a given consent.',
  ),
  'name?': type('string').describe(
    'Resource name of the Consent, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}/consents/{consent_id}`. Cannot be changed after creation.',
  ),
  'policies?': type(GoogleCloudHealthcareV1beta1ConsentPolicySchema)
    .array()
    .describe(
      "Optional. Represents a user's consent in terms of the resources that can be accessed and under what conditions.",
    ),
  'revisionCreateTime?': type('string').describe(
    'Output only. The timestamp that the revision was created.',
  ),
  'revisionId?': type('string').describe(
    "Output only. The revision ID of the Consent. The format is an 8-character hexadecimal string. Refer to a specific revision of a Consent by appending `@{revision_id}` to the Consent's resource name.",
  ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'ACTIVE' | 'ARCHIVED' | 'REVOKED' | 'DRAFT' | 'REJECTED'",
  ).describe('Required. Indicates the current state of this Consent.'),
  'ttl?': type('string').describe(
    'Input only. The time to live for this Consent from when it is created.',
  ),
  'userId?': type('string').describe("Required. User's UUID provided by the client."),
}).describe("Represents a user's consent.")

export type Consent = typeof ConsentSchema.infer

export const ImageSchema = type({
  'gcsUri?': type('string').describe(
    'Input only. Points to a Cloud Storage URI containing the consent artifact content. The URI must be in the following format: `gs://{bucket_id}/{object_id}`. The Cloud Healthcare API service account must have the `roles/storage.objectViewer` Cloud IAM role for this Cloud Storage location. The consent artifact content at this URI is copied to a Cloud Storage location managed by the Cloud Healthcare API. Responses to fetching requests return the consent artifact content in raw_bytes.',
  ),
  'rawBytes?': type('string').describe(
    'Consent artifact content represented as a stream of bytes. This field is populated when returned in GetConsentArtifact response, but not included in CreateConsentArtifact and ListConsentArtifact response.',
  ),
}).describe('Raw bytes representing consent artifact content.')

export type Image = typeof ImageSchema.infer

export const SignatureSchema = type({
  'image?': ImageSchema.describe("Optional. An image of the user's signature."),
  'metadata?': type({ '[string]': 'string' }).describe(
    "Optional. Metadata associated with the user's signature. For example, the user's name or the user's title.",
  ),
  'signatureTime?': type('string').describe('Optional. Timestamp of the signature.'),
  'userId?': type('string').describe("Required. User's UUID provided by the client."),
}).describe('User signature.')

export type Signature = typeof SignatureSchema.infer

export const ConsentArtifactSchema = type({
  'consentContentScreenshots?': type(ImageSchema)
    .array()
    .describe(
      "Optional. Screenshots, PDFs, or other binary information documenting the user's consent.",
    ),
  'consentContentVersion?': type('string').describe(
    'Optional. An string indicating the version of the consent information shown to the user.',
  ),
  'guardianSignature?': SignatureSchema.describe('Optional. A signature from a guardian.'),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Optional. Metadata associated with the Consent artifact. For example, the consent locale or user agent version.',
  ),
  'name?': type('string').describe(
    'Resource name of the Consent artifact, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}/consentArtifacts/{consent_artifact_id}`. Cannot be changed after creation.',
  ),
  'userId?': type('string').describe("Required. User's UUID provided by the client."),
  'userSignature?': SignatureSchema.describe("Optional. User's signature."),
  'witnessSignature?': SignatureSchema.describe('Optional. A signature from a witness.'),
}).describe("Documentation of a user's consent.")

export type ConsentArtifact = typeof ConsentArtifactSchema.infer

export const ConsentStoreSchema = type({
  'defaultConsentTtl?': type('string').describe(
    'Optional. Default time to live for Consents created in this store. Must be at least 24 hours. Updating this field will not affect the expiration time of existing consents.',
  ),
  'enableConsentCreateOnUpdate?': type('boolean').describe(
    'Optional. If `true`, UpdateConsent creates the Consent if it does not already exist. If unspecified, defaults to `false`.',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Optional. User-supplied key-value pairs used to organize consent stores. Label keys must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: \\p{Ll}\\p{Lo}{0,62}. Label values must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63}. No more than 64 labels can be associated with a given store. For more information: https://cloud.google.com/healthcare/docs/how-tos/labeling-resources',
  ),
  'name?': type('string').describe(
    'Resource name of the consent store, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}`. Cannot be changed after creation.',
  ),
}).describe('Represents a consent store.')

export type ConsentStore = typeof ConsentStoreSchema.infer

export const ContextualDeidConfigSchema = type({}).describe(
  'The fields that aren\'t marked `Keep` or `CleanText` in the `BASIC` profile are collected into a contextual phrase list. For fields marked `CleanText`, the process attempts to transform phrases matching these contextual entries. These contextual phrases are replaced with the token "[CTX]". This feature uses an additional InfoType during inspection.',
)

export type ContextualDeidConfig = typeof ContextualDeidConfigSchema.infer

export const CreateMessageRequestSchema = type({
  'message?': MessageSchema.describe('HL7v2 message.'),
}).describe('Creates a new message.')

export type CreateMessageRequest = typeof CreateMessageRequestSchema.infer

export const KmsWrappedCryptoKeySchema = type({
  'cryptoKey?': type('string').describe(
    'Required. The resource name of the KMS CryptoKey to use for unwrapping. For example, `projects/{project_id}/locations/{location_id}/keyRings/{keyring}/cryptoKeys/{key}`.',
  ),
  'wrappedKey?': type('string').describe('Required. The wrapped data crypto key.'),
}).describe(
  "Include to use an existing data crypto key wrapped by KMS. The wrapped key must be a 128-, 192-, or 256-bit key. The key must grant the Cloud IAM permission `cloudkms.cryptoKeyVersions.useToDecrypt` to the project's Cloud Healthcare Service Agent service account. For more information, see [Creating a wrapped key] (https://cloud.google.com/dlp/docs/create-wrapped-key).",
)

export type KmsWrappedCryptoKey = typeof KmsWrappedCryptoKeySchema.infer

export const CryptoHashConfigSchema = type({
  'cryptoKey?': type('string').describe(
    'An AES 128/192/256 bit key. Causes the hash to be computed based on this key. A default key is generated for each Deidentify operation and is used when neither `crypto_key` nor `kms_wrapped` is specified. Must not be set if `kms_wrapped` is set.',
  ),
  'kmsWrapped?': KmsWrappedCryptoKeySchema.describe(
    'KMS wrapped key. Must not be set if `crypto_key` is set.',
  ),
}).describe(
  'Pseudonymization method that generates surrogates via cryptographic hashing. Uses SHA-256. Outputs a base64-encoded representation of the hashed output. For example, `L7k0BHmF1ha5U3NfGykjro4xWi1MPVQPjhMAZbSV9mM=`.',
)

export type CryptoHashConfig = typeof CryptoHashConfigSchema.infer

export const CryptoHashFieldSchema = type({}).describe(
  'Replace field value with a hash of that value. Supported [types](https://www.hl7.org/fhir/datatypes.html): Code, Decimal, HumanName, Id, LanguageCode, Markdown, Oid, String, Uri, Uuid, Xhtml',
)

export type CryptoHashField = typeof CryptoHashFieldSchema.infer

export const DatasetSchema = type({
  'name?': type('string').describe(
    'Resource name of the dataset, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}`.',
  ),
  'timeZone?': type('string').describe(
    'The default timezone used by this dataset. Must be a either a valid IANA time zone name such as "America/New_York" or empty, which defaults to UTC. This is used for parsing times in resources, such as HL7 messages, where no explicit timezone is specified.',
  ),
}).describe(
  'A message representing a health dataset. A health dataset represents a collection of healthcare data pertaining to one or more patients. This may include multiple modalities of healthcare data, such as electronic medical records or medical imaging data.',
)

export type Dataset = typeof DatasetSchema.infer

export const DateShiftConfigSchema = type({
  'cryptoKey?': type('string').describe(
    'An AES 128/192/256 bit key. The date shift is computed based on this key and the patient ID. If the patient ID is empty for a DICOM resource, the date shift is computed based on this key and the study instance UID. If `crypto_key` is not set, then `kms_wrapped` is used to calculate the date shift. If neither is set, a default key is generated for each de-identify operation. Must not be set if `kms_wrapped` is set.',
  ),
  'kmsWrapped?': KmsWrappedCryptoKeySchema.describe(
    'KMS wrapped key. If `kms_wrapped` is not set, then `crypto_key` is used to calculate the date shift. If neither is set, a default key is generated for each de-identify operation. Must not be set if `crypto_key` is set.',
  ),
}).describe(
  'Shift a date forward or backward in time by a random amount which is consistent for a given patient and crypto key combination.',
)

export type DateShiftConfig = typeof DateShiftConfigSchema.infer

export const DateShiftFieldSchema = type({}).describe(
  'Shift the date by a randomized number of days. See [date shifting](https://cloud.google.com/dlp/docs/concepts-date-shifting) for more information. Supported [types](https://www.hl7.org/fhir/datatypes.html): Date, DateTime',
)

export type DateShiftField = typeof DateShiftFieldSchema.infer

export const TagFilterListSchema = type({
  'tags?': type('string[]').describe(
    'Tags to be filtered. Tags must be DICOM Data Elements, File Meta Elements, or Directory Structuring Elements, as defined at: http://dicom.nema.org/medical/dicom/current/output/html/part06.html#table_6-1,. They may be provided by "Keyword" or "Tag". For example, "PatientID", "00100010".',
  ),
}).describe('List of tags to be filtered.')

export type TagFilterList = typeof TagFilterListSchema.infer

export const DicomConfigSchema = type({
  'filterProfile?': type(
    "'TAG_FILTER_PROFILE_UNSPECIFIED' | 'MINIMAL_KEEP_LIST_PROFILE' | 'ATTRIBUTE_CONFIDENTIALITY_BASIC_PROFILE' | 'KEEP_ALL_PROFILE' | 'DEIDENTIFY_TAG_CONTENTS'",
  ).describe('Tag filtering profile that determines which tags to keep/remove.'),
  'keepList?': TagFilterListSchema.describe('List of tags to keep. Remove all other tags.'),
  'removeList?': TagFilterListSchema.describe('List of tags to remove. Keep all other tags.'),
  'skipIdRedaction?': type('boolean').describe(
    'If true, skip replacing StudyInstanceUID, SeriesInstanceUID, SOPInstanceUID, and MediaStorageSOPInstanceUID and leave them untouched. The Cloud Healthcare API regenerates these UIDs by default based on the DICOM Standard\'s reasoning: "Whilst these UIDs cannot be mapped directly to an individual out of context, given access to the original images, or to a database of the original images containing the UIDs, it would be possible to recover the individual\'s identity." http://dicom.nema.org/medical/dicom/current/output/chtml/part15/sect_E.3.9.html',
  ),
}).describe('Specifies the parameters needed for de-identification of DICOM stores.')

export type DicomConfig = typeof DicomConfigSchema.infer

export const OptionsSchema = type({
  'cleanDescriptors?': CleanDescriptorsOptionSchema.describe('Set Clean Descriptors Option.'),
  'cleanImage?': ImageConfigSchema.describe(
    'Apply `Action.clean_image` to [`PixelData`](http://dicom.nema.org/medical/dicom/2018e/output/chtml/part06/chapter_6.html) as configured.',
  ),
  'primaryIds?': type("'PRIMARY_IDS_OPTION_UNSPECIFIED' | 'KEEP' | 'REGEN'").describe(
    'Set `Action` for [`StudyInstanceUID`, `SeriesInstanceUID`, `SOPInstanceUID`, and `MediaStorageSOPInstanceUID`](http://dicom.nema.org/medical/dicom/2018e/output/chtml/part06/chapter_6.html).',
  ),
}).describe('Specifies additional options to apply to the base profile.')

export type Options = typeof OptionsSchema.infer

export const DicomTagConfigSchema = type({
  'actions?': type(ActionSchema)
    .array()
    .describe(
      'Specifies custom tag selections and `Actions` to apply to them. Overrides `options` and `profile`. Conflicting `Actions` are applied in the order given.',
    ),
  'options?': OptionsSchema.describe(
    'Specifies additional options to apply, overriding the base `profile`.',
  ),
  'profileType?': type(
    "'PROFILE_TYPE_UNSPECIFIED' | 'MINIMAL_KEEP_LIST_PROFILE' | 'ATTRIBUTE_CONFIDENTIALITY_BASIC_PROFILE' | 'KEEP_ALL_PROFILE' | 'DEIDENTIFY_TAG_CONTENTS'",
  ).describe('Base profile type for handling DICOM tags.'),
}).describe('Specifies the parameters needed for the de-identification of DICOM stores.')

export type DicomTagConfig = typeof DicomTagConfigSchema.infer

export const FieldMetadataSchema = type({
  'action?': type(
    "'ACTION_UNSPECIFIED' | 'TRANSFORM' | 'INSPECT_AND_TRANSFORM' | 'DO_NOT_TRANSFORM'",
  ).describe('Deidentify action for one field.'),
  'paths?': type('string[]').describe(
    'List of paths to FHIR fields to redact. Each path is a period-separated list where each component is either a field name or FHIR type name. All types begin with an upper case letter. For example, the resource field "Patient.Address.city", which uses a string type, can be matched by "Patient.Address.String". Path also supports partial matching. For example, "Patient.Address.city" can be matched by "Address.city" (Patient omitted). Partial matching and type matching can be combined. For example, "Patient.Address.city" can be matched by "Address.String". For "choice" types (those defined in the FHIR spec with the form: field[x]), use two separate components. For example, "deceasedAge.unit" is matched by "Deceased.Age.unit". Supported types are: AdministrativeGenderCode, Base64Binary, Boolean, Code, Date, DateTime, Decimal, HumanName, Id, Instant, Integer, LanguageCode, Markdown, Oid, PositiveInt, String, UnsignedInt, Uri, Uuid, Xhtml. The sub-type for HumanName(for example HumanName.given, HumanName.family) can be omitted.',
  ),
}).describe(
  'Specifies FHIR paths to match, and how to handle de-identification of matching fields.',
)

export type FieldMetadata = typeof FieldMetadataSchema.infer

export const FhirConfigSchema = type({
  'defaultKeepExtensions?': type('boolean').describe(
    "The behaviour for handling FHIR extensions that aren't otherwise specified for de-identification. If true, all extensions are preserved during de-identification by default. If false or unspecified, all extensions are removed during de-identification by default.",
  ),
  'fieldMetadataList?': type(FieldMetadataSchema)
    .array()
    .describe(
      'Specifies FHIR paths to match and how to transform them. Any field that is not matched by a FieldMetadata is passed through to the output dataset unmodified. All extensions will be processed according to `default_keep_extensions`. If a field can be matched by more than one FieldMetadata, the first FieldMetadata.Action is applied.',
    ),
}).describe('Specifies how to handle de-identification of a FHIR store.')

export type FhirConfig = typeof FhirConfigSchema.infer

export const KeepFieldSchema = type({}).describe('Keep field unchanged.')

export type KeepField = typeof KeepFieldSchema.infer

export const RemoveFieldSchema = type({}).describe('Remove field.')

export type RemoveField = typeof RemoveFieldSchema.infer

export const GoogleCloudHealthcareV1beta1DeidentifyFieldMetadataSchema = type({
  'characterMaskField?': CharacterMaskFieldSchema.describe(
    "Replace the field's value with a masking character. Supported [types](https://www.hl7.org/fhir/datatypes.html): Code, Decimal, HumanName, Id, LanguageCode, Markdown, Oid, String, Uri, Uuid, Xhtml",
  ),
  'cleanTextField?': CleanTextFieldSchema.describe(
    "Inspect the field's text and transform sensitive text. Configure using `TextConfig`. Supported [types](https://www.hl7.org/fhir/datatypes.html): Code, Date, DateTime, Decimal, HumanName, Id, LanguageCode, Markdown, Oid, String, Uri, Uuid, Xhtml",
  ),
  'cryptoHashField?': CryptoHashFieldSchema.describe(
    'Replace field value with a hash of that value. Supported [types](https://www.hl7.org/fhir/datatypes.html): Code, Decimal, HumanName, Id, LanguageCode, Markdown, Oid, String, Uri, Uuid, Xhtml',
  ),
  'dateShiftField?': DateShiftFieldSchema.describe(
    'Shift the date by a randomized number of days. See [date shifting](https://cloud.google.com/dlp/docs/concepts-date-shifting) for more information. Supported [types](https://www.hl7.org/fhir/datatypes.html): Date, DateTime',
  ),
  'keepField?': KeepFieldSchema.describe('Keep the field unchanged.'),
  'paths?': type('string[]').describe(
    'List of paths to FHIR fields to redact. Each path is a period-separated list where each component is either a field name or FHIR type name. All types begin with an upper case letter. For example, the resource field "Patient.Address.city", which uses a string type, can be matched by "Patient.Address.String". Path also supports partialkk matching. For example, "Patient.Address.city" can be matched by "Address.city" (Patient omitted). Partial matching and type matching can be combined, for example "Patient.Address.city" can be matched by "Address.String". For "choice" types (those defined in the FHIR spec with the form: field[x]), use two separate components. For example, "deceasedAge.unit" is matched by "Deceased.Age.unit". Supported [types](https://www.hl7.org/fhir/datatypes.html) are: AdministrativeGenderCode, Base64Binary, Boolean, Code, Date, DateTime, Decimal, HumanName, Id, Instant, Integer, LanguageCode, Markdown, Oid, PositiveInt, String, UnsignedInt, Uri, Uuid, Xhtml. The sub-type for HumanName (for example HumanName.given, HumanName.family) can be omitted.',
  ),
  'removeField?': RemoveFieldSchema.describe('Remove the field.'),
}).describe(
  'Specifies the FHIR paths to match and how to handle the de-identification of matching fields.',
)

export type GoogleCloudHealthcareV1beta1DeidentifyFieldMetadata =
  typeof GoogleCloudHealthcareV1beta1DeidentifyFieldMetadataSchema.infer

export const KeepExtensionsConfigSchema = type({}).describe(
  "The behaviour for handling FHIR extensions that aren't otherwise specified for de-identification. If provided, all extensions are preserved during de-identification by default. If unspecified, all extensions are removed during de-identification by default.",
)

export type KeepExtensionsConfig = typeof KeepExtensionsConfigSchema.infer

export const GoogleCloudHealthcareV1beta1DeidentifyOptionsSchema = type({
  'characterMaskConfig?': CharacterMaskConfigSchema.describe(
    'Character mask config for `CharacterMaskField` `FieldMetadatas`.',
  ),
  'contextualDeid?': ContextualDeidConfigSchema.describe('Configure contextual de-id.'),
  'cryptoHashConfig?': CryptoHashConfigSchema.describe(
    'Crypo hash config for `CharacterMaskField` `FieldMetadatas`.',
  ),
  'dateShiftConfig?': DateShiftConfigSchema.describe(
    'Date shifting config for `CharacterMaskField` `FieldMetadatas`.',
  ),
  'keepExtensions?': KeepExtensionsConfigSchema.describe(
    'Configure keeping extensions by default.',
  ),
}).describe('Specifies additional options to apply to the base `profile`.')

export type GoogleCloudHealthcareV1beta1DeidentifyOptions =
  typeof GoogleCloudHealthcareV1beta1DeidentifyOptionsSchema.infer

export const FhirFieldConfigSchema = type({
  'fieldMetadataList?': type(GoogleCloudHealthcareV1beta1DeidentifyFieldMetadataSchema)
    .array()
    .describe(
      'Specifies FHIR paths to match and how to transform them. Any field that is not matched by a `FieldMetadata` is passed through to the output dataset unmodified. All extensions will be processed according to `keep_extensions`. If a field can be matched by more than one `FieldMetadata`, the first `FieldMetadata.Action` is applied. Overrides `options` and `profile`.',
    ),
  'options?': GoogleCloudHealthcareV1beta1DeidentifyOptionsSchema.describe(
    'Specifies additional options, overriding the base `profile`.',
  ),
  'profileType?': type("'PROFILE_TYPE_UNSPECIFIED' | 'KEEP_ALL' | 'BASIC' | 'CLEAN_ALL'").describe(
    'Base profile type for handling FHIR fields.',
  ),
}).describe('Specifies how to handle the de-identification of a FHIR store.')

export type FhirFieldConfig = typeof FhirFieldConfigSchema.infer

export const FhirOutputSchema = type({
  'fhirStore?': type('string').describe(
    "Name of the output FHIR store, which must already exist. You must grant the healthcare.fhirResources.update permission on the destination store to your project's **Cloud Healthcare Service Agent** [service account](https://cloud.google.com/healthcare/docs/how-tos/permissions-healthcare-api-gcp-products#the_cloud_healthcare_service_agent). The destination store must set `enable_update_create` to true. The destination store must use FHIR version R4. Writing these resources will consume FHIR operations quota from the project containing the source data. De-identify operation metadata is only generated for DICOM de-identification operations.",
  ),
}).describe('Details about the FHIR store to write the output to.')

export type FhirOutput = typeof FhirOutputSchema.infer

export const DeidentifyOperationMetadataSchema = type({
  'fhirOutput?': FhirOutputSchema.describe('Details about the FHIR store to write the output to.'),
}).describe('Details about the work the de-identify operation performed.')

export type DeidentifyOperationMetadata = typeof DeidentifyOperationMetadataSchema.infer

export const RedactConfigSchema = type({}).describe(
  'Define how to redact sensitive values. Default behaviour is erase. For example, "My name is Jane." becomes "My name is ."',
)

export type RedactConfig = typeof RedactConfigSchema.infer

export const ReplaceWithInfoTypeConfigSchema = type({}).describe(
  'When using the INSPECT_AND_TRANSFORM action, each match is replaced with the name of the info_type. For example, "My name is Jane" becomes "My name is [PERSON_NAME]." The TRANSFORM action is equivalent to redacting.',
)

export type ReplaceWithInfoTypeConfig = typeof ReplaceWithInfoTypeConfigSchema.infer

export const InfoTypeTransformationSchema = type({
  'characterMaskConfig?': CharacterMaskConfigSchema.describe('Config for character mask.'),
  'cryptoHashConfig?': CryptoHashConfigSchema.describe('Config for crypto hash.'),
  'dateShiftConfig?': DateShiftConfigSchema.describe('Config for date shift.'),
  'infoTypes?': type('string[]').describe(
    '`InfoTypes` to apply this transformation to. If this is not specified, this transformation becomes the default transformation, and is used for any `info_type` that is not specified in another transformation.',
  ),
  'redactConfig?': RedactConfigSchema.describe('Config for text redaction.'),
  'replaceWithInfoTypeConfig?': ReplaceWithInfoTypeConfigSchema.describe(
    'Config for replace with InfoType.',
  ),
}).describe('A transformation to apply to text that is identified as a specific info_type.')

export type InfoTypeTransformation = typeof InfoTypeTransformationSchema.infer

export const TextConfigSchema = type({
  'additionalTransformations?': type(InfoTypeTransformationSchema)
    .array()
    .describe('Additional transformations to apply to the detected data, overriding `profile`.'),
  'excludeInfoTypes?': type('string[]').describe(
    'InfoTypes to skip transforming, overriding `profile`.',
  ),
  'profileType?': type("'PROFILE_TYPE_UNSPECIFIED' | 'EMPTY' | 'BASIC'").describe(
    'Base profile type for text transformation.',
  ),
  'transformations?': type(InfoTypeTransformationSchema)
    .array()
    .describe(
      'The transformations to apply to the detected data. Deprecated. Use `additional_transformations` instead.',
    ),
}).describe('Configures how to transform sensitive text `InfoTypes`.')

export type TextConfig = typeof TextConfigSchema.infer

export const DeidentifyConfigSchema = type({
  'annotation?': AnnotationConfigSchema.describe(
    'Configures how annotations, meaning that the location and infoType of sensitive information findings, are created during de-identification. If unspecified, no annotations are created.',
  ),
  'dicom?': DicomConfigSchema.describe(
    'Configures de-id of application/DICOM content. Deprecated. Use `dicom_tag_config` instead.',
  ),
  'dicomTagConfig?': DicomTagConfigSchema.describe(
    'Configures de-id of application/DICOM content.',
  ),
  'fhir?': FhirConfigSchema.describe(
    'Configures de-id of application/FHIR content. Deprecated. Use `fhir_field_config` instead.',
  ),
  'fhirFieldConfig?': FhirFieldConfigSchema.describe(
    'Configures de-id of application/FHIR content.',
  ),
  'image?': ImageConfigSchema.describe(
    'Configures the de-identification of image pixels in the source_dataset. Deprecated. Use `dicom_tag_config.options.clean_image` instead.',
  ),
  'operationMetadata?': DeidentifyOperationMetadataSchema.describe(
    'Details about the work the de-identify operation performed.',
  ),
  'text?': TextConfigSchema.describe(
    'Configures de-identification of text wherever it is found in the source_dataset.',
  ),
}).describe(
  'Configures de-id options specific to different types of content. Each submessage customizes the handling of an https://tools.ietf.org/html/rfc6838 media type or subtype. Configs are applied in a nested manner at runtime.',
)

export type DeidentifyConfig = typeof DeidentifyConfigSchema.infer

export const DeidentifiedStoreDestinationSchema = type({
  'config?': DeidentifyConfigSchema.describe(
    'The configuration to use when de-identifying resources that are added to this store.',
  ),
  'store?': type('string').describe(
    'The full resource name of a Cloud Healthcare FHIR store, for example, `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/fhirStores/{fhir_store_id}`.',
  ),
}).describe('Contains configuration for streaming de-identified FHIR export.')

export type DeidentifiedStoreDestination = typeof DeidentifiedStoreDestinationSchema.infer

export const DeidentifyDatasetRequestSchema = type({
  'config?': DeidentifyConfigSchema.describe(
    'Deidentify configuration. Only one of `config` and `gcs_config_uri` can be specified.',
  ),
  'destinationDataset?': type('string').describe(
    'The name of the dataset resource to create and write the redacted data to. * The destination dataset must not exist. * The destination dataset must be in the same location as the source dataset. De-identifying data across multiple locations is not supported.',
  ),
  'gcsConfigUri?': type('string').describe(
    "Cloud Storage location to read the JSON cloud.healthcare.deidentify.DeidentifyConfig from, overriding the default config. Must be of the form `gs://{bucket_id}/path/to/object`. The Cloud Storage location must grant the Cloud IAM role `roles/storage.objectViewer` to the project's Cloud Healthcare Service Agent service account. Only one of `config` and `gcs_config_uri` can be specified.",
  ),
}).describe('Redacts identifying information from the specified dataset.')

export type DeidentifyDatasetRequest = typeof DeidentifyDatasetRequestSchema.infer

export const DicomFilterConfigSchema = type({
  'resourcePathsGcsUri?': type('string').describe(
    'The Cloud Storage location of the filter configuration file. The `gcs_uri` must be in the format `gs://bucket/path/to/object`. The filter configuration file must contain a list of resource paths separated by newline characters (\\n or \\r\\n). Each resource path must be in the format "/studies/{studyUID}[/series/{seriesUID}[/instances/{instanceUID}]]" The Cloud Healthcare API service account must have the `roles/storage.objectViewer` Cloud IAM role for this Cloud Storage location.',
  ),
}).describe('Specifies the filter configuration for DICOM resources.')

export type DicomFilterConfig = typeof DicomFilterConfigSchema.infer

export const DeidentifyDicomStoreRequestSchema = type({
  'config?': DeidentifyConfigSchema.describe(
    'Deidentify configuration. Only one of `config` and `gcs_config_uri` can be specified.',
  ),
  'destinationStore?': type('string').describe(
    'The name of the DICOM store to create and write the redacted data to. For example, `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/dicomStores/{dicom_store_id}`. * The destination dataset must exist. * The source dataset and destination dataset must both reside in the same location. De-identifying data across multiple locations is not supported. * The destination DICOM store must not exist. * The caller must have the necessary permissions to create the destination DICOM store.',
  ),
  'filterConfig?': DicomFilterConfigSchema.describe('Filter configuration.'),
  'gcsConfigUri?': type('string').describe(
    "Cloud Storage location to read the JSON cloud.healthcare.deidentify.DeidentifyConfig from, overriding the default config. Must be of the form `gs://{bucket_id}/path/to/object`. The Cloud Storage location must grant the Cloud IAM role `roles/storage.objectViewer` to the project's Cloud Healthcare Service Agent service account. Only one of `config` and `gcs_config_uri` can be specified.",
  ),
}).describe('Creates a new DICOM store with sensitive information de-identified.')

export type DeidentifyDicomStoreRequest = typeof DeidentifyDicomStoreRequestSchema.infer

export const ResourcesSchema = type({
  'resources?': type('string[]').describe('List of resources IDs. For example, "Patient/1234".'),
}).describe('A list of FHIR resources.')

export type Resources = typeof ResourcesSchema.infer

export const FhirFilterSchema = type({
  'resources?': ResourcesSchema.describe(
    'List of resources to include in the output. If this list is empty or not specified, all resources are included in the output.',
  ),
}).describe('Filter configuration.')

export type FhirFilter = typeof FhirFilterSchema.infer

export const DeidentifyFhirStoreRequestSchema = type({
  'config?': DeidentifyConfigSchema.describe(
    'Deidentify configuration. Only one of `config` and `gcs_config_uri` can be specified.',
  ),
  'destinationStore?': type('string').describe(
    'The name of the FHIR store to create and write the redacted data to. For example, `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/fhirStores/{fhir_store_id}`. * The destination dataset must exist. * The source dataset and destination dataset must both reside in the same location. De-identifying data across multiple locations is not supported. * The destination FHIR store must exist. * The caller must have the healthcare.fhirResources.update permission to write to the destination FHIR store.',
  ),
  'gcsConfigUri?': type('string').describe(
    "Cloud Storage location to read the JSON cloud.healthcare.deidentify.DeidentifyConfig from, overriding the default config. Must be of the form `gs://{bucket_id}/path/to/object`. The Cloud Storage location must grant the Cloud IAM role `roles/storage.objectViewer` to the project's Cloud Healthcare Service Agent service account. Only one of `config` and `gcs_config_uri` can be specified.",
  ),
  'resourceFilter?': FhirFilterSchema.describe(
    'A filter specifying the resources to include in the output. If not specified, all resources are included in the output.',
  ),
  'skipModifiedResources?': type('boolean').describe(
    'If true, skips resources that are created or modified after the de-identify operation is created.',
  ),
}).describe('Creates a new FHIR store with sensitive information de-identified.')

export type DeidentifyFhirStoreRequest = typeof DeidentifyFhirStoreRequestSchema.infer

export const DeidentifySummarySchema = type({}).describe(
  'Contains a detailed summary of the Deidentify operation.',
)

export type DeidentifySummary = typeof DeidentifySummarySchema.infer

export const NotificationConfigSchema = type({
  'pubsubTopic?': type('string').describe(
    "The [Pub/Sub](https://cloud.google.com/pubsub/docs/) topic that notifications of changes are published on. Supplied by the client. PubsubMessage.Data contains the resource name. PubsubMessage.MessageId is the ID of this message. It is guaranteed to be unique within the topic. PubsubMessage.PublishTime is the time at which the message was published. Notifications are only sent if the topic is non-empty. [Topic names](https://cloud.google.com/pubsub/docs/overview#names) must be scoped to a project. Cloud Healthcare API service account must have publisher permissions on the given Pub/Sub topic. Not having adequate permissions causes the calls that send notifications to fail. If a notification can't be published to Pub/Sub, errors are logged to Cloud Logging (see [Viewing error logs in Cloud Logging](https://cloud.google.com/healthcare/docs/how-tos/logging)). If the number of errors exceeds a certain rate, some aren't submitted. Note that not all operations trigger notifications, see [Configuring Pub/Sub notifications](https://cloud.google.com/healthcare/docs/how-tos/pubsub) for specific details.",
  ),
  'sendForBulkImport?': type('boolean').describe(
    'Indicates whether or not to send Pub/Sub notifications on bulk import. Only supported for DICOM imports.',
  ),
}).describe('Specifies where to send notifications upon changes to a data store.')

export type NotificationConfig = typeof NotificationConfigSchema.infer

export const GoogleCloudHealthcareV1beta1DicomBigQueryDestinationSchema = type({
  'force?': type('boolean').describe(
    'Use `write_disposition` instead. If `write_disposition` is specified, this parameter is ignored. force=false is equivalent to write_disposition=WRITE_EMPTY and force=true is equivalent to write_disposition=WRITE_TRUNCATE.',
  ),
  'tableUri?': type('string').describe(
    'BigQuery URI to a table, up to 2000 characters long, in the format `bq://projectId.bqDatasetId.tableId`',
  ),
  'writeDisposition?': type(
    "'WRITE_DISPOSITION_UNSPECIFIED' | 'WRITE_EMPTY' | 'WRITE_TRUNCATE' | 'WRITE_APPEND'",
  ).describe(
    'Determines whether the existing table in the destination is to be overwritten or appended to. If a write_disposition is specified, the `force` parameter is ignored.',
  ),
}).describe('The BigQuery table where the server writes output.')

export type GoogleCloudHealthcareV1beta1DicomBigQueryDestination =
  typeof GoogleCloudHealthcareV1beta1DicomBigQueryDestinationSchema.infer

export const GoogleCloudHealthcareV1beta1DicomStreamConfigSchema = type({
  'bigqueryDestination?': GoogleCloudHealthcareV1beta1DicomBigQueryDestinationSchema.describe(
    "Results are appended to this table. The server creates a new table in the given BigQuery dataset if the specified table does not exist. To enable the Cloud Healthcare API to write to your BigQuery table, you must give the Cloud Healthcare API service account the bigquery.dataEditor role. The service account is: `service-{PROJECT_NUMBER}@gcp-sa-healthcare.iam.gserviceaccount.com`. The PROJECT_NUMBER identifies the project that the DICOM store resides in. To get the project number, go to the Cloud Console Dashboard. It is recommended to not have a custom schema in the destination table which could conflict with the schema created by the Cloud Healthcare API. Instance deletions are not applied to the destination table. The destination's table schema will be automatically updated in case a new instance's data is incompatible with the current schema. The schema should not be updated manually as this can cause incompatibilies that cannot be resolved automatically. One resolution in this case is to delete the incompatible table and let the server recreate one, though the newly created table only contains data after the table recreation. BigQuery imposes a 1 MB limit on streaming insert row size, therefore any instance that generates more than 1 MB of BigQuery data will not be streamed. If an instance cannot be streamed to BigQuery, errors will be logged to Cloud Logging (see [Viewing error logs in Cloud Logging](https://cloud.google.com/healthcare/docs/how-tos/logging)).",
  ),
}).describe('StreamConfig specifies configuration for a streaming DICOM export.')

export type GoogleCloudHealthcareV1beta1DicomStreamConfig =
  typeof GoogleCloudHealthcareV1beta1DicomStreamConfigSchema.infer

export const DicomStoreSchema = type({
  'labels?': type({ '[string]': 'string' }).describe(
    'User-supplied key-value pairs used to organize DICOM stores. Label keys must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: \\p{Ll}\\p{Lo}{0,62} Label values are optional, must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} No more than 64 labels can be associated with a given store.',
  ),
  'name?': type('string').describe(
    'Resource name of the DICOM store, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/dicomStores/{dicom_store_id}`.',
  ),
  'notificationConfig?': NotificationConfigSchema.describe(
    'Notification destination for new DICOM instances. Supplied by the client.',
  ),
  'streamConfigs?': type(GoogleCloudHealthcareV1beta1DicomStreamConfigSchema)
    .array()
    .describe(
      'A list of streaming configs used to configure the destination of streaming exports for every DICOM instance insertion in this DICOM store. After a new config is added to `stream_configs`, DICOM instance insertions are streamed to the new destination. When a config is removed from `stream_configs`, the server stops streaming to that destination. Each config must contain a unique destination.',
    ),
}).describe('Represents a DICOM store.')

export type DicomStore = typeof DicomStoreSchema.infer

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type Empty = typeof EmptySchema.infer

export const GoogleCloudHealthcareV1beta1AnnotationBigQueryDestinationSchema = type({
  'force?': type('boolean').describe(
    'Use `write_disposition` instead. If `write_disposition` is specified, this parameter is ignored. force=false is equivalent to write_disposition=WRITE_EMPTY and force=true is equivalent to write_disposition=WRITE_TRUNCATE.',
  ),
  'schemaType?': type("'SCHEMA_TYPE_UNSPECIFIED' | 'SIMPLE'").describe(
    'Specifies the schema format to export.',
  ),
  'tableUri?': type('string').describe(
    'BigQuery URI to a table, up to 2000 characters long, must be of the form bq://projectId.bqDatasetId.tableId.',
  ),
  'writeDisposition?': type(
    "'WRITE_DISPOSITION_UNSPECIFIED' | 'WRITE_EMPTY' | 'WRITE_TRUNCATE' | 'WRITE_APPEND'",
  ).describe(
    'Determines if existing data in the destination dataset is overwritten, appended to, or not written if the tables contain data. If a write_disposition is specified, the `force` parameter is ignored.',
  ),
}).describe('The BigQuery table for export.')

export type GoogleCloudHealthcareV1beta1AnnotationBigQueryDestination =
  typeof GoogleCloudHealthcareV1beta1AnnotationBigQueryDestinationSchema.infer

export const FilterListSchema = type({
  'infoTypes?': type('string[]').describe(
    'These infoTypes are based on after the `eval_info_type_mapping` and `golden_info_type_mapping`.',
  ),
}).describe('List of infoTypes to be filtered.')

export type FilterList = typeof FilterListSchema.infer

export const InfoTypeConfigSchema = type({
  'evaluateList?': FilterListSchema,
  'ignoreList?': FilterListSchema,
  'strictMatching?': type('boolean').describe(
    'If `TRUE`, infoTypes described by `filter` are used for evaluation. Otherwise, infoTypes are not considered for evaluation. For example: * Annotated text: "Toronto is a location" * Finding 1: `{"infoType": "PERSON", "quote": "Toronto", "start": 0, "end": 7}` * Finding 2: `{"infoType": "CITY", "quote": "Toronto", "start": 0, "end": 7}` * Finding 3: `{}` * Ground truth: `{"infoType": "LOCATION", "quote": "Toronto", "start": 0, "end": 7}` When `strict_matching` is `TRUE`: * Finding 1: 1 false positive * Finding 2: 1 false positive * Finding 3: 1 false negative When `strict_matching` is `FALSE`: * Finding 1: 1 true positive * Finding 2: 1 true positive * Finding 3: 1 false negative',
  ),
}).describe(
  'Specifies how to use infoTypes for evaluation. For example, a user might only want to evaluate `PERSON`, `LOCATION`, and `AGE`.',
)

export type InfoTypeConfig = typeof InfoTypeConfigSchema.infer

export const EvaluateAnnotationStoreRequestSchema = type({
  'bigqueryDestination?': GoogleCloudHealthcareV1beta1AnnotationBigQueryDestinationSchema.describe(
    'The BigQuery table where the server writes the output. BigQueryDestination requires the `roles/bigquery.dataEditor` and `roles/bigquery.jobUser` Cloud IAM roles.',
  ),
  'evalInfoTypeMapping?': type({ '[string]': 'string' }).describe(
    'Optional. InfoType mapping for `eval_store`. Different resources can map to the same infoType. For example, `PERSON_NAME`, `PERSON`, `NAME`, and `HUMAN` are different. To map all of these into a single infoType (such as `PERSON_NAME`), specify the following mapping: ``` info_type_mapping["PERSON"] = "PERSON_NAME" info_type_mapping["NAME"] = "PERSON_NAME" info_type_mapping["HUMAN"] = "PERSON_NAME" ``` Unmentioned infoTypes, such as `DATE`, are treated as identity mapping. For example: ``` info_type_mapping["DATE"] = "DATE" ``` InfoTypes are case-insensitive.',
  ),
  'goldenInfoTypeMapping?': type({ '[string]': 'string' }).describe(
    'Optional. Similar to `eval_info_type_mapping`, infoType mapping for `golden_store`.',
  ),
  'goldenStore?': type('string').describe(
    'The Annotation store to use as ground truth, in the format of `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/annotationStores/{annotation_store_id}`.',
  ),
  'infoTypeConfig?': InfoTypeConfigSchema,
}).describe('Request to evaluate an Annotation store against a ground truth [Annotation store].')

export type EvaluateAnnotationStoreRequest = typeof EvaluateAnnotationStoreRequestSchema.infer

export const EvaluateAnnotationStoreResponseSchema = type({}).describe(
  'Response for successful Annotation store evaluation operations. This structure is included in the response upon operation completion.',
)

export type EvaluateAnnotationStoreResponse = typeof EvaluateAnnotationStoreResponseSchema.infer

export const EvaluateUserConsentsRequestSchema = type({
  'consentList?': ConsentListSchema.describe(
    'Optional. Specific Consents to evaluate the access request against. These Consents must have the same `user_id` as the User data mappings being evalauted, must exist in the current `consent_store`, and must have a `state` of either `ACTIVE` or `DRAFT`. A maximum of 100 Consents can be provided here. If unspecified, all `ACTIVE` unexpired Consents in the current `consent_store` will be evaluated.',
  ),
  'pageSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. Limit on the number of User data mappings to return in a single response. If not specified, 100 is used. May not be larger than 1000.',
  ),
  'pageToken?': type('string').describe(
    'Optional. Token to retrieve the next page of results, or empty to get the first page.',
  ),
  'requestAttributes?': type({ '[string]': 'string' }).describe(
    'Required. The values of request attributes associated with this access request.',
  ),
  'resourceAttributes?': type({ '[string]': 'string' }).describe(
    'Optional. The values of resource attributes associated with the resources being requested. If no values are specified, then all resources are queried.',
  ),
  'responseView?': type("'RESPONSE_VIEW_UNSPECIFIED' | 'BASIC' | 'FULL'").describe(
    'Optional. The view for EvaluateUserConsentsResponse. If unspecified, defaults to `BASIC` and returns `consented` as `TRUE` or `FALSE`.',
  ),
  'userId?': type('string').describe('Required. User ID to evaluate consents for.'),
}).describe(
  "Evaluate a user's Consents for all matching User data mappings. Note: User data mappings are indexed asynchronously, causing slight delays between the time mappings are created or updated and when they are included in EvaluateUserConsents results.",
)

export type EvaluateUserConsentsRequest = typeof EvaluateUserConsentsRequestSchema.infer

export const ResultSchema = type({
  'consentDetails?': type({ '[string]': ConsentEvaluationSchema }).describe(
    'The resource names of all evaluated Consents mapped to their evaluation.',
  ),
  'consented?': type('boolean').describe('Whether the resource is consented for the given use.'),
  'dataId?': type('string').describe('The unique identifier of the evaluated resource.'),
}).describe('The consent evaluation result for a single `data_id`.')

export type Result = typeof ResultSchema.infer

export const EvaluateUserConsentsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list. This token is valid for 72 hours after it is created.',
  ),
  'results?': type(ResultSchema)
    .array()
    .describe('The consent evaluation result for each `data_id`.'),
})

export type EvaluateUserConsentsResponse = typeof EvaluateUserConsentsResponseSchema.infer

export const GoogleCloudHealthcareV1beta1AnnotationGcsDestinationSchema = type({
  'uriPrefix?': type('string').describe(
    'The Cloud Storage destination to export to. URI for a Cloud Storage directory where the server writes result files, in the format `gs://{bucket-id}/{path/to/destination/dir}`. If there is no trailing slash, the service appends one when composing the object path. The user is responsible for creating the Cloud Storage bucket referenced in `uri_prefix`.',
  ),
}).describe('The Cloud Storage location for export.')

export type GoogleCloudHealthcareV1beta1AnnotationGcsDestination =
  typeof GoogleCloudHealthcareV1beta1AnnotationGcsDestinationSchema.infer

export const ExportAnnotationsRequestSchema = type({
  'bigqueryDestination?': GoogleCloudHealthcareV1beta1AnnotationBigQueryDestinationSchema.describe(
    'The BigQuery output destination, which requires two IAM roles: `roles/bigquery.dataEditor` and `roles/bigquery.jobUser`.',
  ),
  'gcsDestination?': GoogleCloudHealthcareV1beta1AnnotationGcsDestinationSchema.describe(
    'The Cloud Storage destination, which requires the `roles/storage.objectAdmin` Cloud IAM role.',
  ),
}).describe(
  'Request to export Annotations. The export operation is not atomic. If a failure occurs, any annotations already exported are not removed.',
)

export type ExportAnnotationsRequest = typeof ExportAnnotationsRequestSchema.infer

export const ExportAnnotationsResponseSchema = type({}).describe(
  'Response for successful annotation export operations. This structure is included in response upon operation completion.',
)

export type ExportAnnotationsResponse = typeof ExportAnnotationsResponseSchema.infer

export const GoogleCloudHealthcareV1beta1DicomGcsDestinationSchema = type({
  'mimeType?': type('string').describe(
    'MIME types supported by DICOM spec. Each file is written in the following format: `.../{study_id}/{series_id}/{instance_id}[/{frame_number}].{extension}` The frame_number component exists only for multi-frame instances. Supported MIME types are consistent with supported formats in DICOMweb: https://cloud.google.com/healthcare/docs/dicom#retrieve_transaction. Specifically, the following are supported: - application/dicom; transfer-syntax=1.2.840.10008.1.2.1 (uncompressed DICOM) - application/dicom; transfer-syntax=1.2.840.10008.1.2.4.50 (DICOM with embedded JPEG Baseline) - application/dicom; transfer-syntax=1.2.840.10008.1.2.4.90 (DICOM with embedded JPEG 2000 Lossless Only) - application/dicom; transfer-syntax=1.2.840.10008.1.2.4.91 (DICOM with embedded JPEG 2000)h - application/dicom; transfer-syntax=* (DICOM with no transcoding) - application/octet-stream; transfer-syntax=1.2.840.10008.1.2.1 (raw uncompressed PixelData) - application/octet-stream; transfer-syntax=* (raw PixelData in whatever format it was uploaded in) - image/jpeg; transfer-syntax=1.2.840.10008.1.2.4.50 (Consumer JPEG) - image/png The following extensions are used for output files: - application/dicom -> .dcm - image/jpeg -> .jpg - image/png -> .png - application/octet-stream -> no extension If unspecified, the instances are exported in the original DICOM format they were uploaded in.',
  ),
  'uriPrefix?': type('string').describe(
    'The Cloud Storage destination to export to. URI for a Cloud Storage directory where the server writes the result files, in the format `gs://{bucket-id}/{path/to/destination/dir}`). If there is no trailing slash, the service appends one when composing the object path. The user is responsible for creating the Cloud Storage bucket referenced in `uri_prefix`.',
  ),
}).describe(
  'The Cloud Storage location where the server writes the output and the export configuration.',
)

export type GoogleCloudHealthcareV1beta1DicomGcsDestination =
  typeof GoogleCloudHealthcareV1beta1DicomGcsDestinationSchema.infer

export const ExportDicomDataRequestSchema = type({
  'bigqueryDestination?': GoogleCloudHealthcareV1beta1DicomBigQueryDestinationSchema.describe(
    "The BigQuery output destination. You can only export to a BigQuery dataset that's in the same project as the DICOM store you're exporting from. The Cloud Healthcare Service Agent requires two IAM roles on the BigQuery location: `roles/bigquery.dataEditor` and `roles/bigquery.jobUser`.",
  ),
  'filterConfig?': DicomFilterConfigSchema.describe('Specifies the filter configuration.'),
  'gcsDestination?': GoogleCloudHealthcareV1beta1DicomGcsDestinationSchema.describe(
    'The Cloud Storage output destination. The Cloud Healthcare Service Agent requires the `roles/storage.objectAdmin` Cloud IAM roles on the Cloud Storage location.',
  ),
}).describe(
  'Exports data from the specified DICOM store. If a given resource, such as a DICOM object with the same SOPInstance UID, already exists in the output, it is overwritten with the version in the source dataset. Exported DICOM data persists when the DICOM store from which it was exported is deleted.',
)

export type ExportDicomDataRequest = typeof ExportDicomDataRequestSchema.infer

export const ExportDicomDataResponseSchema = type({}).describe(
  'Returns additional information in regards to a completed DICOM store export.',
)

export type ExportDicomDataResponse = typeof ExportDicomDataResponseSchema.infer

export const GcsDestinationSchema = type({
  'contentStructure?': type("'CONTENT_STRUCTURE_UNSPECIFIED' | 'MESSAGE_JSON'").describe(
    'The format of the exported HL7v2 message files.',
  ),
  'messageView?': type(
    "'MESSAGE_VIEW_UNSPECIFIED' | 'RAW_ONLY' | 'PARSED_ONLY' | 'FULL' | 'SCHEMATIZED_ONLY' | 'BASIC'",
  ).describe(
    'Specifies the parts of the Message resource to include in the export. If not specified, FULL is used.',
  ),
  'uriPrefix?': type('string').describe(
    'URI of an existing Cloud Storage directory where the server writes result files, in the format `gs://{bucket-id}/{path/to/destination/dir}`. If there is no trailing slash, the service appends one when composing the object path.',
  ),
}).describe(
  'The Cloud Storage output destination. The Cloud Healthcare Service Agent requires the `roles/storage.objectAdmin` Cloud IAM roles on the Cloud Storage location.',
)

export type GcsDestination = typeof GcsDestinationSchema.infer

export const ExportMessagesRequestSchema = type({
  'endTime?': type('string').describe(
    'The end of the range in `send_time` (MSH.7, https://www.hl7.org/documentcenter/public_temp_2E58C1F9-1C23-BA17-0C6126475344DA9D/wg/conf/HL7MSH.htm) to process. If not specified, the time when the export is scheduled is used. This value has to come after the `start_time` defined below. Only messages whose `send_time` lies in the range `start_time` (inclusive) to `end_time` (exclusive) are exported.',
  ),
  'gcsDestination?': GcsDestinationSchema.describe('Exports to a Cloud Storage destination.'),
  'startTime?': type('string').describe(
    'The start of the range in `send_time` (MSH.7, https://www.hl7.org/documentcenter/public_temp_2E58C1F9-1C23-BA17-0C6126475344DA9D/wg/conf/HL7MSH.htm) to process. If not specified, the UNIX epoch (1970-01-01T00:00:00Z) is used. This value has to come before the `end_time` defined below. Only messages whose `send_time` lies in the range `start_time` (inclusive) to `end_time` (exclusive) are exported.',
  ),
}).describe('Request to schedule an export.')

export type ExportMessagesRequest = typeof ExportMessagesRequestSchema.infer

export const ExportMessagesResponseSchema = type({}).describe(
  'Final response for the export operation. This structure is included in the response to describe the detailed outcome.',
)

export type ExportMessagesResponse = typeof ExportMessagesResponseSchema.infer

export const TimePartitioningSchema = type({
  'expirationMs?': type('string').describe(
    'Number of milliseconds for which to keep the storage for a partition.',
  ),
  'type?': type("'PARTITION_TYPE_UNSPECIFIED' | 'HOUR' | 'DAY' | 'MONTH' | 'YEAR'").describe(
    'Type of partitioning.',
  ),
}).describe('Configuration for FHIR BigQuery time-partitioned tables.')

export type TimePartitioning = typeof TimePartitioningSchema.infer

export const SchemaConfigSchema = type({
  'lastUpdatedPartitionConfig?': TimePartitioningSchema.describe(
    "The configuration for exported BigQuery tables to be partitioned by FHIR resource's last updated time column.",
  ),
  'recursiveStructureDepth?': type('string').describe(
    'The depth for all recursive structures in the output analytics schema. For example, `concept` in the CodeSystem resource is a recursive structure; when the depth is 2, the CodeSystem table will have a column called `concept.concept` but not `concept.concept.concept`. If not specified or set to 0, the server will use the default value 2. The maximum depth allowed is 5.',
  ),
  'schemaType?': type(
    "'SCHEMA_TYPE_UNSPECIFIED' | 'LOSSLESS' | 'ANALYTICS' | 'ANALYTICS_V2'",
  ).describe('Specifies the output schema type. Schema type is required.'),
}).describe(
  'Configuration for the FHIR BigQuery schema. Determines how the server generates the schema.',
)

export type SchemaConfig = typeof SchemaConfigSchema.infer

export const GoogleCloudHealthcareV1beta1FhirBigQueryDestinationSchema = type({
  'datasetUri?': type('string').describe(
    'BigQuery URI to an existing dataset, up to 2000 characters long, in the format `bq://projectId.bqDatasetId`.',
  ),
  'force?': type('boolean').describe(
    'Use `write_disposition` instead. If `write_disposition` is specified, this parameter is ignored. force=false is equivalent to write_disposition=WRITE_EMPTY and force=true is equivalent to write_disposition=WRITE_TRUNCATE.',
  ),
  'schemaConfig?': SchemaConfigSchema.describe(
    'The configuration for the exported BigQuery schema.',
  ),
  'writeDisposition?': type(
    "'WRITE_DISPOSITION_UNSPECIFIED' | 'WRITE_EMPTY' | 'WRITE_TRUNCATE' | 'WRITE_APPEND'",
  ).describe(
    'Determines if existing data in the destination dataset is overwritten, appended to, or not written if the tables contain data. If a write_disposition is specified, the `force` parameter is ignored.',
  ),
}).describe('The configuration for exporting to BigQuery.')

export type GoogleCloudHealthcareV1beta1FhirBigQueryDestination =
  typeof GoogleCloudHealthcareV1beta1FhirBigQueryDestinationSchema.infer

export const GoogleCloudHealthcareV1beta1FhirGcsDestinationSchema = type({
  'uriPrefix?': type('string').describe(
    'URI for a Cloud Storage directory where result files should be written (in the format `gs://{bucket-id}/{path/to/destination/dir}`). If there is no trailing slash, the service appends one when composing the object path. The Cloud Storage bucket referenced in `uri_prefix` must exist or an error occurs.',
  ),
}).describe('The configuration for exporting to Cloud Storage.')

export type GoogleCloudHealthcareV1beta1FhirGcsDestination =
  typeof GoogleCloudHealthcareV1beta1FhirGcsDestinationSchema.infer

export const ExportResourcesRequestSchema = type({
  '_since?': type('string').describe(
    'If provided, only resources updated after this time are exported. The time uses the format YYYY-MM-DDThh:mm:ss.sss+zz:zz. For example, `2015-02-07T13:28:17.239+02:00` or `2017-01-01T00:00:00Z`. The time must be specified to the second and include a time zone.',
  ),
  '_type?': type('string').describe(
    'String of comma-delimited FHIR resource types. If provided, only resources of the specified resource type(s) are exported.',
  ),
  'bigqueryDestination?': GoogleCloudHealthcareV1beta1FhirBigQueryDestinationSchema.describe(
    'The BigQuery output destination. The Cloud Healthcare Service Agent requires two IAM roles on the BigQuery location: `roles/bigquery.dataEditor` and `roles/bigquery.jobUser`. The output is one BigQuery table per resource type. Unlike when setting `BigQueryDestination` for `StreamConfig`, `ExportResources` does not create BigQuery views.',
  ),
  'gcsDestination?': GoogleCloudHealthcareV1beta1FhirGcsDestinationSchema.describe(
    'The Cloud Storage output destination. The Cloud Healthcare Service Agent requires the `roles/storage.objectAdmin` Cloud IAM roles on the Cloud Storage location. The exported outputs are organized by FHIR resource types. The server creates one object per resource type. Each object contains newline delimited JSON, and each line is a FHIR resource.',
  ),
}).describe('Request to export resources.')

export type ExportResourcesRequest = typeof ExportResourcesRequestSchema.infer

export const FhirNotificationConfigSchema = type({
  'pubsubTopic?': type('string').describe(
    "The [Pub/Sub](https://cloud.google.com/pubsub/docs/) topic that notifications of changes are published on. Supplied by the client. The notification is a `PubsubMessage` with the following fields: * `PubsubMessage.Data` contains the resource name. * `PubsubMessage.MessageId` is the ID of this notification. It is guaranteed to be unique within the topic. * `PubsubMessage.PublishTime` is the time when the message was published. Note that notifications are only sent if the topic is non-empty. [Topic names](https://cloud.google.com/pubsub/docs/overview#names) must be scoped to a project. The Cloud Healthcare API service account, service-@gcp-sa-healthcare.iam.gserviceaccount.com, must have publisher permissions on the given Pub/Sub topic. Not having adequate permissions causes the calls that send notifications to fail (https://cloud.google.com/healthcare-api/docs/permissions-healthcare-api-gcp-products#dicom_fhir_and_hl7v2_store_cloud_pubsub_permissions). If a notification can't be published to Pub/Sub, errors are logged to Cloud Logging. For more information, see [Viewing error logs in Cloud Logging](https://cloud.google.com/healthcare-api/docs/how-tos/logging).",
  ),
  'sendFullResource?': type('boolean').describe(
    'Whether to send full FHIR resource to this Pub/Sub topic for Create and Update operation. Note that setting this to true does not guarantee that all resources will be sent in the format of full FHIR resource. When a resource change is too large or during heavy traffic, only the resource name will be sent. Clients should always check the "payloadType" label from a Pub/Sub message to determine whether it needs to fetch the full resource as a separate operation.',
  ),
}).describe('Contains the configuration for FHIR notifications.')

export type FhirNotificationConfig = typeof FhirNotificationConfigSchema.infer

export const SearchParameterSchema = type({
  'canonicalUrl?': type('string').describe('The canonical url of the search parameter resource.'),
  'parameter?': type('string').describe(
    'The versioned name of the search parameter resource. The format is projects/{project-id}/locations/{location}/datasets/{dataset-id}/fhirStores/{fhirStore-id}/fhir/SearchParameter/{resource-id}/_history/{version-id} For fhir stores with disable_resource_versioning=true, the format is projects/{project-id}/locations/{location}/datasets/{dataset-id}/fhirStores/{fhirStore-id}/fhir/SearchParameter/{resource-id}/',
  ),
}).describe('Contains the versioned name and the URL for one SearchParameter.')

export type SearchParameter = typeof SearchParameterSchema.infer

export const SearchConfigSchema = type({
  'searchParameters?': type(SearchParameterSchema)
    .array()
    .describe(
      'A list of search parameters in this FHIR store that are used to configure this FHIR store.',
    ),
}).describe('Contains the configuration for FHIR search.')

export type SearchConfig = typeof SearchConfigSchema.infer

export const StreamConfigSchema = type({
  'bigqueryDestination?': GoogleCloudHealthcareV1beta1FhirBigQueryDestinationSchema.describe(
    'The destination BigQuery structure that contains both the dataset location and corresponding schema config. The output is organized in one table per resource type. The server reuses the existing tables (if any) that are named after the resource types, e.g. "Patient", "Observation". When there is no existing table for a given resource type, the server attempts to create one. When a table schema doesn\'t align with the schema config, either because of existing incompatible schema or out of band incompatible modification, the server does not stream in new data. One resolution in this case is to delete the incompatible table and let the server recreate one, though the newly created table only contains data after the table recreation. BigQuery imposes a 1 MB limit on streaming insert row size, therefore any resource mutation that generates more than 1 MB of BigQuery data will not be streamed. Results are written to BigQuery tables according to the parameters in BigQueryDestination.WriteDisposition. Different versions of the same resource are distinguishable by the meta.versionId and meta.lastUpdated columns. The operation (CREATE/UPDATE/DELETE) that results in the new version is recorded in the meta.tag. The tables contain all historical resource versions since streaming was enabled. For query convenience, the server also creates one view per table of the same name containing only the current resource version. The streamed data in the BigQuery dataset is not guaranteed to be completely unique. The combination of the id and meta.versionId columns should ideally identify a single unique row. But in rare cases, duplicates may exist. At query time, users may use the SQL select statement to keep only one of the duplicate rows given an id and meta.versionId pair. Alternatively, the server created view mentioned above also filters out duplicates. If a resource mutation cannot be streamed to BigQuery, errors will be logged to Cloud Logging (see [Viewing error logs in Cloud Logging](https://cloud.google.com/healthcare/docs/how-tos/logging)).',
  ),
  'deidentifiedStoreDestination?': DeidentifiedStoreDestinationSchema.describe(
    "The destination FHIR store for de-identified resources. After this field is added, all subsequent creates/updates/patches to the source store will be de-identified using the provided configuration and applied to the destination store. Importing resources to the source store will not trigger the streaming. If the source store already contains resources when this option is enabled, those resources will not be copied to the destination store unless they are subsequently updated. This may result in invalid references in the destination store. Before adding this config, you must grant the healthcare.fhirResources.update permission on the destination store to your project's **Cloud Healthcare Service Agent** [service account](https://cloud.google.com/healthcare/docs/how-tos/permissions-healthcare-api-gcp-products#the_cloud_healthcare_service_agent). The destination store must set enable_update_create to true. The destination store must have disable_referential_integrity set to true. If a resource cannot be de-identified, errors will be logged to Cloud Logging (see [Viewing error logs in Cloud Logging](https://cloud.google.com/healthcare/docs/how-tos/logging)).",
  ),
  'resourceTypes?': type('string[]').describe(
    'Supply a FHIR resource type (such as "Patient" or "Observation"). See https://www.hl7.org/fhir/valueset-resource-types.html for a list of all FHIR resource types. The server treats an empty list as an intent to stream all the supported resource types in this FHIR store.',
  ),
}).describe('Contains configuration for streaming FHIR export.')

export type StreamConfig = typeof StreamConfigSchema.infer

export const ValidationConfigSchema = type({
  'disableFhirpathValidation?': type('boolean').describe(
    'Whether to disable FHIRPath validation for incoming resources. Set this to true to disable checking incoming resources for conformance against FHIRPath requirement defined in the FHIR specification. This property only affects resource types that do not have profiles configured for them, any rules in enabled implementation guides will still be enforced.',
  ),
  'disableProfileValidation?': type('boolean').describe(
    'Whether to disable profile validation for this FHIR store. Set this to true to disable checking incoming resources for conformance against StructureDefinitions in this FHIR store.',
  ),
  'disableReferenceTypeValidation?': type('boolean').describe(
    'Whether to disable reference type validation for incoming resources. Set this to true to disable checking incoming resources for conformance against reference type requirement defined in the FHIR specification. This property only affects resource types that do not have profiles configured for them, any rules in enabled implementation guides will still be enforced.',
  ),
  'disableRequiredFieldValidation?': type('boolean').describe(
    'Whether to disable required fields validation for incoming resources. Set this to true to disable checking incoming resources for conformance against required fields requirement defined in the FHIR specification. This property only affects resource types that do not have profiles configured for them, any rules in enabled implementation guides will still be enforced.',
  ),
  'enabledImplementationGuides?': type('string[]').describe(
    'A list of ImplementationGuide URLs in this FHIR store that are used to configure the profiles to use for validation. For example, to use the US Core profiles for validation, set `enabled_implementation_guides` to `["http://hl7.org/fhir/us/core/ImplementationGuide/ig"]`. If `enabled_implementation_guides` is empty or omitted, then incoming resources are only required to conform to the base FHIR profiles. Otherwise, a resource must conform to at least one profile listed in the `global` property of one of the enabled ImplementationGuides. The Cloud Healthcare API does not currently enforce all of the rules in a StructureDefinition. The following rules are supported: - min/max - minValue/maxValue - maxLength - type - fixed[x] - pattern[x] on simple types - slicing, when using "value" as the discriminator type When a URL cannot be resolved (for example, in a type assertion), the server does not return an error.',
  ),
}).describe('Contains the configuration for FHIR profiles and validation.')

export type ValidationConfig = typeof ValidationConfigSchema.infer

export const FhirStoreSchema = type({
  'complexDataTypeReferenceParsing?': type(
    "'COMPLEX_DATA_TYPE_REFERENCE_PARSING_UNSPECIFIED' | 'DISABLED' | 'ENABLED'",
  ).describe(
    'Enable parsing of references within complex FHIR data types such as Extensions. If this value is set to ENABLED, then features like referential integrity and Bundle reference rewriting apply to all references. If this flag has not been specified the behavior of the FHIR store will not change, references in complex data types will not be parsed. New stores will have this value set to ENABLED after a notification period. Warning: turning on this flag causes processing existing resources to fail if they contain references to non-existent resources.',
  ),
  'defaultSearchHandlingStrict?': type('boolean').describe(
    'If true, overrides the default search behavior for this FHIR store to `handling=strict` which returns an error for unrecognized search parameters. If false, uses the FHIR specification default `handling=lenient` which ignores unrecognized search parameters. The handling can always be changed from the default on an individual API call by setting the HTTP header `Prefer: handling=strict` or `Prefer: handling=lenient`.',
  ),
  'disableReferentialIntegrity?': type('boolean').describe(
    'Immutable. Whether to disable referential integrity in this FHIR store. This field is immutable after FHIR store creation. The default value is false, meaning that the API enforces referential integrity and fails the requests that result in inconsistent state in the FHIR store. When this field is set to true, the API skips referential integrity checks. Consequently, operations that rely on references, such as GetPatientEverything, do not return all the results if broken references exist.',
  ),
  'disableResourceVersioning?': type('boolean').describe(
    'Immutable. Whether to disable resource versioning for this FHIR store. This field can not be changed after the creation of FHIR store. If set to false, which is the default behavior, all write operations cause historical versions to be recorded automatically. The historical versions can be fetched through the history APIs, but cannot be updated. If set to true, no historical versions are kept. The server sends errors for attempts to read the historical versions.',
  ),
  'enableUpdateCreate?': type('boolean').describe(
    'Whether this FHIR store has the [updateCreate capability](https://www.hl7.org/fhir/capabilitystatement-definitions.html#CapabilityStatement.rest.resource.updateCreate). This determines if the client can use an Update operation to create a new resource with a client-specified ID. If false, all IDs are server-assigned through the Create operation and attempts to update a non-existent resource return errors. It is strongly advised not to include or encode any sensitive data such as patient identifiers in client-specified resource IDs. Those IDs are part of the FHIR resource path recorded in Cloud audit logs and Pub/Sub notifications. Those IDs can also be contained in reference fields within other resources.',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'User-supplied key-value pairs used to organize FHIR stores. Label keys must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: \\p{Ll}\\p{Lo}{0,62} Label values are optional, must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} No more than 64 labels can be associated with a given store.',
  ),
  'name?': type('string').describe(
    'Output only. Resource name of the FHIR store, of the form `projects/{project_id}/datasets/{dataset_id}/fhirStores/{fhir_store_id}`.',
  ),
  'notificationConfig?': NotificationConfigSchema.describe(
    'If non-empty, publish all resource modifications of this FHIR store to this destination. The Pub/Sub message attributes contain a map with a string describing the action that has triggered the notification. For example, "action":"CreateResource". Deprecated. Use `notification_configs` instead.',
  ),
  'notificationConfigs?': type(FhirNotificationConfigSchema)
    .array()
    .describe('Specifies where and whether to send notifications upon changes to a Fhir store.'),
  'searchConfig?': SearchConfigSchema.describe(
    'Configuration for how FHIR resources can be searched.',
  ),
  'streamConfigs?': type(StreamConfigSchema)
    .array()
    .describe(
      "A list of streaming configs that configure the destinations of streaming export for every resource mutation in this FHIR store. Each store is allowed to have up to 10 streaming configs. After a new config is added, the next resource mutation is streamed to the new location in addition to the existing ones. When a location is removed from the list, the server stops streaming to that location. Before adding a new config, you must add the required [`bigquery.dataEditor`](https://cloud.google.com/bigquery/docs/access-control#bigquery.dataEditor) role to your project's **Cloud Healthcare Service Agent** [service account](https://cloud.google.com/iam/docs/service-accounts). Some lag (typically on the order of dozens of seconds) is expected before the results show up in the streaming destination.",
    ),
  'validationConfig?': ValidationConfigSchema.describe(
    'Configuration for how to validate incoming FHIR resources against configured profiles.',
  ),
  'version?': type("'VERSION_UNSPECIFIED' | 'DSTU2' | 'STU3' | 'R4'").describe(
    'Immutable. The FHIR specification version that this FHIR store supports natively. This field is immutable after store creation. Requests are rejected if they contain FHIR resources of a different version. Version is required for every FHIR store.',
  ),
}).describe('Represents a FHIR store.')

export type FhirStore = typeof FhirStoreSchema.infer

export const FhirStoreMetricSchema = type({
  'count?': type('string').describe(
    'The total count of FHIR resources in the store of this resource type.',
  ),
  'resourceType?': type('string').describe('The FHIR resource type this metric applies to.'),
  'structuredStorageSizeBytes?': type('string').describe(
    'The total amount of structured storage used by FHIR resources of this resource type in the store.',
  ),
}).describe('Count of resources and total storage size by type for a given FHIR store.')

export type FhirStoreMetric = typeof FhirStoreMetricSchema.infer

export const FhirStoreMetricsSchema = type({
  'metrics?': type(FhirStoreMetricSchema)
    .array()
    .describe('List of FhirStoreMetric by resource type.'),
  'name?': type('string').describe(
    'The resource name of the FHIR store to get metrics for, in the format `projects/{project_id}/datasets/{dataset_id}/fhirStores/{fhir_store_id}`.',
  ),
}).describe('List of metrics for a given FHIR store.')

export type FhirStoreMetrics = typeof FhirStoreMetricsSchema.infer

export const FieldSchema = type({
  'maxOccurs?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of times this field can be repeated. 0 or -1 means unbounded.',
  ),
  'minOccurs?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The minimum number of times this field must be present/repeated.',
  ),
  'name?': type('string').describe('The name of the field. For example, "PID-1" or just "1".'),
  'table?': type('string').describe(
    'The HL7v2 table this field refers to. For example, PID-15 (Patient\'s Primary Language) usually refers to table "0296".',
  ),
  'type?': type('string').describe(
    'The type of this field. A Type with this name must be defined in an Hl7TypesConfig.',
  ),
}).describe('A (sub) field of a type.')

export type Field = typeof FieldSchema.infer

export const GcsSourceSchema = type({
  'uri?': type('string').describe(
    'Points to a Cloud Storage URI containing file(s) to import. The URI must be in the following format: `gs://{bucket_id}/{object_id}`. The URI can include wildcards in `object_id` and thus identify multiple files. Supported wildcards: * `*` to match 0 or more non-separator characters * `**` to match 0 or more characters (including separators). Must be used at the end of a path and with no other wildcards in the path. Can also be used with a file extension (such as .ndjson), which imports all files with the extension in the specified directory and its sub-directories. For example, `gs://my-bucket/my-directory/**.ndjson` imports all files with `.ndjson` extensions in `my-directory/` and its sub-directories. * `?` to match 1 character Files matching the wildcard are expected to contain content only, no metadata.',
  ),
}).describe('Specifies the configuration for importing data from Cloud Storage.')

export type GcsSource = typeof GcsSourceSchema.infer

export const GoogleCloudHealthcareV1beta1AnnotationGcsSourceSchema = type({
  'uri?': type('string').describe(
    "Points to a Cloud Storage URI containing file(s) with content only. The URI must be in the following format: `gs://{bucket_id}/{object_id}`. The URI can include wildcards in `object_id` and thus identify multiple files. Supported wildcards: '*' to match 0 or more non-separator characters '**' to match 0 or more characters (including separators). Must be used at the end of a path and with no other wildcards in the path. Can also be used with a file extension (such as .dcm), which imports all files with the extension in the specified directory and its sub-directories. For example, `gs://my-bucket/my-directory/**.json` imports all files with .json extensions in `my-directory/` and its sub-directories. '?' to match 1 character All other URI formats are invalid. Files matching the wildcard are expected to contain content only, no metadata.",
  ),
}).describe('Specifies the configuration for importing data from Cloud Storage.')

export type GoogleCloudHealthcareV1beta1AnnotationGcsSource =
  typeof GoogleCloudHealthcareV1beta1AnnotationGcsSourceSchema.infer

export const GoogleCloudHealthcareV1beta1ConsentGcsDestinationSchema = type({
  'uriPrefix?': type('string').describe(
    'URI for a Cloud Storage directory where the server writes result files, in the format `gs://{bucket-id}/{path/to/destination/dir}`. If there is no trailing slash, the service appends one when composing the object path. The user is responsible for creating the Cloud Storage bucket and directory referenced in `uri_prefix`.',
  ),
}).describe('The Cloud Storage location for export.')

export type GoogleCloudHealthcareV1beta1ConsentGcsDestination =
  typeof GoogleCloudHealthcareV1beta1ConsentGcsDestinationSchema.infer

export const GoogleCloudHealthcareV1beta1DeidentifyDeidentifyDicomStoreSummarySchema = type(
  {},
).describe('Contains a summary of the DeidentifyDicomStore operation.')

export type GoogleCloudHealthcareV1beta1DeidentifyDeidentifyDicomStoreSummary =
  typeof GoogleCloudHealthcareV1beta1DeidentifyDeidentifyDicomStoreSummarySchema.infer

export const GoogleCloudHealthcareV1beta1DeidentifyDeidentifyFhirStoreSummarySchema = type(
  {},
).describe('Contains a summary of the DeidentifyFhirStore operation.')

export type GoogleCloudHealthcareV1beta1DeidentifyDeidentifyFhirStoreSummary =
  typeof GoogleCloudHealthcareV1beta1DeidentifyDeidentifyFhirStoreSummarySchema.infer

export const GoogleCloudHealthcareV1beta1DicomGcsSourceSchema = type({
  'uri?': type('string').describe(
    "Points to a Cloud Storage URI containing file(s) with content only. The URI must be in the following format: `gs://{bucket_id}/{object_id}`. The URI can include wildcards in `object_id` and thus identify multiple files. Supported wildcards: * '*' to match 0 or more non-separator characters * '**' to match 0 or more characters (including separators). Must be used at the end of a path and with no other wildcards in the path. Can also be used with a file extension (such as .dcm), which imports all files with the extension in the specified directory and its sub-directories. For example, `gs://my-bucket/my-directory/**.dcm` imports all files with .dcm extensions in `my-directory/` and its sub-directories. * '?' to match 1 character. All other URI formats are invalid. Files matching the wildcard are expected to contain content only, no metadata.",
  ),
}).describe('Specifies the configuration for importing data from Cloud Storage.')

export type GoogleCloudHealthcareV1beta1DicomGcsSource =
  typeof GoogleCloudHealthcareV1beta1DicomGcsSourceSchema.infer

export const GoogleCloudHealthcareV1beta1FhirExportResourcesResponseSchema = type({}).describe(
  'Response when all resources export successfully. This structure is included in the response to describe the detailed outcome after the operation finishes successfully.',
)

export type GoogleCloudHealthcareV1beta1FhirExportResourcesResponse =
  typeof GoogleCloudHealthcareV1beta1FhirExportResourcesResponseSchema.infer

export const GoogleCloudHealthcareV1beta1FhirGcsSourceSchema = type({
  'uri?': type('string').describe(
    'Points to a Cloud Storage URI containing file(s) to import. The URI must be in the following format: `gs://{bucket_id}/{object_id}`. The URI can include wildcards in `object_id` and thus identify multiple files. Supported wildcards: * `*` to match 0 or more non-separator characters * `**` to match 0 or more characters (including separators). Must be used at the end of a path and with no other wildcards in the path. Can also be used with a file extension (such as .ndjson), which imports all files with the extension in the specified directory and its sub-directories. For example, `gs://my-bucket/my-directory/**.ndjson` imports all files with `.ndjson` extensions in `my-directory/` and its sub-directories. * `?` to match 1 character Files matching the wildcard are expected to contain content only, no metadata.',
  ),
}).describe('Specifies the configuration for importing data from Cloud Storage.')

export type GoogleCloudHealthcareV1beta1FhirGcsSource =
  typeof GoogleCloudHealthcareV1beta1FhirGcsSourceSchema.infer

export const GoogleCloudHealthcareV1beta1FhirImportResourcesResponseSchema = type({}).describe(
  'Final response of importing resources. This structure is included in the response to describe the detailed outcome after the operation finishes successfully.',
)

export type GoogleCloudHealthcareV1beta1FhirImportResourcesResponse =
  typeof GoogleCloudHealthcareV1beta1FhirImportResourcesResponseSchema.infer

export const SchemaSegmentSchema = type({
  'maxOccurs?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of times this segment can be present in this group. 0 or -1 means unbounded.',
  ),
  'minOccurs?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The minimum number of times this segment can be present in this group.',
  ),
  'type?': type('string').describe('The Segment type. For example, "PID".'),
}).describe('An HL7v2 Segment.')

export type SchemaSegment = typeof SchemaSegmentSchema.infer

export const GroupOrSegmentSchema = scope({
  SchemaSegmentSchema: SchemaSegmentSchema,
  SchemaGroupSchema: [
    {
      'choice?': [
        'boolean',
        '@',
        'True indicates that this is a choice group, meaning that only one of its segments can exist in a given message.',
      ],
      'maxOccurs?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'The maximum number of times this group can be repeated. 0 or -1 means unbounded.',
      ],
      'members?': ['GroupOrSegmentSchema[]', '@', 'Nested groups and/or segments.'],
      'minOccurs?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'The minimum number of times this group must be present/repeated.',
      ],
      'name?': ['string', '@', 'The name of this group. For example, "ORDER_DETAIL".'],
    },
    '@',
    'An HL7v2 logical group construct.',
  ],
  GroupOrSegmentSchema: [
    { 'group?': 'SchemaGroupSchema', 'segment?': 'SchemaSegmentSchema' },
    '@',
    'Construct representing a logical group or a segment.',
  ],
}).export().GroupOrSegmentSchema

export type GroupOrSegment = typeof GroupOrSegmentSchema.infer

export const SchemaGroupSchema = scope({
  SchemaSegmentSchema: SchemaSegmentSchema,
  SchemaGroupSchema: [
    {
      'choice?': [
        'boolean',
        '@',
        'True indicates that this is a choice group, meaning that only one of its segments can exist in a given message.',
      ],
      'maxOccurs?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'The maximum number of times this group can be repeated. 0 or -1 means unbounded.',
      ],
      'members?': ['GroupOrSegmentSchema[]', '@', 'Nested groups and/or segments.'],
      'minOccurs?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'The minimum number of times this group must be present/repeated.',
      ],
      'name?': ['string', '@', 'The name of this group. For example, "ORDER_DETAIL".'],
    },
    '@',
    'An HL7v2 logical group construct.',
  ],
  GroupOrSegmentSchema: [
    { 'group?': 'SchemaGroupSchema', 'segment?': 'SchemaSegmentSchema' },
    '@',
    'Construct representing a logical group or a segment.',
  ],
}).export().SchemaGroupSchema

export type SchemaGroup = typeof SchemaGroupSchema.infer

export const VersionSourceSchema = type({
  'mshField?': type('string').describe(
    'The field to extract from the MSH segment. For example, "3.1" or "18[1].1".',
  ),
  'value?': type('string').describe(
    'The value to match with the field. For example, "My Application Name" or "2.3".',
  ),
}).describe('Describes a selector for extracting and matching an MSH field to a value.')

export type VersionSource = typeof VersionSourceSchema.infer

export const Hl7SchemaConfigSchema = type({
  'messageSchemaConfigs?': type({ '[string]': SchemaGroupSchema }).describe(
    'Map from each HL7v2 message type and trigger event pair, such as ADT_A04, to its schema configuration root group.',
  ),
  'version?': type(VersionSourceSchema)
    .array()
    .describe(
      'Each VersionSource is tested and only if they all match is the schema used for the message.',
    ),
}).describe(
  'Root config message for HL7v2 schema. This contains a schema structure of groups and segments, and filters that determine which messages to apply the schema structure to.',
)

export type Hl7SchemaConfig = typeof Hl7SchemaConfigSchema.infer

export const TypeSchema = type({
  'fields?': type(FieldSchema)
    .array()
    .describe('The (sub) fields this type has (if not primitive).'),
  'name?': type('string').describe(
    'The name of this type. This would be the segment or datatype name. For example, "PID" or "XPN".',
  ),
  'primitive?': type("'PRIMITIVE_UNSPECIFIED' | 'STRING' | 'VARIES' | 'UNESCAPED_STRING'").describe(
    'If this is a primitive type then this field is the type of the primitive For example, STRING. Leave unspecified for composite types.',
  ),
}).describe('A type definition for some HL7v2 type (incl. Segments and Datatypes).')

export type Type = typeof TypeSchema.infer

export const Hl7TypesConfigSchema = type({
  'type?': type(TypeSchema).array().describe('The HL7v2 type definitions.'),
  'version?': type(VersionSourceSchema)
    .array()
    .describe(
      'The version selectors that this config applies to. A message must match ALL version sources to apply.',
    ),
}).describe('Root config for HL7v2 datatype definitions for a specific HL7v2 version.')

export type Hl7TypesConfig = typeof Hl7TypesConfigSchema.infer

export const Hl7V2NotificationConfigSchema = type({
  'filter?': type('string').describe(
    'Restricts notifications sent for messages matching a filter. If this is empty, all messages are matched. The following syntax is available: * A string field value can be written as text inside quotation marks, for example `"query text"`. The only valid relational operation for text fields is equality (`=`), where text is searched within the field, rather than having the field be equal to the text. For example, `"Comment = great"` returns messages with `great` in the comment field. * A number field value can be written as an integer, a decimal, or an exponential. The valid relational operators for number fields are the equality operator (`=`), along with the less than/greater than operators (`<`, `<=`, `>`, `>=`). Note that there is no inequality (`!=`) operator. You can prepend the `NOT` operator to an expression to negate it. * A date field value must be written in `yyyy-mm-dd` form. Fields with date and time use the RFC3339 time format. Leading zeros are required for one-digit months and days. The valid relational operators for date fields are the equality operator (`=`) , along with the less than/greater than operators (`<`, `<=`, `>`, `>=`). Note that there is no inequality (`!=`) operator. You can prepend the `NOT` operator to an expression to negate it. * Multiple field query expressions can be combined in one query by adding `AND` or `OR` operators between the expressions. If a boolean operator appears within a quoted string, it is not treated as special, it\'s just another part of the character string to be matched. You can prepend the `NOT` operator to an expression to negate it. Fields/functions available for filtering are: * `message_type`, from the MSH-9.1 field. For example, `NOT message_type = "ADT"`. * `send_date` or `sendDate`, the YYYY-MM-DD date the message was sent in the dataset\'s time_zone, from the MSH-7 segment. For example, `send_date < "2017-01-02"`. * `send_time`, the timestamp when the message was sent, using the RFC3339 time format for comparisons, from the MSH-7 segment. For example, `send_time < "2017-01-02T00:00:00-05:00"`. * `create_time`, the timestamp when the message was created in the HL7v2 store. Use the RFC3339 time format for comparisons. For example, `create_time < "2017-01-02T00:00:00-05:00"`. * `send_facility`, the care center that the message came from, from the MSH-4 segment. For example, `send_facility = "ABC"`. * `PatientId(value, type)`, which matches if the message lists a patient having an ID of the given value and type in the PID-2, PID-3, or PID-4 segments. For example, `PatientId("123456", "MRN")`. * `labels.x`, a string value of the label with key `x` as set using the Message.labels map. For example, `labels."priority"="high"`. The operator `:*` can be used to assert the existence of a label. For example, `labels."priority":*`.',
  ),
  'pubsubTopic?': type('string').describe(
    "The [Pub/Sub](https://cloud.google.com/pubsub/docs/) topic that notifications of changes are published on. Supplied by the client. The notification is a `PubsubMessage` with the following fields: * `PubsubMessage.Data` contains the resource name. * `PubsubMessage.MessageId` is the ID of this notification. It is guaranteed to be unique within the topic. * `PubsubMessage.PublishTime` is the time when the message was published. Note that notifications are only sent if the topic is non-empty. [Topic names](https://cloud.google.com/pubsub/docs/overview#names) must be scoped to a project. Cloud Healthcare API service account must have publisher permissions on the given Pub/Sub topic. Not having adequate permissions causes the calls that send notifications to fail. If a notification can't be published to Pub/Sub, errors are logged to Cloud Logging. For more information, see [Viewing error logs in Cloud Logging](https://cloud.google.com/healthcare/docs/how-tos/logging).",
  ),
}).describe('Specifies where and whether to send notifications upon changes to a data store.')

export type Hl7V2NotificationConfig = typeof Hl7V2NotificationConfigSchema.infer

export const SchemaPackageSchema = type({
  'ignoreMinOccurs?': type('boolean').describe(
    'Flag to ignore all min_occurs restrictions in the schema. This means that incoming messages can omit any group, segment, field, component, or subcomponent.',
  ),
  'schemas?': type(Hl7SchemaConfigSchema)
    .array()
    .describe(
      'Schema configs that are layered based on their VersionSources that match the incoming message. Schema configs present in higher indices override those in lower indices with the same message type and trigger event if their VersionSources all match an incoming message.',
    ),
  'schematizedParsingType?': type(
    "'SCHEMATIZED_PARSING_TYPE_UNSPECIFIED' | 'SOFT_FAIL' | 'HARD_FAIL'",
  ).describe('Determines how messages that fail to parse are handled.'),
  'types?': type(Hl7TypesConfigSchema)
    .array()
    .describe(
      'Schema type definitions that are layered based on their VersionSources that match the incoming message. Type definitions present in higher indices override those in lower indices with the same type name if their VersionSources all match an incoming message.',
    ),
  'unexpectedSegmentHandling?': type(
    "'UNEXPECTED_SEGMENT_HANDLING_MODE_UNSPECIFIED' | 'FAIL' | 'SKIP' | 'PARSE'",
  ).describe(
    'Determines how unexpected segments (segments not matched to the schema) are handled.',
  ),
}).describe('A schema package contains a set of schemas and type definitions.')

export type SchemaPackage = typeof SchemaPackageSchema.infer

export const ParserConfigSchema = type({
  'allowNullHeader?': type('boolean').describe(
    'Determines whether messages with no header are allowed.',
  ),
  'schema?': SchemaPackageSchema.describe(
    'Schemas used to parse messages in this store, if schematized parsing is desired.',
  ),
  'segmentTerminator?': type('string').describe(
    "Byte(s) to use as the segment terminator. If this is unset, '\\r' is used as segment terminator, matching the HL7 version 2 specification.",
  ),
  'version?': type("'PARSER_VERSION_UNSPECIFIED' | 'V1' | 'V2' | 'V3'").describe(
    'Immutable. Determines the version of both the default parser to be used when `schema` is not given, as well as the schematized parser used when `schema` is specified. This field is immutable after HL7v2 store creation.',
  ),
}).describe('The configuration for the parser. It determines how the server parses the messages.')

export type ParserConfig = typeof ParserConfigSchema.infer

export const Hl7V2StoreSchema = type({
  'labels?': type({ '[string]': 'string' }).describe(
    'User-supplied key-value pairs used to organize HL7v2 stores. Label keys must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: \\p{Ll}\\p{Lo}{0,62} Label values are optional, must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} No more than 64 labels can be associated with a given store.',
  ),
  'name?': type('string').describe(
    'Resource name of the HL7v2 store, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/hl7V2Stores/{hl7v2_store_id}`.',
  ),
  'notificationConfig?': NotificationConfigSchema.describe(
    'The notification destination all messages (both Ingest & Create) are published on. Only the message name is sent as part of the notification. If this is unset, no notifications are sent. Supplied by the client.',
  ),
  'notificationConfigs?': type(Hl7V2NotificationConfigSchema)
    .array()
    .describe(
      'A list of notification configs. Each configuration uses a filter to determine whether to publish a message (both Ingest & Create) on the corresponding notification destination. Only the message name is sent as part of the notification. Supplied by the client.',
    ),
  'parserConfig?': ParserConfigSchema.describe(
    'The configuration for the parser. It determines how the server parses the messages.',
  ),
  'rejectDuplicateMessage?': type('boolean').describe(
    'Determines whether to reject duplicate messages. A duplicate message is a message with the same raw bytes as a message that has already been ingested/created in this HL7v2 store. The default value is false, meaning that the store accepts the duplicate messages and it also returns the same ACK message in the IngestMessageResponse as has been returned previously. Note that only one resource is created in the store. When this field is set to true, CreateMessage/IngestMessage requests with a duplicate message will be rejected by the store, and IngestMessageErrorDetail returns a NACK message upon rejection.',
  ),
}).describe('Represents an HL7v2 store.')

export type Hl7V2Store = typeof Hl7V2StoreSchema.infer

export const HttpBodySchema = type({
  'contentType?': type('string').describe(
    'The HTTP Content-Type header value specifying the content type of the body.',
  ),
  'data?': type('string').describe('The HTTP request/response body as raw binary.'),
  'extensions?': type(
    type({
      '[string]': type('unknown').describe(
        'Properties of the object. Contains field @type with type URL.',
      ),
    }),
  )
    .array()
    .describe(
      'Application specific response metadata. Must be set in the first response for streaming APIs.',
    ),
}).describe(
  "Message that represents an arbitrary HTTP body. It should only be used for payload formats that can't be represented as JSON, such as raw binary or an HTML page. This message can be used both in streaming and non-streaming API methods in the request as well as the response. It can be used as a top-level request field, which is convenient if one wants to extract parameters from either the URL or HTTP template into the request fields and also want access to the raw HTTP body. Example: message GetResourceRequest { // A unique request id. string request_id = 1; // The raw HTTP body is bound to this field. google.api.HttpBody http_body = 2; } service ResourceService { rpc GetResource(GetResourceRequest) returns (google.api.HttpBody); rpc UpdateResource(google.api.HttpBody) returns (google.protobuf.Empty); } Example with streaming methods: service CaldavService { rpc GetCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); rpc UpdateCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); } Use of this type only changes how the request and response bodies are handled, all other features will continue to work unchanged.",
)

export type HttpBody = typeof HttpBodySchema.infer

export const ImportAnnotationsRequestSchema = type({
  'gcsSource?': GoogleCloudHealthcareV1beta1AnnotationGcsSourceSchema,
}).describe(
  'Request to import Annotations. The Annotations to be imported must have client-supplied resource names which indicate the annotation resource. The import operation is not atomic. If a failure occurs, any annotations already imported are not removed.',
)

export type ImportAnnotationsRequest = typeof ImportAnnotationsRequestSchema.infer

export const ImportAnnotationsResponseSchema = type({}).describe(
  'Final response of importing Annotations in successful case. This structure is included in the response. It is only included when the operation finishes.',
)

export type ImportAnnotationsResponse = typeof ImportAnnotationsResponseSchema.infer

export const ImportDicomDataRequestSchema = type({
  'gcsSource?': GoogleCloudHealthcareV1beta1DicomGcsSourceSchema.describe(
    'Cloud Storage source data location and import configuration. The Cloud Healthcare Service Agent requires the `roles/storage.objectViewer` Cloud IAM roles on the Cloud Storage location.',
  ),
}).describe(
  'Imports data into the specified DICOM store. Returns an error if any of the files to import are not DICOM files. This API accepts duplicate DICOM instances by ignoring the newly-pushed instance. It does not overwrite.',
)

export type ImportDicomDataRequest = typeof ImportDicomDataRequestSchema.infer

export const ImportDicomDataResponseSchema = type({}).describe(
  'Returns additional information in regards to a completed DICOM store import.',
)

export type ImportDicomDataResponse = typeof ImportDicomDataResponseSchema.infer

export const ImportMessagesRequestSchema = type({
  'gcsSource?': GcsSourceSchema.describe(
    'Cloud Storage source data location and import configuration. The Cloud Healthcare Service Agent requires the `roles/storage.objectViewer` Cloud IAM roles on the Cloud Storage location.',
  ),
}).describe('Request to import messages.')

export type ImportMessagesRequest = typeof ImportMessagesRequestSchema.infer

export const ImportMessagesResponseSchema = type({}).describe(
  'Final response of importing messages. This structure is included in the response to describe the detailed outcome. It is only included when the operation finishes successfully.',
)

export type ImportMessagesResponse = typeof ImportMessagesResponseSchema.infer

export const ImportResourcesRequestSchema = type({
  'contentStructure?': type(
    "'CONTENT_STRUCTURE_UNSPECIFIED' | 'BUNDLE' | 'RESOURCE' | 'BUNDLE_PRETTY' | 'RESOURCE_PRETTY'",
  ).describe(
    'The content structure in the source location. If not specified, the server treats the input source files as BUNDLE.',
  ),
  'gcsSource?': GoogleCloudHealthcareV1beta1FhirGcsSourceSchema.describe(
    'Cloud Storage source data location and import configuration. The Cloud Healthcare Service Agent requires the `roles/storage.objectViewer` Cloud IAM roles on the Cloud Storage location. The Healthcare Service Agent Each Cloud Storage object should be a text file that contains the format specified in ContentStructure.',
  ),
}).describe('Request to import resources.')

export type ImportResourcesRequest = typeof ImportResourcesRequestSchema.infer

export const IngestMessageRequestSchema = type({
  'message?': MessageSchema.describe('HL7v2 message to ingest.'),
}).describe('Ingests a message into the specified HL7v2 store.')

export type IngestMessageRequest = typeof IngestMessageRequestSchema.infer

export const IngestMessageResponseSchema = type({
  'hl7Ack?': type('string').describe('HL7v2 ACK message.'),
  'message?': MessageSchema.describe('Created message resource.'),
}).describe('Acknowledges that a message has been ingested into the specified HL7v2 store.')

export type IngestMessageResponse = typeof IngestMessageResponseSchema.infer

export const ListAnnotationStoresResponseSchema = type({
  'annotationStores?': type(AnnotationStoreSchema)
    .array()
    .describe(
      "The returned Annotation stores. Won't be more Annotation stores than the value of page_size in the request.",
    ),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results or empty if there are no more results in the list.',
  ),
}).describe('Lists the Annotation stores in the given dataset.')

export type ListAnnotationStoresResponse = typeof ListAnnotationStoresResponseSchema.infer

export const ListAnnotationsResponseSchema = type({
  'annotations?': type(AnnotationSchema)
    .array()
    .describe(
      "The returned Annotations. Won't be more values than the value of page_size in the request. See `AnnotationView` in the request for populated fields.",
    ),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results or empty if there are no more results in the list.',
  ),
}).describe('Lists the Annotations in the specified Annotation store.')

export type ListAnnotationsResponse = typeof ListAnnotationsResponseSchema.infer

export const ListAttributeDefinitionsResponseSchema = type({
  'attributeDefinitions?': type(AttributeDefinitionSchema)
    .array()
    .describe(
      'The returned Attribute definitions. The maximum number of attributes returned is determined by the value of page_size in the ListAttributeDefinitionsRequest.',
    ),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
})

export type ListAttributeDefinitionsResponse = typeof ListAttributeDefinitionsResponseSchema.infer

export const ListConsentArtifactsResponseSchema = type({
  'consentArtifacts?': type(ConsentArtifactSchema)
    .array()
    .describe(
      'The returned Consent artifacts. The maximum number of artifacts returned is determined by the value of page_size in the ListConsentArtifactsRequest.',
    ),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
})

export type ListConsentArtifactsResponse = typeof ListConsentArtifactsResponseSchema.infer

export const ListConsentRevisionsResponseSchema = type({
  'consents?': type(ConsentSchema)
    .array()
    .describe(
      'The returned Consent revisions. The maximum number of revisions returned is determined by the value of `page_size` in the ListConsentRevisionsRequest.',
    ),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
})

export type ListConsentRevisionsResponse = typeof ListConsentRevisionsResponseSchema.infer

export const ListConsentStoresResponseSchema = type({
  'consentStores?': type(ConsentStoreSchema)
    .array()
    .describe(
      'The returned consent stores. The maximum number of stores returned is determined by the value of page_size in the ListConsentStoresRequest.',
    ),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
})

export type ListConsentStoresResponse = typeof ListConsentStoresResponseSchema.infer

export const ListConsentsResponseSchema = type({
  'consents?': type(ConsentSchema)
    .array()
    .describe(
      'The returned Consents. The maximum number of Consents returned is determined by the value of page_size in the ListConsentsRequest.',
    ),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
})

export type ListConsentsResponse = typeof ListConsentsResponseSchema.infer

export const ListDatasetsResponseSchema = type({
  'datasets?': type(DatasetSchema).array().describe('The first page of datasets.'),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
}).describe('Lists the available datasets.')

export type ListDatasetsResponse = typeof ListDatasetsResponseSchema.infer

export const ListDicomStoresResponseSchema = type({
  'dicomStores?': type(DicomStoreSchema)
    .array()
    .describe(
      "The returned DICOM stores. Won't be more DICOM stores than the value of page_size in the request.",
    ),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results or empty if there are no more results in the list.',
  ),
}).describe('Lists the DICOM stores in the given dataset.')

export type ListDicomStoresResponse = typeof ListDicomStoresResponseSchema.infer

export const ListFhirStoresResponseSchema = type({
  'fhirStores?': type(FhirStoreSchema)
    .array()
    .describe(
      "The returned FHIR stores. Won't be more FHIR stores than the value of page_size in the request.",
    ),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results or empty if there are no more results in the list.',
  ),
}).describe('Lists the FHIR stores in the given dataset.')

export type ListFhirStoresResponse = typeof ListFhirStoresResponseSchema.infer

export const ListHl7V2StoresResponseSchema = type({
  'hl7V2Stores?': type(Hl7V2StoreSchema)
    .array()
    .describe(
      "The returned HL7v2 stores. Won't be more HL7v2 stores than the value of page_size in the request.",
    ),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results or empty if there are no more results in the list.',
  ),
}).describe('Lists the HL7v2 stores in the given dataset.')

export type ListHl7V2StoresResponse = typeof ListHl7V2StoresResponseSchema.infer

export const LocationSchema = type({
  'displayName?': type('string').describe(
    'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
  ),
  'locationId?': type('string').describe(
    'The canonical id for this location. For example: `"us-east1"`.',
  ),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Service-specific metadata. For example the available capacity at the given location.',
  ),
  'name?': type('string').describe(
    'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
  ),
}).describe('A resource that represents Google Cloud Platform location.')

export type Location = typeof LocationSchema.infer

export const ListLocationsResponseSchema = type({
  'locations?': type(LocationSchema)
    .array()
    .describe('A list of locations that matches the specified filter in the request.'),
  'nextPageToken?': type('string').describe('The standard List next-page token.'),
}).describe('The response message for Locations.ListLocations.')

export type ListLocationsResponse = typeof ListLocationsResponseSchema.infer

export const ListMessagesResponseSchema = type({
  'hl7V2Messages?': type(MessageSchema)
    .array()
    .describe(
      "The returned Messages. Won't be more Messages than the value of page_size in the request. See view for populated fields.",
    ),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results or empty if there are no more results in the list.',
  ),
}).describe('Lists the messages in the specified HL7v2 store.')

export type ListMessagesResponse = typeof ListMessagesResponseSchema.infer

export const StatusSchema = type({
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The status code, which should be an enum value of google.rpc.Code.',
  ),
  'details?': type(
    type({
      '[string]': type('unknown').describe(
        'Properties of the object. Contains field @type with type URL.',
      ),
    }),
  )
    .array()
    .describe(
      'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    ),
  'message?': type('string').describe(
    'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
  ),
}).describe(
  'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
)

export type Status = typeof StatusSchema.infer

export const OperationSchema = type({
  'done?': type('boolean').describe(
    'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
  ),
  'error?': StatusSchema.describe(
    'The error result of the operation in case of failure or cancellation.',
  ),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
  ),
  'name?': type('string').describe(
    'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
  ),
  'response?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
  ),
}).describe(
  'This resource represents a long-running operation that is the result of a network API call.',
)

export type Operation = typeof OperationSchema.infer

export const ListOperationsResponseSchema = type({
  'nextPageToken?': type('string').describe('The standard List next-page token.'),
  'operations?': type(OperationSchema)
    .array()
    .describe('A list of operations that matches the specified filter in the request.'),
}).describe('The response message for Operations.ListOperations.')

export type ListOperationsResponse = typeof ListOperationsResponseSchema.infer

export const UserDataMappingSchema = type({
  'archiveTime?': type('string').describe(
    'Output only. Indicates the time when this mapping was archived.',
  ),
  'archived?': type('boolean').describe('Output only. Indicates whether this mapping is archived.'),
  'dataId?': type('string').describe('Required. A unique identifier for the mapped resource.'),
  'name?': type('string').describe(
    'Resource name of the User data mapping, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}/userDataMappings/{user_data_mapping_id}`.',
  ),
  'resourceAttributes?': type(AttributeSchema)
    .array()
    .describe(
      'Attributes of the resource. Only explicitly set attributes are displayed here. Attribute definitions with defaults set implicitly apply to these User data mappings. Attributes listed here must be single valued, that is, exactly one value is specified for the field "values" in each Attribute.',
    ),
  'userId?': type('string').describe("Required. User's UUID provided by the client."),
}).describe('Maps a resource to the associated user and Attributes.')

export type UserDataMapping = typeof UserDataMappingSchema.infer

export const ListUserDataMappingsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
  'userDataMappings?': type(UserDataMappingSchema)
    .array()
    .describe(
      'The returned User data mappings. The maximum number of User data mappings returned is determined by the value of page_size in the ListUserDataMappingsRequest.',
    ),
})

export type ListUserDataMappingsResponse = typeof ListUserDataMappingsResponseSchema.infer

export const ProgressCounterSchema = type({
  'failure?': type('string').describe('The number of units that failed in the operation.'),
  'pending?': type('string').describe('The number of units that are pending in the operation.'),
  'success?': type('string').describe('The number of units that succeeded in the operation.'),
}).describe("ProgressCounter provides counters to describe an operation's progress.")

export type ProgressCounter = typeof ProgressCounterSchema.infer

export const OperationMetadataSchema = type({
  'apiMethodName?': type('string').describe(
    'The name of the API method that initiated the operation.',
  ),
  'cancelRequested?': type('boolean').describe(
    'Specifies if cancellation was requested for the operation.',
  ),
  'counter?': ProgressCounterSchema,
  'createTime?': type('string').describe('The time at which the operation was created by the API.'),
  'endTime?': type('string').describe('The time at which execution was completed.'),
  'logsUrl?': type('string').describe(
    'A link to audit and error logs in the log viewer. Error logs are generated only by some operations, listed at [Viewing error logs in Cloud Logging](https://cloud.google.com/healthcare/docs/how-tos/logging).',
  ),
}).describe(
  "OperationMetadata provides information about the operation execution. Returned in the long-running operation's metadata field.",
)

export type OperationMetadata = typeof OperationMetadataSchema.infer

export const PolicySchema = type({
  'auditConfigs?': type(AuditConfigSchema)
    .array()
    .describe('Specifies cloud audit logging configuration for this policy.'),
  'bindings?': type(BindingSchema)
    .array()
    .describe(
      'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
    ),
  'etag?': type('string').describe(
    '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
  ),
  'version?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
  ),
}).describe(
  'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
)

export type Policy = typeof PolicySchema.infer

export const QueryAccessibleDataRequestSchema = type({
  'gcsDestination?': GoogleCloudHealthcareV1beta1ConsentGcsDestinationSchema.describe(
    'The Cloud Storage destination. The Cloud Healthcare API service account must have the `roles/storage.objectAdmin` Cloud IAM role for this Cloud Storage location. The object name is in the following format: query-accessible-data-result-{operation_id}.txt where each line contains a single data_id.',
  ),
  'requestAttributes?': type({ '[string]': 'string' }).describe(
    'The values of request attributes associated with this access request.',
  ),
  'resourceAttributes?': type({ '[string]': 'string' }).describe(
    'Optional. The values of resource attributes associated with the type of resources being requested. If no values are specified, then all resource types are included in the output.',
  ),
}).describe(
  'Queries all data_ids that are consented for a given use in the given consent store and writes them to a specified destination. The returned Operation includes a progress counter for the number of User data mappings processed. Errors are logged to Cloud Logging (see [Viewing error logs in Cloud Logging] (https://cloud.google.com/healthcare/docs/how-tos/logging) and [QueryAccessibleData] for a sample log entry).',
)

export type QueryAccessibleDataRequest = typeof QueryAccessibleDataRequestSchema.infer

export const QueryAccessibleDataResponseSchema = type({
  'gcsUris?': type('string[]').describe(
    'List of files, each of which contains a list of data_id(s) that are consented for a specified use in the request.',
  ),
}).describe(
  'Response for successful QueryAccessibleData operations. This structure is included in the response upon operation completion.',
)

export type QueryAccessibleDataResponse = typeof QueryAccessibleDataResponseSchema.infer

export const RejectConsentRequestSchema = type({
  'consentArtifact?': type('string').describe(
    "Optional. The resource name of the Consent artifact that contains documentation of the user's rejection of the draft Consent, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}/consentArtifacts/{consent_artifact_id}`. If the draft Consent had a Consent artifact, this Consent artifact overwrites it.",
  ),
}).describe(
  'Rejects the latest revision of the specified Consent by committing a new revision with `state` updated to `REJECTED`. If the latest revision of the given Consent is in the `REJECTED` state, no new revision is committed.',
)

export type RejectConsentRequest = typeof RejectConsentRequestSchema.infer

export const RevokeConsentRequestSchema = type({
  'consentArtifact?': type('string').describe(
    "Optional. The resource name of the Consent artifact that contains proof of the user's revocation of the Consent, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}/consentArtifacts/{consent_artifact_id}`.",
  ),
}).describe(
  'Revokes the latest revision of the specified Consent by committing a new revision with `state` updated to `REVOKED`. If the latest revision of the given Consent is in the `REVOKED` state, no new revision is committed.',
)

export type RevokeConsentRequest = typeof RevokeConsentRequestSchema.infer

export const SearchResourcesRequestSchema = type({
  'resourceType?': type('string').describe(
    'The FHIR resource type to search, such as Patient or Observation. For a complete list, see the FHIR Resource Index ([DSTU2](https://hl7.org/implement/standards/fhir/DSTU2/resourcelist.html), [STU3](https://hl7.org/implement/standards/fhir/STU3/resourcelist.html), [R4](https://hl7.org/implement/standards/fhir/R4/resourcelist.html)).',
  ),
}).describe('Request to search the resources in the specified FHIR store.')

export type SearchResourcesRequest = typeof SearchResourcesRequestSchema.infer

export const SetIamPolicyRequestSchema = type({
  'policy?': PolicySchema.describe(
    'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
  ),
  'updateMask?': type('string').describe(
    'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
  ),
}).describe('Request message for `SetIamPolicy` method.')

export type SetIamPolicyRequest = typeof SetIamPolicyRequestSchema.infer

export const TestIamPermissionsRequestSchema = type({
  'permissions?': type('string[]').describe(
    'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
  ),
}).describe('Request message for `TestIamPermissions` method.')

export type TestIamPermissionsRequest = typeof TestIamPermissionsRequestSchema.infer

export const TestIamPermissionsResponseSchema = type({
  'permissions?': type('string[]').describe(
    'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
  ),
}).describe('Response message for `TestIamPermissions` method.')

export type TestIamPermissionsResponse = typeof TestIamPermissionsResponseSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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
  param: { '~standard': type({ consentStore: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CheckDataAccessRequestSchema['~standard'] },
  response: { '~standard': CheckDataAccessResponseSchema['~standard'] },
})

export const postV1beta1ConsentStoreEvaluateUserConsentsHandler = defineHandler({
  param: { '~standard': type({ consentStore: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': EvaluateUserConsentsRequestSchema['~standard'] },
  response: { '~standard': EvaluateUserConsentsResponseSchema['~standard'] },
})

export const postV1beta1ConsentStoreQueryAccessibleDataHandler = defineHandler({
  param: { '~standard': type({ consentStore: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': QueryAccessibleDataRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1beta1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'view?':
        "'MESSAGE_VIEW_UNSPECIFIED' | 'RAW_ONLY' | 'PARSED_ONLY' | 'FULL' | 'SCHEMATIZED_ONLY' | 'BASIC'",
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const putV1beta1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': HttpBodySchema['~standard'] },
  response: { '~standard': HttpBodySchema['~standard'] },
})

export const deleteV1beta1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchV1beta1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': MessageSchema['~standard'] },
  response: { '~standard': MessageSchema['~standard'] },
})

export const getV1beta1NameEverythingHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      '_count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      '_page_token?': 'string',
      '_since?': 'string',
      '_type?': 'string',
      'end?': 'string',
      'start?': 'string',
    })['~standard'],
  },
  response: { '~standard': HttpBodySchema['~standard'] },
})

export const deleteV1beta1NamePurgeHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const getV1beta1NameTranslateHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'code?': 'string',
      'conceptMapVersion?': 'string',
      'system?': 'string',
    })['~standard'],
  },
  response: { '~standard': HttpBodySchema['~standard'] },
})

export const getV1beta1NameHistoryHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      '_at?': 'string',
      '_count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      '_page_token?': 'string',
      '_since?': 'string',
    })['~standard'],
  },
  response: { '~standard': HttpBodySchema['~standard'] },
})

export const getV1beta1NameFhirMetadataHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': HttpBodySchema['~standard'] },
})

export const getV1beta1NameLocationsHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListLocationsResponseSchema['~standard'] },
})

export const getV1beta1NameOperationsHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListOperationsResponseSchema['~standard'] },
})

export const postV1beta1NameActivateHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ActivateConsentRequestSchema['~standard'] },
  response: { '~standard': ConsentSchema['~standard'] },
})

export const postV1beta1NameArchiveHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ArchiveUserDataMappingRequestSchema['~standard'] },
  response: { '~standard': ArchiveUserDataMappingResponseSchema['~standard'] },
})

export const postV1beta1NameCancelHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CancelOperationRequestSchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const postV1beta1NameConfigureSearchHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ConfigureSearchRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteV1beta1NameDeleteRevisionHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const postV1beta1NameEvaluateHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': EvaluateAnnotationStoreRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1beta1NameExportHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ExportMessagesRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1beta1NameGetFHIRStoreMetricsHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': FhirStoreMetricsSchema['~standard'] },
})

export const postV1beta1NameImportHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ImportMessagesRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1beta1NameListRevisionsHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListConsentRevisionsResponseSchema['~standard'] },
})

export const postV1beta1NameRejectHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': RejectConsentRequestSchema['~standard'] },
  response: { '~standard': ConsentSchema['~standard'] },
})

export const postV1beta1NameRevokeHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': RevokeConsentRequestSchema['~standard'] },
  response: { '~standard': ConsentSchema['~standard'] },
})

export const postV1beta1NlpServiceAnalyzeEntitiesHandler = defineHandler({
  param: { '~standard': type({ nlpService: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AnalyzeEntitiesRequestSchema['~standard'] },
  response: { '~standard': AnalyzeEntitiesResponseSchema['~standard'] },
})

export const getV1beta1ParentAnnotationStoresHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListAnnotationStoresResponseSchema['~standard'] },
})

export const postV1beta1ParentAnnotationStoresHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'annotationStoreId?': 'string',
    })['~standard'],
  },
  json: { '~standard': AnnotationStoreSchema['~standard'] },
  response: { '~standard': AnnotationStoreSchema['~standard'] },
})

export const getV1beta1ParentAnnotationsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'view?': "'ANNOTATION_VIEW_UNSPECIFIED' | 'ANNOTATION_VIEW_BASIC' | 'ANNOTATION_VIEW_FULL'",
    })['~standard'],
  },
  response: { '~standard': ListAnnotationsResponseSchema['~standard'] },
})

export const postV1beta1ParentAnnotationsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AnnotationSchema['~standard'] },
  response: { '~standard': AnnotationSchema['~standard'] },
})

export const getV1beta1ParentAttributeDefinitionsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListAttributeDefinitionsResponseSchema['~standard'] },
})

export const postV1beta1ParentAttributeDefinitionsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'attributeDefinitionId?': 'string',
    })['~standard'],
  },
  json: { '~standard': AttributeDefinitionSchema['~standard'] },
  response: { '~standard': AttributeDefinitionSchema['~standard'] },
})

export const getV1beta1ParentConsentArtifactsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListConsentArtifactsResponseSchema['~standard'] },
})

export const postV1beta1ParentConsentArtifactsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ConsentArtifactSchema['~standard'] },
  response: { '~standard': ConsentArtifactSchema['~standard'] },
})

export const getV1beta1ParentConsentStoresHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListConsentStoresResponseSchema['~standard'] },
})

export const postV1beta1ParentConsentStoresHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'consentStoreId?': 'string',
    })['~standard'],
  },
  json: { '~standard': ConsentStoreSchema['~standard'] },
  response: { '~standard': ConsentStoreSchema['~standard'] },
})

export const getV1beta1ParentConsentsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListConsentsResponseSchema['~standard'] },
})

export const postV1beta1ParentConsentsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ConsentSchema['~standard'] },
  response: { '~standard': ConsentSchema['~standard'] },
})

export const getV1beta1ParentDatasetsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListDatasetsResponseSchema['~standard'] },
})

export const postV1beta1ParentDatasetsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'datasetId?': 'string',
    })['~standard'],
  },
  json: { '~standard': DatasetSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1beta1ParentDicomStoresHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListDicomStoresResponseSchema['~standard'] },
})

export const postV1beta1ParentDicomStoresHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'dicomStoreId?': 'string',
    })['~standard'],
  },
  json: { '~standard': DicomStoreSchema['~standard'] },
  response: { '~standard': DicomStoreSchema['~standard'] },
})

export const getV1beta1ParentDicomWebDicomWebPathHandler = defineHandler({
  param: { '~standard': type({ parent: 'string', dicomWebPath: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': HttpBodySchema['~standard'] },
})

export const postV1beta1ParentDicomWebDicomWebPathHandler = defineHandler({
  param: { '~standard': type({ parent: 'string', dicomWebPath: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': HttpBodySchema['~standard'] },
  response: { '~standard': HttpBodySchema['~standard'] },
})

export const deleteV1beta1ParentDicomWebDicomWebPathHandler = defineHandler({
  param: { '~standard': type({ parent: 'string', dicomWebPath: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const postV1beta1ParentFhirHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': HttpBodySchema['~standard'] },
  response: { '~standard': HttpBodySchema['~standard'] },
})

export const getV1beta1ParentFhirReferencesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      '_count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      '_page_token?': 'string',
      '_summary?': 'string',
      '_type?': 'string',
      'target?': 'string',
    })['~standard'],
  },
  response: { '~standard': HttpBodySchema['~standard'] },
})

export const getV1beta1ParentFhirConceptMapTranslateHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'code?': 'string',
      'conceptMapVersion?': 'string',
      'source?': 'string',
      'system?': 'string',
      'target?': 'string',
      'url?': 'string',
    })['~standard'],
  },
  response: { '~standard': HttpBodySchema['~standard'] },
})

export const getV1beta1ParentFhirObservationLastnHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': HttpBodySchema['~standard'] },
})

export const postV1beta1ParentFhirSearchHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SearchResourcesRequestSchema['~standard'] },
  response: { '~standard': HttpBodySchema['~standard'] },
})

export const postV1beta1ParentFhirResourceTypeSearchHandler = defineHandler({
  param: { '~standard': type({ parent: 'string', resourceType: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SearchResourcesRequestSchema['~standard'] },
  response: { '~standard': HttpBodySchema['~standard'] },
})

export const putV1beta1ParentFhirTypeHandler = defineHandler({
  param: { '~standard': type({ parent: 'string', type: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': HttpBodySchema['~standard'] },
  response: { '~standard': HttpBodySchema['~standard'] },
})

export const postV1beta1ParentFhirTypeHandler = defineHandler({
  param: { '~standard': type({ parent: 'string', type: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': HttpBodySchema['~standard'] },
  response: { '~standard': HttpBodySchema['~standard'] },
})

export const deleteV1beta1ParentFhirTypeHandler = defineHandler({
  param: { '~standard': type({ parent: 'string', type: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchV1beta1ParentFhirTypeHandler = defineHandler({
  param: { '~standard': type({ parent: 'string', type: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': HttpBodySchema['~standard'] },
  response: { '~standard': HttpBodySchema['~standard'] },
})

export const postV1beta1ParentFhirTypeValidateHandler = defineHandler({
  param: { '~standard': type({ parent: 'string', type: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'profile?': 'string',
    })['~standard'],
  },
  json: { '~standard': HttpBodySchema['~standard'] },
  response: { '~standard': HttpBodySchema['~standard'] },
})

export const getV1beta1ParentFhirStoresHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListFhirStoresResponseSchema['~standard'] },
})

export const postV1beta1ParentFhirStoresHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'fhirStoreId?': 'string',
    })['~standard'],
  },
  json: { '~standard': FhirStoreSchema['~standard'] },
  response: { '~standard': FhirStoreSchema['~standard'] },
})

export const getV1beta1ParentHl7V2StoresHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListHl7V2StoresResponseSchema['~standard'] },
})

export const postV1beta1ParentHl7V2StoresHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'hl7V2StoreId?': 'string',
    })['~standard'],
  },
  json: { '~standard': Hl7V2StoreSchema['~standard'] },
  response: { '~standard': Hl7V2StoreSchema['~standard'] },
})

export const getV1beta1ParentMessagesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'view?':
        "'MESSAGE_VIEW_UNSPECIFIED' | 'RAW_ONLY' | 'PARSED_ONLY' | 'FULL' | 'SCHEMATIZED_ONLY' | 'BASIC'",
    })['~standard'],
  },
  response: { '~standard': ListMessagesResponseSchema['~standard'] },
})

export const postV1beta1ParentMessagesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CreateMessageRequestSchema['~standard'] },
  response: { '~standard': MessageSchema['~standard'] },
})

export const getV1beta1ParentMessagesBatchGetHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'view?':
        "'MESSAGE_VIEW_UNSPECIFIED' | 'RAW_ONLY' | 'PARSED_ONLY' | 'FULL' | 'SCHEMATIZED_ONLY' | 'BASIC'",
    })['~standard'],
  },
  response: { '~standard': BatchGetMessagesResponseSchema['~standard'] },
})

export const postV1beta1ParentMessagesIngestHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': IngestMessageRequestSchema['~standard'] },
  response: { '~standard': IngestMessageResponseSchema['~standard'] },
})

export const getV1beta1ParentUserDataMappingsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListUserDataMappingsResponseSchema['~standard'] },
})

export const postV1beta1ParentUserDataMappingsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': UserDataMappingSchema['~standard'] },
  response: { '~standard': UserDataMappingSchema['~standard'] },
})

export const getV1beta1ResourceGetIamPolicyHandler = defineHandler({
  param: { '~standard': type({ resource: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'options.requestedPolicyVersion?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PolicySchema['~standard'] },
})

export const postV1beta1ResourceSetIamPolicyHandler = defineHandler({
  param: { '~standard': type({ resource: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SetIamPolicyRequestSchema['~standard'] },
  response: { '~standard': PolicySchema['~standard'] },
})

export const postV1beta1ResourceTestIamPermissionsHandler = defineHandler({
  param: { '~standard': type({ resource: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': TestIamPermissionsRequestSchema['~standard'] },
  response: { '~standard': TestIamPermissionsResponseSchema['~standard'] },
})

export const postV1beta1SourceDatasetDeidentifyHandler = defineHandler({
  param: { '~standard': type({ sourceDataset: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': DeidentifyDatasetRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1beta1SourceStoreDeidentifyHandler = defineHandler({
  param: { '~standard': type({ sourceStore: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': DeidentifyFhirStoreRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})
