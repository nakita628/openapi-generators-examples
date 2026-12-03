import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ImageConfigSchema = Type.Object(
  {
    additionalInfoTypes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Additional InfoTypes to redact in the images in addition to those used by `text_redaction_mode`. Can only be used when `text_redaction_mode` is set to `REDACT_SENSITIVE_TEXT`, `REDACT_SENSITIVE_TEXT_CLEAN_DESCRIPTORS` or `TEXT_REDACTION_MODE_UNSPECIFIED`.',
      }),
    ),
    excludeInfoTypes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'InfoTypes to skip redacting, overriding those used by `text_redaction_mode`. Can only be used when `text_redaction_mode` is set to `REDACT_SENSITIVE_TEXT` or `REDACT_SENSITIVE_TEXT_CLEAN_DESCRIPTORS`.',
      }),
    ),
    textRedactionMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('TEXT_REDACTION_MODE_UNSPECIFIED'),
          Type.Literal('REDACT_ALL_TEXT'),
          Type.Literal('REDACT_SENSITIVE_TEXT'),
          Type.Literal('REDACT_NO_TEXT'),
          Type.Literal('REDACT_SENSITIVE_TEXT_CLEAN_DESCRIPTORS'),
        ],
        { description: 'Determines how to redact text from image.' },
      ),
    ),
  },
  { ref: 'ImageConfig', description: 'Specifies how to handle de-identification of image pixels.' },
)

export type ImageConfig = Static<typeof ImageConfigSchema>

export const CleanTextTagSchema = Type.Object(
  {},
  {
    ref: 'CleanTextTag',
    description:
      'Inspect text and transform sensitive text. Configurable using `TextConfig`. Supported [Value Representations] (http://dicom.nema.org/medical/dicom/2018e/output/chtml/part05/sect_6.2.html#table_6.2-1): AE, LO, LT, PN, SH, ST, UC, UT, DA, DT, AS',
  },
)

export type CleanTextTag = Static<typeof CleanTextTagSchema>

export const DeleteTagSchema = Type.Object({}, { ref: 'DeleteTag', description: 'Delete tag.' })

export type DeleteTag = Static<typeof DeleteTagSchema>

export const KeepTagSchema = Type.Object({}, { ref: 'KeepTag', description: 'Keep tag unchanged.' })

export type KeepTag = Static<typeof KeepTagSchema>

export const RecurseTagSchema = Type.Object(
  {},
  {
    ref: 'RecurseTag',
    description:
      'Recursively apply DICOM de-id to tags nested in a sequence. Supported [Value Representation] (http://dicom.nema.org/medical/dicom/2018e/output/chtml/part05/sect_6.2.html#table_6.2-1): SQ',
  },
)

export type RecurseTag = Static<typeof RecurseTagSchema>

export const RegenUidTagSchema = Type.Object(
  {},
  {
    ref: 'RegenUidTag',
    description:
      'Replace UID with a new generated UID. Supported [Value Representation] (http://dicom.nema.org/medical/dicom/2018e/output/chtml/part05/sect_6.2.html#table_6.2-1): UI',
  },
)

export type RegenUidTag = Static<typeof RegenUidTagSchema>

export const RemoveTagSchema = Type.Object(
  {},
  { ref: 'RemoveTag', description: 'Replace with empty tag.' },
)

export type RemoveTag = Static<typeof RemoveTagSchema>

export const ResetTagSchema = Type.Object(
  {},
  { ref: 'ResetTag', description: 'Reset tag to a placeholder value.' },
)

export type ResetTag = Static<typeof ResetTagSchema>

export const ActionSchema = Type.Object(
  {
    cleanImageTag: Type.Optional(ImageConfigSchema),
    cleanTextTag: Type.Optional(CleanTextTagSchema),
    deleteTag: Type.Optional(DeleteTagSchema),
    keepTag: Type.Optional(KeepTagSchema),
    queries: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Select all tags with the listed tag IDs, names, or Value Representations (VRs). Examples: ID: "00100010" Keyword: "PatientName" VR: "PN"',
      }),
    ),
    recurseTag: Type.Optional(RecurseTagSchema),
    regenUidTag: Type.Optional(RegenUidTagSchema),
    removeTag: Type.Optional(RemoveTagSchema),
    resetTag: Type.Optional(ResetTagSchema),
  },
  {
    ref: 'Action',
    description: 'Specifies a selection of tags and an `Action` to apply to each one.',
  },
)

export type Action = Static<typeof ActionSchema>

export const ActivateConsentRequestSchema = Type.Object(
  {
    consentArtifact: Type.Optional(
      Type.String({
        description:
          "Required. The resource name of the Consent artifact that contains documentation of the user's consent, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}/consentArtifacts/{consent_artifact_id}`. If the draft Consent had a Consent artifact, this Consent artifact overwrites it.",
      }),
    ),
    expireTime: Type.Optional(
      Type.String({ description: 'Timestamp in UTC of when this Consent is considered expired.' }),
    ),
    ttl: Type.Optional(
      Type.String({
        description: 'The time to live for this Consent from when it is marked as active.',
      }),
    ),
  },
  {
    ref: 'ActivateConsentRequest',
    description:
      'Activates the latest revision of the specified Consent by committing a new revision with `state` updated to `ACTIVE`. If the latest revision of the given Consent is in the `ACTIVE` state, no new revision is committed. A FAILED_PRECONDITION error occurs if the latest revision of the given consent is in the `REJECTED` or `REVOKED` state.',
  },
)

export type ActivateConsentRequest = Static<typeof ActivateConsentRequestSchema>

export const AnalyzeEntitiesRequestSchema = Type.Object(
  {
    documentContent: Type.Optional(
      Type.String({ description: 'document_content is a document to be annotated.' }),
    ),
    licensedVocabularies: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('LICENSED_VOCABULARY_UNSPECIFIED'),
          Type.Literal('ICD10CM'),
          Type.Literal('SNOMEDCT_US'),
        ]),
        {
          description:
            'A list of licensed vocabularies to use in the request, in addition to the default unlicensed vocabularies.',
        },
      ),
    ),
  },
  {
    ref: 'AnalyzeEntitiesRequest',
    description: 'The request to analyze healthcare entities in a document.',
  },
)

export type AnalyzeEntitiesRequest = Static<typeof AnalyzeEntitiesRequestSchema>

export const EntitySchema = Type.Object(
  {
    entityId: Type.Optional(
      Type.String({
        description:
          'entity_id is a first class field entity_id uniquely identifies this concept and its meta-vocabulary. For example, "UMLS/C0000970".',
      }),
    ),
    preferredTerm: Type.Optional(
      Type.String({
        description:
          'preferred_term is the preferred term for this concept. For example, "Acetaminophen". For ad hoc entities formed by normalization, this is the most popular unnormalized string.',
      }),
    ),
    vocabularyCodes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Vocabulary codes are first-class fields and differentiated from the concept unique identifier (entity_id). vocabulary_codes contains the representation of this concept in particular vocabularies, such as ICD-10, SNOMED-CT and RxNORM. These are prefixed by the name of the vocabulary, followed by the unique code within that vocabulary. For example, "RXNORM/A10334543".',
      }),
    ),
  },
  { ref: 'Entity', description: 'The candidate entities that an entity mention could link to.' },
)

export type Entity = Static<typeof EntitySchema>

export const FeatureSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({
        description: "The model's confidence in this feature annotation. A number between 0 and 1.",
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'The value of this feature annotation. Its range depends on the type of the feature.',
      }),
    ),
  },
  { ref: 'Feature', description: 'A feature of an entity mention.' },
)

export type Feature = Static<typeof FeatureSchema>

export const LinkedEntitySchema = Type.Object(
  {
    entityId: Type.Optional(
      Type.String({
        description:
          'entity_id is a concept unique identifier. These are prefixed by a string that identifies the entity coding system, followed by the unique identifier within that system. For example, "UMLS/C0000970". This also supports ad hoc entities, which are formed by normalizing entity mention content.',
      }),
    ),
  },
  {
    ref: 'LinkedEntity',
    description:
      'EntityMentions can be linked to multiple entities using a LinkedEntity message lets us add other fields, e.g. confidence.',
  },
)

export type LinkedEntity = Static<typeof LinkedEntitySchema>

export const TextSpanSchema = Type.Object(
  {
    beginOffset: Type.Optional(
      Type.Integer({ description: 'The unicode codepoint index of the beginning of this span.' }),
    ),
    content: Type.Optional(
      Type.String({ description: 'The original text contained in this span.' }),
    ),
  },
  { ref: 'TextSpan', description: 'A span of text in the provided document.' },
)

export type TextSpan = Static<typeof TextSpanSchema>

export const EntityMentionSchema = Type.Object(
  {
    certaintyAssessment: Type.Optional(FeatureSchema),
    confidence: Type.Optional(
      Type.Number({
        description:
          "The model's confidence in this entity mention annotation. A number between 0 and 1.",
      }),
    ),
    linkedEntities: Type.Optional(
      Type.Array(LinkedEntitySchema, {
        description:
          'linked_entities are candidate ontological concepts that this entity mention may refer to. They are sorted by decreasing confidence.',
      }),
    ),
    mentionId: Type.Optional(
      Type.String({
        description: 'mention_id uniquely identifies each entity mention in a single response.',
      }),
    ),
    subject: Type.Optional(FeatureSchema),
    temporalAssessment: Type.Optional(FeatureSchema),
    text: Type.Optional(TextSpanSchema),
    type: Type.Optional(
      Type.String({
        description:
          'The semantic type of the entity: UNKNOWN_ENTITY_TYPE, ALONE, ANATOMICAL_STRUCTURE, ASSISTED_LIVING, BF_RESULT, BM_RESULT, BM_UNIT, BM_VALUE, BODY_FUNCTION, BODY_MEASUREMENT, COMPLIANT, DOESNOT_FOLLOWUP, FAMILY, FOLLOWSUP, LABORATORY_DATA, LAB_RESULT, LAB_UNIT, LAB_VALUE, MEDICAL_DEVICE, MEDICINE, MED_DOSE, MED_DURATION, MED_FORM, MED_FREQUENCY, MED_ROUTE, MED_STATUS, MED_STRENGTH, MED_TOTALDOSE, MED_UNIT, NON_COMPLIANT, OTHER_LIVINGSTATUS, PROBLEM, PROCEDURE, PROCEDURE_RESULT, PROC_METHOD, REASON_FOR_NONCOMPLIANCE, SEVERITY, SUBSTANCE_ABUSE, UNCLEAR_FOLLOWUP.',
      }),
    ),
  },
  { ref: 'EntityMention', description: 'An entity mention in the document.' },
)

export type EntityMention = Static<typeof EntityMentionSchema>

export const EntityMentionRelationshipSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({
        description: "The model's confidence in this annotation. A number between 0 and 1.",
      }),
    ),
    objectId: Type.Optional(
      Type.String({ description: 'object_id is the id of the object entity mention.' }),
    ),
    subjectId: Type.Optional(
      Type.String({ description: 'subject_id is the id of the subject entity mention.' }),
    ),
  },
  {
    ref: 'EntityMentionRelationship',
    description: 'Defines directed relationship from one entity mention to another.',
  },
)

export type EntityMentionRelationship = Static<typeof EntityMentionRelationshipSchema>

export const AnalyzeEntitiesResponseSchema = Type.Object(
  {
    entities: Type.Optional(
      Type.Array(EntitySchema, {
        description:
          'The union of all the candidate entities that the entity_mentions in this response could link to. These are UMLS concepts or normalized mention content.',
      }),
    ),
    entityMentions: Type.Optional(
      Type.Array(EntityMentionSchema, {
        description:
          'entity_mentions contains all the annotated medical entities that were mentioned in the provided document.',
      }),
    ),
    relationships: Type.Optional(
      Type.Array(EntityMentionRelationshipSchema, {
        description:
          'relationships contains all the binary relationships that were identified between entity mentions within the provided document.',
      }),
    ),
  },
  {
    ref: 'AnalyzeEntitiesResponse',
    description: 'Includes recognized entity mentions and relationships between them.',
  },
)

export type AnalyzeEntitiesResponse = Static<typeof AnalyzeEntitiesResponseSchema>

export const CloudHealthcareSourceSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'Full path of a Cloud Healthcare API resource.' }),
    ),
  },
  { ref: 'CloudHealthcareSource', description: 'Cloud Healthcare API resource.' },
)

export type CloudHealthcareSource = Static<typeof CloudHealthcareSourceSchema>

export const AnnotationSourceSchema = Type.Object(
  { cloudHealthcareSource: Type.Optional(CloudHealthcareSourceSchema) },
  {
    ref: 'AnnotationSource',
    description: 'AnnotationSource holds the source information of the annotation.',
  },
)

export type AnnotationSource = Static<typeof AnnotationSourceSchema>

export const VertexSchema = Type.Object(
  {
    x: Type.Optional(Type.Number({ description: 'X coordinate.' })),
    y: Type.Optional(Type.Number({ description: 'Y coordinate.' })),
  },
  { ref: 'Vertex', description: 'A 2D coordinate in an image. The origin is the top-left.' },
)

export type Vertex = Static<typeof VertexSchema>

export const BoundingPolySchema = Type.Object(
  {
    label: Type.Optional(Type.String({ description: 'A description of this polygon.' })),
    vertices: Type.Optional(
      Type.Array(VertexSchema, { description: 'List of the vertices of this polygon.' }),
    ),
  },
  { ref: 'BoundingPoly', description: 'A bounding polygon for the detected image annotation.' },
)

export type BoundingPoly = Static<typeof BoundingPolySchema>

export const ImageAnnotationSchema = Type.Object(
  {
    boundingPolys: Type.Optional(
      Type.Array(BoundingPolySchema, {
        description: 'The list of polygons outlining the sensitive regions in the image.',
      }),
    ),
    frameIndex: Type.Optional(
      Type.Integer({
        description:
          '0-based index of the image frame. For example, an image frame in a DICOM instance.',
      }),
    ),
  },
  { ref: 'ImageAnnotation', description: 'Image annotation.' },
)

export type ImageAnnotation = Static<typeof ImageAnnotationSchema>

export const ResourceAnnotationSchema = Type.Object(
  { label: Type.Optional(Type.String({ description: 'A description of the annotation record.' })) },
  { ref: 'ResourceAnnotation', description: 'Resource level annotation.' },
)

export type ResourceAnnotation = Static<typeof ResourceAnnotationSchema>

export const FindingSchema = Type.Object(
  {
    end: Type.Optional(
      Type.String({ description: 'Zero-based ending index of the found text, exclusively.' }),
    ),
    infoType: Type.Optional(
      Type.String({
        description:
          'The type of information stored in this text range. For example, HumanName, BirthDate, or Address.',
      }),
    ),
    quote: Type.Optional(
      Type.String({
        description:
          'The snippet of the sensitive text. This field is only populated during deidentification if `store_quote` is set to true in DeidentifyConfig.',
      }),
    ),
    start: Type.Optional(
      Type.String({ description: 'Zero-based starting index of the found text, inclusively.' }),
    ),
  },
  { ref: 'Finding' },
)

export type Finding = Static<typeof FindingSchema>

export const DetailSchema = Type.Object(
  { findings: Type.Optional(Type.Array(FindingSchema)) },
  {
    ref: 'Detail',
    description: 'Contains multiple sensitive information findings for each resource slice.',
  },
)

export type Detail = Static<typeof DetailSchema>

export const SensitiveTextAnnotationSchema = Type.Object(
  {
    details: Type.Optional(
      Type.Record(Type.String(), DetailSchema, {
        description:
          'Maps from a resource slice. For example, FHIR resource field path to a set of sensitive text findings. For example, Appointment.Narrative text1 --> {findings_1, findings_2, findings_3}',
      }),
    ),
  },
  {
    ref: 'SensitiveTextAnnotation',
    description: 'A TextAnnotation specifies a text range that includes sensitive information.',
  },
)

export type SensitiveTextAnnotation = Static<typeof SensitiveTextAnnotationSchema>

export const AnnotationSchema = Type.Object(
  {
    annotationSource: Type.Optional(AnnotationSourceSchema),
    customData: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Additional information for this annotation record, such as annotator and verifier information or study campaign.',
      }),
    ),
    imageAnnotation: Type.Optional(ImageAnnotationSchema),
    name: Type.Optional(
      Type.String({
        description:
          'Resource name of the Annotation, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/annotationStores/{annotation_store_id}/annotations/{annotation_id}`.',
      }),
    ),
    resourceAnnotation: Type.Optional(ResourceAnnotationSchema),
    textAnnotation: Type.Optional(SensitiveTextAnnotationSchema),
  },
  { ref: 'Annotation', description: 'An annotation record.' },
)

export type Annotation = Static<typeof AnnotationSchema>

export const AnnotationConfigSchema = Type.Object(
  {
    annotationStoreName: Type.Optional(
      Type.String({
        description:
          'The name of the annotation store, in the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/annotationStores/{annotation_store_id}`). * The destination annotation store must be in the same project as the source data. De-identifying data across multiple projects is not supported. * The destination annotation store must exist when using DeidentifyDicomStore or DeidentifyFhirStore. DeidentifyDataset automatically creates the destination annotation store.',
      }),
    ),
    storeQuote: Type.Optional(
      Type.Boolean({
        description:
          'If set to true, the sensitive texts are included in SensitiveTextAnnotation of Annotation.',
      }),
    ),
  },
  {
    ref: 'AnnotationConfig',
    description: 'Specifies how to store annotations during de-identification operation.',
  },
)

export type AnnotationConfig = Static<typeof AnnotationConfigSchema>

export const AnnotationStoreSchema = Type.Object(
  {
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. User-supplied key-value pairs used to organize Annotation stores. Label keys must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: \\p{Ll}\\p{Lo}{0,62} Label values must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} No more than 64 labels can be associated with a given store.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Resource name of the Annotation store, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/annotationStores/{annotation_store_id}`.',
      }),
    ),
  },
  {
    ref: 'AnnotationStore',
    description:
      'An Annotation store that can store annotation resources such as labels and tags for text, image and audio.',
  },
)

export type AnnotationStore = Static<typeof AnnotationStoreSchema>

export const ArchiveUserDataMappingRequestSchema = Type.Object(
  {},
  {
    ref: 'ArchiveUserDataMappingRequest',
    description: 'Archives the specified User data mapping.',
  },
)

export type ArchiveUserDataMappingRequest = Static<typeof ArchiveUserDataMappingRequestSchema>

export const ArchiveUserDataMappingResponseSchema = Type.Object(
  {},
  {
    ref: 'ArchiveUserDataMappingResponse',
    description: 'Archives the specified User data mapping.',
  },
)

export type ArchiveUserDataMappingResponse = Static<typeof ArchiveUserDataMappingResponseSchema>

export const AttributeSchema = Type.Object(
  {
    attributeDefinitionId: Type.Optional(
      Type.String({
        description: 'Indicates the name of an attribute defined in the consent store.',
      }),
    ),
    values: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The value of the attribute. Must be an acceptable value as defined in the consent store. For example, if the consent store defines "data type" with acceptable values "questionnaire" and "step-count", when the attribute name is data type, this field must contain one of those values.',
      }),
    ),
  },
  {
    ref: 'Attribute',
    description:
      'An attribute value for a Consent or User data mapping. Each Attribute must have a corresponding AttributeDefinition in the consent store that defines the default and allowed values.',
  },
)

export type Attribute = Static<typeof AttributeSchema>

export const AttributeDefinitionSchema = Type.Object(
  {
    allowedValues: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Required. Possible values for the attribute. The number of allowed values must not exceed 500. An empty list is invalid. The list can only be expanded after creation.',
      }),
    ),
    category: Type.Optional(
      Type.Union(
        [Type.Literal('CATEGORY_UNSPECIFIED'), Type.Literal('RESOURCE'), Type.Literal('REQUEST')],
        {
          description:
            'Required. The category of the attribute. The value of this field cannot be changed after creation.',
        },
      ),
    ),
    consentDefaultValues: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. Default values of the attribute in Consents. If no default values are specified, it defaults to an empty value.',
      }),
    ),
    dataMappingDefaultValue: Type.Optional(
      Type.String({
        description:
          'Optional. Default value of the attribute in User data mappings. If no default value is specified, it defaults to an empty value. This field is only applicable to attributes of the category `RESOURCE`.',
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'Optional. A description of the attribute.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Resource name of the Attribute definition, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}/attributeDefinitions/{attribute_definition_id}`. Cannot be changed after creation.',
      }),
    ),
  },
  { ref: 'AttributeDefinition', description: 'A client-defined consent attribute.' },
)

export type AttributeDefinition = Static<typeof AttributeDefinitionSchema>

export const AuditLogConfigSchema = Type.Object(
  {
    exemptedMembers: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
      }),
    ),
    logType: Type.Optional(
      Type.Union(
        [
          Type.Literal('LOG_TYPE_UNSPECIFIED'),
          Type.Literal('ADMIN_READ'),
          Type.Literal('DATA_WRITE'),
          Type.Literal('DATA_READ'),
        ],
        { description: 'The log type that this config enables.' },
      ),
    ),
  },
  {
    ref: 'AuditLogConfig',
    description:
      'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
  },
)

export type AuditLogConfig = Static<typeof AuditLogConfigSchema>

export const AuditConfigSchema = Type.Object(
  {
    auditLogConfigs: Type.Optional(
      Type.Array(AuditLogConfigSchema, {
        description: 'The configuration for logging of each type of permission.',
      }),
    ),
    service: Type.Optional(
      Type.String({
        description:
          'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
      }),
    ),
  },
  {
    ref: 'AuditConfig',
    description:
      'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
  },
)

export type AuditConfig = Static<typeof AuditConfigSchema>

export const SegmentSchema = Type.Object(
  {
    fields: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'A mapping from the positional location to the value. The key string uses zero-based indexes separated by dots to identify Fields, components and sub-components. A bracket notation is also used to identify different instances of a repeated field. Regex for key: (\\d+)(\\[\\d+\\])?(.\\d+)?(.\\d+)? Examples of (key, value) pairs: * (0.1, "hemoglobin") denotes that the first component of Field 0 has the value "hemoglobin". * (1.1.2, "CBC") denotes that the second sub-component of the first component of Field 1 has the value "CBC". * (1[0].1, "HbA1c") denotes that the first component of the first Instance of Field 1, which is repeated, has the value "HbA1c".',
      }),
    ),
    segmentId: Type.Optional(
      Type.String({
        description: 'A string that indicates the type of segment. For example, EVN or PID.',
      }),
    ),
    setId: Type.Optional(
      Type.String({
        description:
          "Set ID for segments that can be in a set. This can be empty if it's missing or isn't applicable.",
      }),
    ),
  },
  { ref: 'Segment', description: 'A segment in a structured format.' },
)

export type Segment = Static<typeof SegmentSchema>

export const ParsedDataSchema = Type.Object(
  { segments: Type.Optional(Type.Array(SegmentSchema)) },
  { ref: 'ParsedData', description: 'The content of an HL7v2 message in a structured format.' },
)

export type ParsedData = Static<typeof ParsedDataSchema>

export const PatientIdSchema = Type.Object(
  {
    type: Type.Optional(Type.String({ description: 'ID type. For example, MRN or NHS.' })),
    value: Type.Optional(Type.String({ description: "The patient's unique identifier." })),
  },
  { ref: 'PatientId', description: 'A patient identifier and associated type.' },
)

export type PatientId = Static<typeof PatientIdSchema>

export const SchematizedDataSchema = Type.Object(
  {
    data: Type.Optional(Type.String({ description: 'JSON output of the parser.' })),
    error: Type.Optional(Type.String({ description: 'The error output of the parser.' })),
  },
  {
    ref: 'SchematizedData',
    description: 'The content of an HL7v2 message in a structured format as specified by a schema.',
  },
)

export type SchematizedData = Static<typeof SchematizedDataSchema>

export const MessageSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The datetime when the message was created. Set by the server.',
        readOnly: true,
      }),
    ),
    data: Type.Optional(Type.String({ description: 'Raw message bytes.' })),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'User-supplied key-value pairs used to organize HL7v2 stores. Label keys must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: \\p{Ll}\\p{Lo}{0,62} Label values are optional, must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} No more than 64 labels can be associated with a given store.',
      }),
    ),
    messageType: Type.Optional(
      Type.String({ description: 'The message type for this message. MSH-9.1.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Resource name of the Message, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/hl7V2Stores/{hl7_v2_store_id}/messages/{message_id}`. Assigned by the server.',
      }),
    ),
    parsedData: Type.Optional(ParsedDataSchema),
    patientIds: Type.Optional(
      Type.Array(PatientIdSchema, {
        description:
          'All patient IDs listed in the PID-2, PID-3, and PID-4 segments of this message.',
      }),
    ),
    schematizedData: Type.Optional(SchematizedDataSchema),
    sendFacility: Type.Optional(
      Type.String({ description: 'The hospital that this message came from. MSH-4.' }),
    ),
    sendTime: Type.Optional(
      Type.String({
        description: 'The datetime the sending application sent this message. MSH-7.',
      }),
    ),
  },
  {
    ref: 'Message',
    description:
      'A complete HL7v2 message. See [Introduction to HL7 Standards] (https://www.hl7.org/implement/standards/index.cfm?ref=common) for details on the standard.',
  },
)

export type Message = Static<typeof MessageSchema>

export const BatchGetMessagesResponseSchema = Type.Object(
  {
    messages: Type.Optional(
      Type.Array(MessageSchema, {
        description: 'The returned Messages. See `MessageView` for populated fields.',
      }),
    ),
  },
  {
    ref: 'BatchGetMessagesResponse',
    description: 'Gets multiple messages in a specified HL7v2 store.',
  },
)

export type BatchGetMessagesResponse = Static<typeof BatchGetMessagesResponseSchema>

export const ExprSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
      }),
    ),
    expression: Type.Optional(
      Type.String({
        description:
          'Textual representation of an expression in Common Expression Language syntax.',
      }),
    ),
    location: Type.Optional(
      Type.String({
        description:
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
      }),
    ),
    title: Type.Optional(
      Type.String({
        description:
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
      }),
    ),
  },
  {
    ref: 'Expr',
    description:
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  },
)

export type Expr = Static<typeof ExprSchema>

export const BindingSchema = Type.Object(
  {
    condition: Type.Optional(ExprSchema),
    members: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
      }),
    ),
    role: Type.Optional(
      Type.String({
        description:
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
      }),
    ),
  },
  { ref: 'Binding', description: 'Associates `members`, or principals, with a `role`.' },
)

export type Binding = Static<typeof BindingSchema>

export const CancelOperationRequestSchema = Type.Object(
  {},
  {
    ref: 'CancelOperationRequest',
    description: 'The request message for Operations.CancelOperation.',
  },
)

export type CancelOperationRequest = Static<typeof CancelOperationRequestSchema>

export const CharacterMaskConfigSchema = Type.Object(
  {
    maskingCharacter: Type.Optional(
      Type.String({
        description: 'Character to mask the sensitive values. If not supplied, defaults to "*".',
      }),
    ),
  },
  {
    ref: 'CharacterMaskConfig',
    description: 'Mask a string by replacing its characters with a fixed character.',
  },
)

export type CharacterMaskConfig = Static<typeof CharacterMaskConfigSchema>

export const CharacterMaskFieldSchema = Type.Object(
  {},
  {
    ref: 'CharacterMaskField',
    description:
      'Replace field value with masking character. Supported [types](https://www.hl7.org/fhir/datatypes.html): Code, Decimal, HumanName, Id, LanguageCode, Markdown, Oid, String, Uri, Uuid, Xhtml',
  },
)

export type CharacterMaskField = Static<typeof CharacterMaskFieldSchema>

export const ConsentListSchema = Type.Object(
  {
    consents: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The resource names of the Consents to evaluate against, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}/consents/{consent_id}`.',
      }),
    ),
  },
  { ref: 'ConsentList', description: 'List of resource names of Consent resources.' },
)

export type ConsentList = Static<typeof ConsentListSchema>

export const CheckDataAccessRequestSchema = Type.Object(
  {
    consentList: Type.Optional(ConsentListSchema),
    dataId: Type.Optional(
      Type.String({
        description:
          'Required. The unique identifier of the resource to check access for. This identifier must correspond to a User data mapping in the given consent store.',
      }),
    ),
    requestAttributes: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'The values of request attributes associated with this access request.',
      }),
    ),
    responseView: Type.Optional(
      Type.Union(
        [Type.Literal('RESPONSE_VIEW_UNSPECIFIED'), Type.Literal('BASIC'), Type.Literal('FULL')],
        {
          description:
            'Optional. The view for CheckDataAccessResponse. If unspecified, defaults to `BASIC` and returns `consented` as `TRUE` or `FALSE`.',
        },
      ),
    ),
  },
  {
    ref: 'CheckDataAccessRequest',
    description:
      'Checks if a particular data_id of a User data mapping in the given consent store is consented for a given use.',
  },
)

export type CheckDataAccessRequest = Static<typeof CheckDataAccessRequestSchema>

export const ConsentEvaluationSchema = Type.Object(
  {
    evaluationResult: Type.Optional(
      Type.Union(
        [
          Type.Literal('EVALUATION_RESULT_UNSPECIFIED'),
          Type.Literal('NOT_APPLICABLE'),
          Type.Literal('NO_MATCHING_POLICY'),
          Type.Literal('NO_SATISFIED_POLICY'),
          Type.Literal('HAS_SATISFIED_POLICY'),
        ],
        { description: 'The evaluation result.' },
      ),
    ),
  },
  { ref: 'ConsentEvaluation', description: 'The detailed evaluation of a particular Consent.' },
)

export type ConsentEvaluation = Static<typeof ConsentEvaluationSchema>

export const CheckDataAccessResponseSchema = Type.Object(
  {
    consentDetails: Type.Optional(
      Type.Record(Type.String(), ConsentEvaluationSchema, {
        description: 'The resource names of all evaluated Consents mapped to their evaluation.',
      }),
    ),
    consented: Type.Optional(
      Type.Boolean({
        description: 'Whether the requested resource is consented for the given use.',
      }),
    ),
  },
  {
    ref: 'CheckDataAccessResponse',
    description:
      'Checks if a particular data_id of a User data mapping in the given consent store is consented for a given use.',
  },
)

export type CheckDataAccessResponse = Static<typeof CheckDataAccessResponseSchema>

export const CleanDescriptorsOptionSchema = Type.Object(
  {},
  {
    ref: 'CleanDescriptorsOption',
    description:
      'This option is based on the DICOM Standard\'s [Clean Descriptors Option](http://dicom.nema.org/medical/dicom/2018e/output/chtml/part15/sect_E.3.5.html), and the `CleanText` `Action` is applied to all the specified fields. When cleaning text, the process attempts to transform phrases matching any of the tags marked for removal (action codes D, Z, X, and U) in the [Basic Profile](http://dicom.nema.org/medical/dicom/2018e/output/chtml/part15/chapter_E.html). These contextual phrases are replaced with the token "[CTX]". This option uses an additional `InfoType` during inspection.',
  },
)

export type CleanDescriptorsOption = Static<typeof CleanDescriptorsOptionSchema>

export const CleanTextFieldSchema = Type.Object(
  {},
  {
    ref: 'CleanTextField',
    description:
      'Inspect text and transform sensitive text. Configure using `TextConfig`. Supported [types](https://www.hl7.org/fhir/datatypes.html): Code, Date, DateTime, Decimal, HumanName, Id, LanguageCode, Markdown, Oid, String, Uri, Uuid, Xhtml',
  },
)

export type CleanTextField = Static<typeof CleanTextFieldSchema>

export const ConfigureSearchRequestSchema = Type.Object(
  {
    canonicalUrls: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The canonical URLs of the search parameters that are intended to be used for the FHIR store. See https://www.hl7.org/fhir/references.html#canonical for explanation on FHIR canonical urls',
      }),
    ),
    validateOnly: Type.Optional(
      Type.Boolean({
        description:
          'If `validate_only` is set to true, the method will compile all the search parameters without actually setting the search config for the store and triggering the reindex.',
      }),
    ),
  },
  {
    ref: 'ConfigureSearchRequest',
    description: 'Request to configure the search parameters for the specified FHIR store.',
  },
)

export type ConfigureSearchRequest = Static<typeof ConfigureSearchRequestSchema>

export const GoogleCloudHealthcareV1beta1ConsentPolicySchema = Type.Object(
  {
    authorizationRule: Type.Optional(ExprSchema),
    resourceAttributes: Type.Optional(
      Type.Array(AttributeSchema, {
        description:
          'The resources that this policy applies to. A resource is a match if it matches all the attributes listed here. If empty, this policy applies to all User data mappings for the given user.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudHealthcareV1beta1ConsentPolicy',
    description:
      "Represents a user's consent in terms of the resources that can be accessed and under what conditions.",
  },
)

export type GoogleCloudHealthcareV1beta1ConsentPolicy = Static<
  typeof GoogleCloudHealthcareV1beta1ConsentPolicySchema
>

export const ConsentSchema = Type.Object(
  {
    consentArtifact: Type.Optional(
      Type.String({
        description:
          "Required. The resource name of the Consent artifact that contains proof of the end user's consent, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}/consentArtifacts/{consent_artifact_id}`.",
      }),
    ),
    expireTime: Type.Optional(
      Type.String({ description: 'Timestamp in UTC of when this Consent is considered expired.' }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. User-supplied key-value pairs used to organize Consent resources. Metadata keys must: - be between 1 and 63 characters long - have a UTF-8 encoding of maximum 128 bytes - begin with a letter - consist of up to 63 characters including lowercase letters, numeric characters, underscores, and dashes Metadata values must be: - be between 1 and 63 characters long - have a UTF-8 encoding of maximum 128 bytes - consist of up to 63 characters including lowercase letters, numeric characters, underscores, and dashes No more than 64 metadata entries can be associated with a given consent.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Resource name of the Consent, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}/consents/{consent_id}`. Cannot be changed after creation.',
      }),
    ),
    policies: Type.Optional(
      Type.Array(GoogleCloudHealthcareV1beta1ConsentPolicySchema, {
        description:
          "Optional. Represents a user's consent in terms of the resources that can be accessed and under what conditions.",
      }),
    ),
    revisionCreateTime: Type.Optional(
      Type.String({
        description: 'Output only. The timestamp that the revision was created.',
        readOnly: true,
      }),
    ),
    revisionId: Type.Optional(
      Type.String({
        description:
          "Output only. The revision ID of the Consent. The format is an 8-character hexadecimal string. Refer to a specific revision of a Consent by appending `@{revision_id}` to the Consent's resource name.",
        readOnly: true,
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('ACTIVE'),
          Type.Literal('ARCHIVED'),
          Type.Literal('REVOKED'),
          Type.Literal('DRAFT'),
          Type.Literal('REJECTED'),
        ],
        { description: 'Required. Indicates the current state of this Consent.' },
      ),
    ),
    ttl: Type.Optional(
      Type.String({
        description: 'Input only. The time to live for this Consent from when it is created.',
      }),
    ),
    userId: Type.Optional(
      Type.String({ description: "Required. User's UUID provided by the client." }),
    ),
  },
  { ref: 'Consent', description: "Represents a user's consent." },
)

export type Consent = Static<typeof ConsentSchema>

export const ImageSchema = Type.Object(
  {
    gcsUri: Type.Optional(
      Type.String({
        description:
          'Input only. Points to a Cloud Storage URI containing the consent artifact content. The URI must be in the following format: `gs://{bucket_id}/{object_id}`. The Cloud Healthcare API service account must have the `roles/storage.objectViewer` Cloud IAM role for this Cloud Storage location. The consent artifact content at this URI is copied to a Cloud Storage location managed by the Cloud Healthcare API. Responses to fetching requests return the consent artifact content in raw_bytes.',
      }),
    ),
    rawBytes: Type.Optional(
      Type.String({
        description:
          'Consent artifact content represented as a stream of bytes. This field is populated when returned in GetConsentArtifact response, but not included in CreateConsentArtifact and ListConsentArtifact response.',
      }),
    ),
  },
  { ref: 'Image', description: 'Raw bytes representing consent artifact content.' },
)

export type Image = Static<typeof ImageSchema>

export const SignatureSchema = Type.Object(
  {
    image: Type.Optional(ImageSchema),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          "Optional. Metadata associated with the user's signature. For example, the user's name or the user's title.",
      }),
    ),
    signatureTime: Type.Optional(
      Type.String({ description: 'Optional. Timestamp of the signature.' }),
    ),
    userId: Type.Optional(
      Type.String({ description: "Required. User's UUID provided by the client." }),
    ),
  },
  { ref: 'Signature', description: 'User signature.' },
)

export type Signature = Static<typeof SignatureSchema>

export const ConsentArtifactSchema = Type.Object(
  {
    consentContentScreenshots: Type.Optional(
      Type.Array(ImageSchema, {
        description:
          "Optional. Screenshots, PDFs, or other binary information documenting the user's consent.",
      }),
    ),
    consentContentVersion: Type.Optional(
      Type.String({
        description:
          'Optional. An string indicating the version of the consent information shown to the user.',
      }),
    ),
    guardianSignature: Type.Optional(SignatureSchema),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. Metadata associated with the Consent artifact. For example, the consent locale or user agent version.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Resource name of the Consent artifact, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}/consentArtifacts/{consent_artifact_id}`. Cannot be changed after creation.',
      }),
    ),
    userId: Type.Optional(
      Type.String({ description: "Required. User's UUID provided by the client." }),
    ),
    userSignature: Type.Optional(SignatureSchema),
    witnessSignature: Type.Optional(SignatureSchema),
  },
  { ref: 'ConsentArtifact', description: "Documentation of a user's consent." },
)

export type ConsentArtifact = Static<typeof ConsentArtifactSchema>

export const ConsentStoreSchema = Type.Object(
  {
    defaultConsentTtl: Type.Optional(
      Type.String({
        description:
          'Optional. Default time to live for Consents created in this store. Must be at least 24 hours. Updating this field will not affect the expiration time of existing consents.',
      }),
    ),
    enableConsentCreateOnUpdate: Type.Optional(
      Type.Boolean({
        description:
          'Optional. If `true`, UpdateConsent creates the Consent if it does not already exist. If unspecified, defaults to `false`.',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. User-supplied key-value pairs used to organize consent stores. Label keys must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: \\p{Ll}\\p{Lo}{0,62}. Label values must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63}. No more than 64 labels can be associated with a given store. For more information: https://cloud.google.com/healthcare/docs/how-tos/labeling-resources',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Resource name of the consent store, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}`. Cannot be changed after creation.',
      }),
    ),
  },
  { ref: 'ConsentStore', description: 'Represents a consent store.' },
)

export type ConsentStore = Static<typeof ConsentStoreSchema>

export const ContextualDeidConfigSchema = Type.Object(
  {},
  {
    ref: 'ContextualDeidConfig',
    description:
      'The fields that aren\'t marked `Keep` or `CleanText` in the `BASIC` profile are collected into a contextual phrase list. For fields marked `CleanText`, the process attempts to transform phrases matching these contextual entries. These contextual phrases are replaced with the token "[CTX]". This feature uses an additional InfoType during inspection.',
  },
)

export type ContextualDeidConfig = Static<typeof ContextualDeidConfigSchema>

export const CreateMessageRequestSchema = Type.Object(
  { message: Type.Optional(MessageSchema) },
  { ref: 'CreateMessageRequest', description: 'Creates a new message.' },
)

export type CreateMessageRequest = Static<typeof CreateMessageRequestSchema>

export const KmsWrappedCryptoKeySchema = Type.Object(
  {
    cryptoKey: Type.Optional(
      Type.String({
        description:
          'Required. The resource name of the KMS CryptoKey to use for unwrapping. For example, `projects/{project_id}/locations/{location_id}/keyRings/{keyring}/cryptoKeys/{key}`.',
      }),
    ),
    wrappedKey: Type.Optional(
      Type.String({ description: 'Required. The wrapped data crypto key.' }),
    ),
  },
  {
    ref: 'KmsWrappedCryptoKey',
    description:
      "Include to use an existing data crypto key wrapped by KMS. The wrapped key must be a 128-, 192-, or 256-bit key. The key must grant the Cloud IAM permission `cloudkms.cryptoKeyVersions.useToDecrypt` to the project's Cloud Healthcare Service Agent service account. For more information, see [Creating a wrapped key] (https://cloud.google.com/dlp/docs/create-wrapped-key).",
  },
)

export type KmsWrappedCryptoKey = Static<typeof KmsWrappedCryptoKeySchema>

export const CryptoHashConfigSchema = Type.Object(
  {
    cryptoKey: Type.Optional(
      Type.String({
        description:
          'An AES 128/192/256 bit key. Causes the hash to be computed based on this key. A default key is generated for each Deidentify operation and is used when neither `crypto_key` nor `kms_wrapped` is specified. Must not be set if `kms_wrapped` is set.',
      }),
    ),
    kmsWrapped: Type.Optional(KmsWrappedCryptoKeySchema),
  },
  {
    ref: 'CryptoHashConfig',
    description:
      'Pseudonymization method that generates surrogates via cryptographic hashing. Uses SHA-256. Outputs a base64-encoded representation of the hashed output. For example, `L7k0BHmF1ha5U3NfGykjro4xWi1MPVQPjhMAZbSV9mM=`.',
  },
)

export type CryptoHashConfig = Static<typeof CryptoHashConfigSchema>

export const CryptoHashFieldSchema = Type.Object(
  {},
  {
    ref: 'CryptoHashField',
    description:
      'Replace field value with a hash of that value. Supported [types](https://www.hl7.org/fhir/datatypes.html): Code, Decimal, HumanName, Id, LanguageCode, Markdown, Oid, String, Uri, Uuid, Xhtml',
  },
)

export type CryptoHashField = Static<typeof CryptoHashFieldSchema>

export const DatasetSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Resource name of the dataset, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}`.',
      }),
    ),
    timeZone: Type.Optional(
      Type.String({
        description:
          'The default timezone used by this dataset. Must be a either a valid IANA time zone name such as "America/New_York" or empty, which defaults to UTC. This is used for parsing times in resources, such as HL7 messages, where no explicit timezone is specified.',
      }),
    ),
  },
  {
    ref: 'Dataset',
    description:
      'A message representing a health dataset. A health dataset represents a collection of healthcare data pertaining to one or more patients. This may include multiple modalities of healthcare data, such as electronic medical records or medical imaging data.',
  },
)

export type Dataset = Static<typeof DatasetSchema>

export const DateShiftConfigSchema = Type.Object(
  {
    cryptoKey: Type.Optional(
      Type.String({
        description:
          'An AES 128/192/256 bit key. The date shift is computed based on this key and the patient ID. If the patient ID is empty for a DICOM resource, the date shift is computed based on this key and the study instance UID. If `crypto_key` is not set, then `kms_wrapped` is used to calculate the date shift. If neither is set, a default key is generated for each de-identify operation. Must not be set if `kms_wrapped` is set.',
      }),
    ),
    kmsWrapped: Type.Optional(KmsWrappedCryptoKeySchema),
  },
  {
    ref: 'DateShiftConfig',
    description:
      'Shift a date forward or backward in time by a random amount which is consistent for a given patient and crypto key combination.',
  },
)

export type DateShiftConfig = Static<typeof DateShiftConfigSchema>

export const DateShiftFieldSchema = Type.Object(
  {},
  {
    ref: 'DateShiftField',
    description:
      'Shift the date by a randomized number of days. See [date shifting](https://cloud.google.com/dlp/docs/concepts-date-shifting) for more information. Supported [types](https://www.hl7.org/fhir/datatypes.html): Date, DateTime',
  },
)

export type DateShiftField = Static<typeof DateShiftFieldSchema>

export const TagFilterListSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Tags to be filtered. Tags must be DICOM Data Elements, File Meta Elements, or Directory Structuring Elements, as defined at: http://dicom.nema.org/medical/dicom/current/output/html/part06.html#table_6-1,. They may be provided by "Keyword" or "Tag". For example, "PatientID", "00100010".',
      }),
    ),
  },
  { ref: 'TagFilterList', description: 'List of tags to be filtered.' },
)

export type TagFilterList = Static<typeof TagFilterListSchema>

export const DicomConfigSchema = Type.Object(
  {
    filterProfile: Type.Optional(
      Type.Union(
        [
          Type.Literal('TAG_FILTER_PROFILE_UNSPECIFIED'),
          Type.Literal('MINIMAL_KEEP_LIST_PROFILE'),
          Type.Literal('ATTRIBUTE_CONFIDENTIALITY_BASIC_PROFILE'),
          Type.Literal('KEEP_ALL_PROFILE'),
          Type.Literal('DEIDENTIFY_TAG_CONTENTS'),
        ],
        { description: 'Tag filtering profile that determines which tags to keep/remove.' },
      ),
    ),
    keepList: Type.Optional(TagFilterListSchema),
    removeList: Type.Optional(TagFilterListSchema),
    skipIdRedaction: Type.Optional(
      Type.Boolean({
        description:
          'If true, skip replacing StudyInstanceUID, SeriesInstanceUID, SOPInstanceUID, and MediaStorageSOPInstanceUID and leave them untouched. The Cloud Healthcare API regenerates these UIDs by default based on the DICOM Standard\'s reasoning: "Whilst these UIDs cannot be mapped directly to an individual out of context, given access to the original images, or to a database of the original images containing the UIDs, it would be possible to recover the individual\'s identity." http://dicom.nema.org/medical/dicom/current/output/chtml/part15/sect_E.3.9.html',
      }),
    ),
  },
  {
    ref: 'DicomConfig',
    description: 'Specifies the parameters needed for de-identification of DICOM stores.',
  },
)

export type DicomConfig = Static<typeof DicomConfigSchema>

export const OptionsSchema = Type.Object(
  {
    cleanDescriptors: Type.Optional(CleanDescriptorsOptionSchema),
    cleanImage: Type.Optional(ImageConfigSchema),
    primaryIds: Type.Optional(
      Type.Union(
        [
          Type.Literal('PRIMARY_IDS_OPTION_UNSPECIFIED'),
          Type.Literal('KEEP'),
          Type.Literal('REGEN'),
        ],
        {
          description:
            'Set `Action` for [`StudyInstanceUID`, `SeriesInstanceUID`, `SOPInstanceUID`, and `MediaStorageSOPInstanceUID`](http://dicom.nema.org/medical/dicom/2018e/output/chtml/part06/chapter_6.html).',
        },
      ),
    ),
  },
  { ref: 'Options', description: 'Specifies additional options to apply to the base profile.' },
)

export type Options = Static<typeof OptionsSchema>

export const DicomTagConfigSchema = Type.Object(
  {
    actions: Type.Optional(
      Type.Array(ActionSchema, {
        description:
          'Specifies custom tag selections and `Actions` to apply to them. Overrides `options` and `profile`. Conflicting `Actions` are applied in the order given.',
      }),
    ),
    options: Type.Optional(OptionsSchema),
    profileType: Type.Optional(
      Type.Union(
        [
          Type.Literal('PROFILE_TYPE_UNSPECIFIED'),
          Type.Literal('MINIMAL_KEEP_LIST_PROFILE'),
          Type.Literal('ATTRIBUTE_CONFIDENTIALITY_BASIC_PROFILE'),
          Type.Literal('KEEP_ALL_PROFILE'),
          Type.Literal('DEIDENTIFY_TAG_CONTENTS'),
        ],
        { description: 'Base profile type for handling DICOM tags.' },
      ),
    ),
  },
  {
    ref: 'DicomTagConfig',
    description: 'Specifies the parameters needed for the de-identification of DICOM stores.',
  },
)

export type DicomTagConfig = Static<typeof DicomTagConfigSchema>

export const FieldMetadataSchema = Type.Object(
  {
    action: Type.Optional(
      Type.Union(
        [
          Type.Literal('ACTION_UNSPECIFIED'),
          Type.Literal('TRANSFORM'),
          Type.Literal('INSPECT_AND_TRANSFORM'),
          Type.Literal('DO_NOT_TRANSFORM'),
        ],
        { description: 'Deidentify action for one field.' },
      ),
    ),
    paths: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of paths to FHIR fields to redact. Each path is a period-separated list where each component is either a field name or FHIR type name. All types begin with an upper case letter. For example, the resource field "Patient.Address.city", which uses a string type, can be matched by "Patient.Address.String". Path also supports partial matching. For example, "Patient.Address.city" can be matched by "Address.city" (Patient omitted). Partial matching and type matching can be combined. For example, "Patient.Address.city" can be matched by "Address.String". For "choice" types (those defined in the FHIR spec with the form: field[x]), use two separate components. For example, "deceasedAge.unit" is matched by "Deceased.Age.unit". Supported types are: AdministrativeGenderCode, Base64Binary, Boolean, Code, Date, DateTime, Decimal, HumanName, Id, Instant, Integer, LanguageCode, Markdown, Oid, PositiveInt, String, UnsignedInt, Uri, Uuid, Xhtml. The sub-type for HumanName(for example HumanName.given, HumanName.family) can be omitted.',
      }),
    ),
  },
  {
    ref: 'FieldMetadata',
    description:
      'Specifies FHIR paths to match, and how to handle de-identification of matching fields.',
  },
)

export type FieldMetadata = Static<typeof FieldMetadataSchema>

export const FhirConfigSchema = Type.Object(
  {
    defaultKeepExtensions: Type.Optional(
      Type.Boolean({
        description:
          "The behaviour for handling FHIR extensions that aren't otherwise specified for de-identification. If true, all extensions are preserved during de-identification by default. If false or unspecified, all extensions are removed during de-identification by default.",
      }),
    ),
    fieldMetadataList: Type.Optional(
      Type.Array(FieldMetadataSchema, {
        description:
          'Specifies FHIR paths to match and how to transform them. Any field that is not matched by a FieldMetadata is passed through to the output dataset unmodified. All extensions will be processed according to `default_keep_extensions`. If a field can be matched by more than one FieldMetadata, the first FieldMetadata.Action is applied.',
      }),
    ),
  },
  { ref: 'FhirConfig', description: 'Specifies how to handle de-identification of a FHIR store.' },
)

export type FhirConfig = Static<typeof FhirConfigSchema>

export const KeepFieldSchema = Type.Object(
  {},
  { ref: 'KeepField', description: 'Keep field unchanged.' },
)

export type KeepField = Static<typeof KeepFieldSchema>

export const RemoveFieldSchema = Type.Object(
  {},
  { ref: 'RemoveField', description: 'Remove field.' },
)

export type RemoveField = Static<typeof RemoveFieldSchema>

export const GoogleCloudHealthcareV1beta1DeidentifyFieldMetadataSchema = Type.Object(
  {
    characterMaskField: Type.Optional(CharacterMaskFieldSchema),
    cleanTextField: Type.Optional(CleanTextFieldSchema),
    cryptoHashField: Type.Optional(CryptoHashFieldSchema),
    dateShiftField: Type.Optional(DateShiftFieldSchema),
    keepField: Type.Optional(KeepFieldSchema),
    paths: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of paths to FHIR fields to redact. Each path is a period-separated list where each component is either a field name or FHIR type name. All types begin with an upper case letter. For example, the resource field "Patient.Address.city", which uses a string type, can be matched by "Patient.Address.String". Path also supports partialkk matching. For example, "Patient.Address.city" can be matched by "Address.city" (Patient omitted). Partial matching and type matching can be combined, for example "Patient.Address.city" can be matched by "Address.String". For "choice" types (those defined in the FHIR spec with the form: field[x]), use two separate components. For example, "deceasedAge.unit" is matched by "Deceased.Age.unit". Supported [types](https://www.hl7.org/fhir/datatypes.html) are: AdministrativeGenderCode, Base64Binary, Boolean, Code, Date, DateTime, Decimal, HumanName, Id, Instant, Integer, LanguageCode, Markdown, Oid, PositiveInt, String, UnsignedInt, Uri, Uuid, Xhtml. The sub-type for HumanName (for example HumanName.given, HumanName.family) can be omitted.',
      }),
    ),
    removeField: Type.Optional(RemoveFieldSchema),
  },
  {
    ref: 'GoogleCloudHealthcareV1beta1DeidentifyFieldMetadata',
    description:
      'Specifies the FHIR paths to match and how to handle the de-identification of matching fields.',
  },
)

export type GoogleCloudHealthcareV1beta1DeidentifyFieldMetadata = Static<
  typeof GoogleCloudHealthcareV1beta1DeidentifyFieldMetadataSchema
>

export const KeepExtensionsConfigSchema = Type.Object(
  {},
  {
    ref: 'KeepExtensionsConfig',
    description:
      "The behaviour for handling FHIR extensions that aren't otherwise specified for de-identification. If provided, all extensions are preserved during de-identification by default. If unspecified, all extensions are removed during de-identification by default.",
  },
)

export type KeepExtensionsConfig = Static<typeof KeepExtensionsConfigSchema>

export const GoogleCloudHealthcareV1beta1DeidentifyOptionsSchema = Type.Object(
  {
    characterMaskConfig: Type.Optional(CharacterMaskConfigSchema),
    contextualDeid: Type.Optional(ContextualDeidConfigSchema),
    cryptoHashConfig: Type.Optional(CryptoHashConfigSchema),
    dateShiftConfig: Type.Optional(DateShiftConfigSchema),
    keepExtensions: Type.Optional(KeepExtensionsConfigSchema),
  },
  {
    ref: 'GoogleCloudHealthcareV1beta1DeidentifyOptions',
    description: 'Specifies additional options to apply to the base `profile`.',
  },
)

export type GoogleCloudHealthcareV1beta1DeidentifyOptions = Static<
  typeof GoogleCloudHealthcareV1beta1DeidentifyOptionsSchema
>

export const FhirFieldConfigSchema = Type.Object(
  {
    fieldMetadataList: Type.Optional(
      Type.Array(GoogleCloudHealthcareV1beta1DeidentifyFieldMetadataSchema, {
        description:
          'Specifies FHIR paths to match and how to transform them. Any field that is not matched by a `FieldMetadata` is passed through to the output dataset unmodified. All extensions will be processed according to `keep_extensions`. If a field can be matched by more than one `FieldMetadata`, the first `FieldMetadata.Action` is applied. Overrides `options` and `profile`.',
      }),
    ),
    options: Type.Optional(GoogleCloudHealthcareV1beta1DeidentifyOptionsSchema),
    profileType: Type.Optional(
      Type.Union(
        [
          Type.Literal('PROFILE_TYPE_UNSPECIFIED'),
          Type.Literal('KEEP_ALL'),
          Type.Literal('BASIC'),
          Type.Literal('CLEAN_ALL'),
        ],
        { description: 'Base profile type for handling FHIR fields.' },
      ),
    ),
  },
  {
    ref: 'FhirFieldConfig',
    description: 'Specifies how to handle the de-identification of a FHIR store.',
  },
)

export type FhirFieldConfig = Static<typeof FhirFieldConfigSchema>

export const FhirOutputSchema = Type.Object(
  {
    fhirStore: Type.Optional(
      Type.String({
        description:
          "Name of the output FHIR store, which must already exist. You must grant the healthcare.fhirResources.update permission on the destination store to your project's **Cloud Healthcare Service Agent** [service account](https://cloud.google.com/healthcare/docs/how-tos/permissions-healthcare-api-gcp-products#the_cloud_healthcare_service_agent). The destination store must set `enable_update_create` to true. The destination store must use FHIR version R4. Writing these resources will consume FHIR operations quota from the project containing the source data. De-identify operation metadata is only generated for DICOM de-identification operations.",
      }),
    ),
  },
  { ref: 'FhirOutput', description: 'Details about the FHIR store to write the output to.' },
)

export type FhirOutput = Static<typeof FhirOutputSchema>

export const DeidentifyOperationMetadataSchema = Type.Object(
  { fhirOutput: Type.Optional(FhirOutputSchema) },
  {
    ref: 'DeidentifyOperationMetadata',
    description: 'Details about the work the de-identify operation performed.',
  },
)

export type DeidentifyOperationMetadata = Static<typeof DeidentifyOperationMetadataSchema>

export const RedactConfigSchema = Type.Object(
  {},
  {
    ref: 'RedactConfig',
    description:
      'Define how to redact sensitive values. Default behaviour is erase. For example, "My name is Jane." becomes "My name is ."',
  },
)

export type RedactConfig = Static<typeof RedactConfigSchema>

export const ReplaceWithInfoTypeConfigSchema = Type.Object(
  {},
  {
    ref: 'ReplaceWithInfoTypeConfig',
    description:
      'When using the INSPECT_AND_TRANSFORM action, each match is replaced with the name of the info_type. For example, "My name is Jane" becomes "My name is [PERSON_NAME]." The TRANSFORM action is equivalent to redacting.',
  },
)

export type ReplaceWithInfoTypeConfig = Static<typeof ReplaceWithInfoTypeConfigSchema>

export const InfoTypeTransformationSchema = Type.Object(
  {
    characterMaskConfig: Type.Optional(CharacterMaskConfigSchema),
    cryptoHashConfig: Type.Optional(CryptoHashConfigSchema),
    dateShiftConfig: Type.Optional(DateShiftConfigSchema),
    infoTypes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          '`InfoTypes` to apply this transformation to. If this is not specified, this transformation becomes the default transformation, and is used for any `info_type` that is not specified in another transformation.',
      }),
    ),
    redactConfig: Type.Optional(RedactConfigSchema),
    replaceWithInfoTypeConfig: Type.Optional(ReplaceWithInfoTypeConfigSchema),
  },
  {
    ref: 'InfoTypeTransformation',
    description: 'A transformation to apply to text that is identified as a specific info_type.',
  },
)

export type InfoTypeTransformation = Static<typeof InfoTypeTransformationSchema>

export const TextConfigSchema = Type.Object(
  {
    additionalTransformations: Type.Optional(
      Type.Array(InfoTypeTransformationSchema, {
        description:
          'Additional transformations to apply to the detected data, overriding `profile`.',
      }),
    ),
    excludeInfoTypes: Type.Optional(
      Type.Array(Type.String(), {
        description: 'InfoTypes to skip transforming, overriding `profile`.',
      }),
    ),
    profileType: Type.Optional(
      Type.Union(
        [Type.Literal('PROFILE_TYPE_UNSPECIFIED'), Type.Literal('EMPTY'), Type.Literal('BASIC')],
        { description: 'Base profile type for text transformation.' },
      ),
    ),
    transformations: Type.Optional(
      Type.Array(InfoTypeTransformationSchema, {
        description:
          'The transformations to apply to the detected data. Deprecated. Use `additional_transformations` instead.',
      }),
    ),
  },
  { ref: 'TextConfig', description: 'Configures how to transform sensitive text `InfoTypes`.' },
)

export type TextConfig = Static<typeof TextConfigSchema>

export const DeidentifyConfigSchema = Type.Object(
  {
    annotation: Type.Optional(AnnotationConfigSchema),
    dicom: Type.Optional(DicomConfigSchema),
    dicomTagConfig: Type.Optional(DicomTagConfigSchema),
    fhir: Type.Optional(FhirConfigSchema),
    fhirFieldConfig: Type.Optional(FhirFieldConfigSchema),
    image: Type.Optional(ImageConfigSchema),
    operationMetadata: Type.Optional(DeidentifyOperationMetadataSchema),
    text: Type.Optional(TextConfigSchema),
  },
  {
    ref: 'DeidentifyConfig',
    description:
      'Configures de-id options specific to different types of content. Each submessage customizes the handling of an https://tools.ietf.org/html/rfc6838 media type or subtype. Configs are applied in a nested manner at runtime.',
  },
)

export type DeidentifyConfig = Static<typeof DeidentifyConfigSchema>

export const DeidentifiedStoreDestinationSchema = Type.Object(
  {
    config: Type.Optional(DeidentifyConfigSchema),
    store: Type.Optional(
      Type.String({
        description:
          'The full resource name of a Cloud Healthcare FHIR store, for example, `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/fhirStores/{fhir_store_id}`.',
      }),
    ),
  },
  {
    ref: 'DeidentifiedStoreDestination',
    description: 'Contains configuration for streaming de-identified FHIR export.',
  },
)

export type DeidentifiedStoreDestination = Static<typeof DeidentifiedStoreDestinationSchema>

export const DeidentifyDatasetRequestSchema = Type.Object(
  {
    config: Type.Optional(DeidentifyConfigSchema),
    destinationDataset: Type.Optional(
      Type.String({
        description:
          'The name of the dataset resource to create and write the redacted data to. * The destination dataset must not exist. * The destination dataset must be in the same location as the source dataset. De-identifying data across multiple locations is not supported.',
      }),
    ),
    gcsConfigUri: Type.Optional(
      Type.String({
        description:
          "Cloud Storage location to read the JSON cloud.healthcare.deidentify.DeidentifyConfig from, overriding the default config. Must be of the form `gs://{bucket_id}/path/to/object`. The Cloud Storage location must grant the Cloud IAM role `roles/storage.objectViewer` to the project's Cloud Healthcare Service Agent service account. Only one of `config` and `gcs_config_uri` can be specified.",
      }),
    ),
  },
  {
    ref: 'DeidentifyDatasetRequest',
    description: 'Redacts identifying information from the specified dataset.',
  },
)

export type DeidentifyDatasetRequest = Static<typeof DeidentifyDatasetRequestSchema>

export const DicomFilterConfigSchema = Type.Object(
  {
    resourcePathsGcsUri: Type.Optional(
      Type.String({
        description:
          'The Cloud Storage location of the filter configuration file. The `gcs_uri` must be in the format `gs://bucket/path/to/object`. The filter configuration file must contain a list of resource paths separated by newline characters (\\n or \\r\\n). Each resource path must be in the format "/studies/{studyUID}[/series/{seriesUID}[/instances/{instanceUID}]]" The Cloud Healthcare API service account must have the `roles/storage.objectViewer` Cloud IAM role for this Cloud Storage location.',
      }),
    ),
  },
  {
    ref: 'DicomFilterConfig',
    description: 'Specifies the filter configuration for DICOM resources.',
  },
)

export type DicomFilterConfig = Static<typeof DicomFilterConfigSchema>

export const DeidentifyDicomStoreRequestSchema = Type.Object(
  {
    config: Type.Optional(DeidentifyConfigSchema),
    destinationStore: Type.Optional(
      Type.String({
        description:
          'The name of the DICOM store to create and write the redacted data to. For example, `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/dicomStores/{dicom_store_id}`. * The destination dataset must exist. * The source dataset and destination dataset must both reside in the same location. De-identifying data across multiple locations is not supported. * The destination DICOM store must not exist. * The caller must have the necessary permissions to create the destination DICOM store.',
      }),
    ),
    filterConfig: Type.Optional(DicomFilterConfigSchema),
    gcsConfigUri: Type.Optional(
      Type.String({
        description:
          "Cloud Storage location to read the JSON cloud.healthcare.deidentify.DeidentifyConfig from, overriding the default config. Must be of the form `gs://{bucket_id}/path/to/object`. The Cloud Storage location must grant the Cloud IAM role `roles/storage.objectViewer` to the project's Cloud Healthcare Service Agent service account. Only one of `config` and `gcs_config_uri` can be specified.",
      }),
    ),
  },
  {
    ref: 'DeidentifyDicomStoreRequest',
    description: 'Creates a new DICOM store with sensitive information de-identified.',
  },
)

export type DeidentifyDicomStoreRequest = Static<typeof DeidentifyDicomStoreRequestSchema>

export const ResourcesSchema = Type.Object(
  {
    resources: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of resources IDs. For example, "Patient/1234".',
      }),
    ),
  },
  { ref: 'Resources', description: 'A list of FHIR resources.' },
)

export type Resources = Static<typeof ResourcesSchema>

export const FhirFilterSchema = Type.Object(
  { resources: Type.Optional(ResourcesSchema) },
  { ref: 'FhirFilter', description: 'Filter configuration.' },
)

export type FhirFilter = Static<typeof FhirFilterSchema>

export const DeidentifyFhirStoreRequestSchema = Type.Object(
  {
    config: Type.Optional(DeidentifyConfigSchema),
    destinationStore: Type.Optional(
      Type.String({
        description:
          'The name of the FHIR store to create and write the redacted data to. For example, `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/fhirStores/{fhir_store_id}`. * The destination dataset must exist. * The source dataset and destination dataset must both reside in the same location. De-identifying data across multiple locations is not supported. * The destination FHIR store must exist. * The caller must have the healthcare.fhirResources.update permission to write to the destination FHIR store.',
      }),
    ),
    gcsConfigUri: Type.Optional(
      Type.String({
        description:
          "Cloud Storage location to read the JSON cloud.healthcare.deidentify.DeidentifyConfig from, overriding the default config. Must be of the form `gs://{bucket_id}/path/to/object`. The Cloud Storage location must grant the Cloud IAM role `roles/storage.objectViewer` to the project's Cloud Healthcare Service Agent service account. Only one of `config` and `gcs_config_uri` can be specified.",
      }),
    ),
    resourceFilter: Type.Optional(FhirFilterSchema),
    skipModifiedResources: Type.Optional(
      Type.Boolean({
        description:
          'If true, skips resources that are created or modified after the de-identify operation is created.',
      }),
    ),
  },
  {
    ref: 'DeidentifyFhirStoreRequest',
    description: 'Creates a new FHIR store with sensitive information de-identified.',
  },
)

export type DeidentifyFhirStoreRequest = Static<typeof DeidentifyFhirStoreRequestSchema>

export const DeidentifySummarySchema = Type.Object(
  {},
  {
    ref: 'DeidentifySummary',
    description: 'Contains a detailed summary of the Deidentify operation.',
  },
)

export type DeidentifySummary = Static<typeof DeidentifySummarySchema>

export const NotificationConfigSchema = Type.Object(
  {
    pubsubTopic: Type.Optional(
      Type.String({
        description:
          "The [Pub/Sub](https://cloud.google.com/pubsub/docs/) topic that notifications of changes are published on. Supplied by the client. PubsubMessage.Data contains the resource name. PubsubMessage.MessageId is the ID of this message. It is guaranteed to be unique within the topic. PubsubMessage.PublishTime is the time at which the message was published. Notifications are only sent if the topic is non-empty. [Topic names](https://cloud.google.com/pubsub/docs/overview#names) must be scoped to a project. Cloud Healthcare API service account must have publisher permissions on the given Pub/Sub topic. Not having adequate permissions causes the calls that send notifications to fail. If a notification can't be published to Pub/Sub, errors are logged to Cloud Logging (see [Viewing error logs in Cloud Logging](https://cloud.google.com/healthcare/docs/how-tos/logging)). If the number of errors exceeds a certain rate, some aren't submitted. Note that not all operations trigger notifications, see [Configuring Pub/Sub notifications](https://cloud.google.com/healthcare/docs/how-tos/pubsub) for specific details.",
      }),
    ),
    sendForBulkImport: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether or not to send Pub/Sub notifications on bulk import. Only supported for DICOM imports.',
      }),
    ),
  },
  {
    ref: 'NotificationConfig',
    description: 'Specifies where to send notifications upon changes to a data store.',
  },
)

export type NotificationConfig = Static<typeof NotificationConfigSchema>

export const GoogleCloudHealthcareV1beta1DicomBigQueryDestinationSchema = Type.Object(
  {
    force: Type.Optional(
      Type.Boolean({
        description:
          'Use `write_disposition` instead. If `write_disposition` is specified, this parameter is ignored. force=false is equivalent to write_disposition=WRITE_EMPTY and force=true is equivalent to write_disposition=WRITE_TRUNCATE.',
      }),
    ),
    tableUri: Type.Optional(
      Type.String({
        description:
          'BigQuery URI to a table, up to 2000 characters long, in the format `bq://projectId.bqDatasetId.tableId`',
      }),
    ),
    writeDisposition: Type.Optional(
      Type.Union(
        [
          Type.Literal('WRITE_DISPOSITION_UNSPECIFIED'),
          Type.Literal('WRITE_EMPTY'),
          Type.Literal('WRITE_TRUNCATE'),
          Type.Literal('WRITE_APPEND'),
        ],
        {
          description:
            'Determines whether the existing table in the destination is to be overwritten or appended to. If a write_disposition is specified, the `force` parameter is ignored.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleCloudHealthcareV1beta1DicomBigQueryDestination',
    description: 'The BigQuery table where the server writes output.',
  },
)

export type GoogleCloudHealthcareV1beta1DicomBigQueryDestination = Static<
  typeof GoogleCloudHealthcareV1beta1DicomBigQueryDestinationSchema
>

export const GoogleCloudHealthcareV1beta1DicomStreamConfigSchema = Type.Object(
  {
    bigqueryDestination: Type.Optional(GoogleCloudHealthcareV1beta1DicomBigQueryDestinationSchema),
  },
  {
    ref: 'GoogleCloudHealthcareV1beta1DicomStreamConfig',
    description: 'StreamConfig specifies configuration for a streaming DICOM export.',
  },
)

export type GoogleCloudHealthcareV1beta1DicomStreamConfig = Static<
  typeof GoogleCloudHealthcareV1beta1DicomStreamConfigSchema
>

export const DicomStoreSchema = Type.Object(
  {
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'User-supplied key-value pairs used to organize DICOM stores. Label keys must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: \\p{Ll}\\p{Lo}{0,62} Label values are optional, must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} No more than 64 labels can be associated with a given store.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Resource name of the DICOM store, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/dicomStores/{dicom_store_id}`.',
      }),
    ),
    notificationConfig: Type.Optional(NotificationConfigSchema),
    streamConfigs: Type.Optional(
      Type.Array(GoogleCloudHealthcareV1beta1DicomStreamConfigSchema, {
        description:
          'A list of streaming configs used to configure the destination of streaming exports for every DICOM instance insertion in this DICOM store. After a new config is added to `stream_configs`, DICOM instance insertions are streamed to the new destination. When a config is removed from `stream_configs`, the server stops streaming to that destination. Each config must contain a unique destination.',
      }),
    ),
  },
  { ref: 'DicomStore', description: 'Represents a DICOM store.' },
)

export type DicomStore = Static<typeof DicomStoreSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const GoogleCloudHealthcareV1beta1AnnotationBigQueryDestinationSchema = Type.Object(
  {
    force: Type.Optional(
      Type.Boolean({
        description:
          'Use `write_disposition` instead. If `write_disposition` is specified, this parameter is ignored. force=false is equivalent to write_disposition=WRITE_EMPTY and force=true is equivalent to write_disposition=WRITE_TRUNCATE.',
      }),
    ),
    schemaType: Type.Optional(
      Type.Union([Type.Literal('SCHEMA_TYPE_UNSPECIFIED'), Type.Literal('SIMPLE')], {
        description: 'Specifies the schema format to export.',
      }),
    ),
    tableUri: Type.Optional(
      Type.String({
        description:
          'BigQuery URI to a table, up to 2000 characters long, must be of the form bq://projectId.bqDatasetId.tableId.',
      }),
    ),
    writeDisposition: Type.Optional(
      Type.Union(
        [
          Type.Literal('WRITE_DISPOSITION_UNSPECIFIED'),
          Type.Literal('WRITE_EMPTY'),
          Type.Literal('WRITE_TRUNCATE'),
          Type.Literal('WRITE_APPEND'),
        ],
        {
          description:
            'Determines if existing data in the destination dataset is overwritten, appended to, or not written if the tables contain data. If a write_disposition is specified, the `force` parameter is ignored.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleCloudHealthcareV1beta1AnnotationBigQueryDestination',
    description: 'The BigQuery table for export.',
  },
)

export type GoogleCloudHealthcareV1beta1AnnotationBigQueryDestination = Static<
  typeof GoogleCloudHealthcareV1beta1AnnotationBigQueryDestinationSchema
>

export const FilterListSchema = Type.Object(
  {
    infoTypes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'These infoTypes are based on after the `eval_info_type_mapping` and `golden_info_type_mapping`.',
      }),
    ),
  },
  { ref: 'FilterList', description: 'List of infoTypes to be filtered.' },
)

export type FilterList = Static<typeof FilterListSchema>

export const InfoTypeConfigSchema = Type.Object(
  {
    evaluateList: Type.Optional(FilterListSchema),
    ignoreList: Type.Optional(FilterListSchema),
    strictMatching: Type.Optional(
      Type.Boolean({
        description:
          'If `TRUE`, infoTypes described by `filter` are used for evaluation. Otherwise, infoTypes are not considered for evaluation. For example: * Annotated text: "Toronto is a location" * Finding 1: `{"infoType": "PERSON", "quote": "Toronto", "start": 0, "end": 7}` * Finding 2: `{"infoType": "CITY", "quote": "Toronto", "start": 0, "end": 7}` * Finding 3: `{}` * Ground truth: `{"infoType": "LOCATION", "quote": "Toronto", "start": 0, "end": 7}` When `strict_matching` is `TRUE`: * Finding 1: 1 false positive * Finding 2: 1 false positive * Finding 3: 1 false negative When `strict_matching` is `FALSE`: * Finding 1: 1 true positive * Finding 2: 1 true positive * Finding 3: 1 false negative',
      }),
    ),
  },
  {
    ref: 'InfoTypeConfig',
    description:
      'Specifies how to use infoTypes for evaluation. For example, a user might only want to evaluate `PERSON`, `LOCATION`, and `AGE`.',
  },
)

export type InfoTypeConfig = Static<typeof InfoTypeConfigSchema>

export const EvaluateAnnotationStoreRequestSchema = Type.Object(
  {
    bigqueryDestination: Type.Optional(
      GoogleCloudHealthcareV1beta1AnnotationBigQueryDestinationSchema,
    ),
    evalInfoTypeMapping: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. InfoType mapping for `eval_store`. Different resources can map to the same infoType. For example, `PERSON_NAME`, `PERSON`, `NAME`, and `HUMAN` are different. To map all of these into a single infoType (such as `PERSON_NAME`), specify the following mapping: ``` info_type_mapping["PERSON"] = "PERSON_NAME" info_type_mapping["NAME"] = "PERSON_NAME" info_type_mapping["HUMAN"] = "PERSON_NAME" ``` Unmentioned infoTypes, such as `DATE`, are treated as identity mapping. For example: ``` info_type_mapping["DATE"] = "DATE" ``` InfoTypes are case-insensitive.',
      }),
    ),
    goldenInfoTypeMapping: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. Similar to `eval_info_type_mapping`, infoType mapping for `golden_store`.',
      }),
    ),
    goldenStore: Type.Optional(
      Type.String({
        description:
          'The Annotation store to use as ground truth, in the format of `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/annotationStores/{annotation_store_id}`.',
      }),
    ),
    infoTypeConfig: Type.Optional(InfoTypeConfigSchema),
  },
  {
    ref: 'EvaluateAnnotationStoreRequest',
    description:
      'Request to evaluate an Annotation store against a ground truth [Annotation store].',
  },
)

export type EvaluateAnnotationStoreRequest = Static<typeof EvaluateAnnotationStoreRequestSchema>

export const EvaluateAnnotationStoreResponseSchema = Type.Object(
  {},
  {
    ref: 'EvaluateAnnotationStoreResponse',
    description:
      'Response for successful Annotation store evaluation operations. This structure is included in the response upon operation completion.',
  },
)

export type EvaluateAnnotationStoreResponse = Static<typeof EvaluateAnnotationStoreResponseSchema>

export const EvaluateUserConsentsRequestSchema = Type.Object(
  {
    consentList: Type.Optional(ConsentListSchema),
    pageSize: Type.Optional(
      Type.Integer({
        description:
          'Optional. Limit on the number of User data mappings to return in a single response. If not specified, 100 is used. May not be larger than 1000.',
      }),
    ),
    pageToken: Type.Optional(
      Type.String({
        description:
          'Optional. Token to retrieve the next page of results, or empty to get the first page.',
      }),
    ),
    requestAttributes: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Required. The values of request attributes associated with this access request.',
      }),
    ),
    resourceAttributes: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. The values of resource attributes associated with the resources being requested. If no values are specified, then all resources are queried.',
      }),
    ),
    responseView: Type.Optional(
      Type.Union(
        [Type.Literal('RESPONSE_VIEW_UNSPECIFIED'), Type.Literal('BASIC'), Type.Literal('FULL')],
        {
          description:
            'Optional. The view for EvaluateUserConsentsResponse. If unspecified, defaults to `BASIC` and returns `consented` as `TRUE` or `FALSE`.',
        },
      ),
    ),
    userId: Type.Optional(
      Type.String({ description: 'Required. User ID to evaluate consents for.' }),
    ),
  },
  {
    ref: 'EvaluateUserConsentsRequest',
    description:
      "Evaluate a user's Consents for all matching User data mappings. Note: User data mappings are indexed asynchronously, causing slight delays between the time mappings are created or updated and when they are included in EvaluateUserConsents results.",
  },
)

export type EvaluateUserConsentsRequest = Static<typeof EvaluateUserConsentsRequestSchema>

export const ResultSchema = Type.Object(
  {
    consentDetails: Type.Optional(
      Type.Record(Type.String(), ConsentEvaluationSchema, {
        description: 'The resource names of all evaluated Consents mapped to their evaluation.',
      }),
    ),
    consented: Type.Optional(
      Type.Boolean({ description: 'Whether the resource is consented for the given use.' }),
    ),
    dataId: Type.Optional(
      Type.String({ description: 'The unique identifier of the evaluated resource.' }),
    ),
  },
  { ref: 'Result', description: 'The consent evaluation result for a single `data_id`.' },
)

export type Result = Static<typeof ResultSchema>

export const EvaluateUserConsentsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list. This token is valid for 72 hours after it is created.',
      }),
    ),
    results: Type.Optional(
      Type.Array(ResultSchema, {
        description: 'The consent evaluation result for each `data_id`.',
      }),
    ),
  },
  { ref: 'EvaluateUserConsentsResponse' },
)

export type EvaluateUserConsentsResponse = Static<typeof EvaluateUserConsentsResponseSchema>

export const GoogleCloudHealthcareV1beta1AnnotationGcsDestinationSchema = Type.Object(
  {
    uriPrefix: Type.Optional(
      Type.String({
        description:
          'The Cloud Storage destination to export to. URI for a Cloud Storage directory where the server writes result files, in the format `gs://{bucket-id}/{path/to/destination/dir}`. If there is no trailing slash, the service appends one when composing the object path. The user is responsible for creating the Cloud Storage bucket referenced in `uri_prefix`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudHealthcareV1beta1AnnotationGcsDestination',
    description: 'The Cloud Storage location for export.',
  },
)

export type GoogleCloudHealthcareV1beta1AnnotationGcsDestination = Static<
  typeof GoogleCloudHealthcareV1beta1AnnotationGcsDestinationSchema
>

export const ExportAnnotationsRequestSchema = Type.Object(
  {
    bigqueryDestination: Type.Optional(
      GoogleCloudHealthcareV1beta1AnnotationBigQueryDestinationSchema,
    ),
    gcsDestination: Type.Optional(GoogleCloudHealthcareV1beta1AnnotationGcsDestinationSchema),
  },
  {
    ref: 'ExportAnnotationsRequest',
    description:
      'Request to export Annotations. The export operation is not atomic. If a failure occurs, any annotations already exported are not removed.',
  },
)

export type ExportAnnotationsRequest = Static<typeof ExportAnnotationsRequestSchema>

export const ExportAnnotationsResponseSchema = Type.Object(
  {},
  {
    ref: 'ExportAnnotationsResponse',
    description:
      'Response for successful annotation export operations. This structure is included in response upon operation completion.',
  },
)

export type ExportAnnotationsResponse = Static<typeof ExportAnnotationsResponseSchema>

export const GoogleCloudHealthcareV1beta1DicomGcsDestinationSchema = Type.Object(
  {
    mimeType: Type.Optional(
      Type.String({
        description:
          'MIME types supported by DICOM spec. Each file is written in the following format: `.../{study_id}/{series_id}/{instance_id}[/{frame_number}].{extension}` The frame_number component exists only for multi-frame instances. Supported MIME types are consistent with supported formats in DICOMweb: https://cloud.google.com/healthcare/docs/dicom#retrieve_transaction. Specifically, the following are supported: - application/dicom; transfer-syntax=1.2.840.10008.1.2.1 (uncompressed DICOM) - application/dicom; transfer-syntax=1.2.840.10008.1.2.4.50 (DICOM with embedded JPEG Baseline) - application/dicom; transfer-syntax=1.2.840.10008.1.2.4.90 (DICOM with embedded JPEG 2000 Lossless Only) - application/dicom; transfer-syntax=1.2.840.10008.1.2.4.91 (DICOM with embedded JPEG 2000)h - application/dicom; transfer-syntax=* (DICOM with no transcoding) - application/octet-stream; transfer-syntax=1.2.840.10008.1.2.1 (raw uncompressed PixelData) - application/octet-stream; transfer-syntax=* (raw PixelData in whatever format it was uploaded in) - image/jpeg; transfer-syntax=1.2.840.10008.1.2.4.50 (Consumer JPEG) - image/png The following extensions are used for output files: - application/dicom -> .dcm - image/jpeg -> .jpg - image/png -> .png - application/octet-stream -> no extension If unspecified, the instances are exported in the original DICOM format they were uploaded in.',
      }),
    ),
    uriPrefix: Type.Optional(
      Type.String({
        description:
          'The Cloud Storage destination to export to. URI for a Cloud Storage directory where the server writes the result files, in the format `gs://{bucket-id}/{path/to/destination/dir}`). If there is no trailing slash, the service appends one when composing the object path. The user is responsible for creating the Cloud Storage bucket referenced in `uri_prefix`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudHealthcareV1beta1DicomGcsDestination',
    description:
      'The Cloud Storage location where the server writes the output and the export configuration.',
  },
)

export type GoogleCloudHealthcareV1beta1DicomGcsDestination = Static<
  typeof GoogleCloudHealthcareV1beta1DicomGcsDestinationSchema
>

export const ExportDicomDataRequestSchema = Type.Object(
  {
    bigqueryDestination: Type.Optional(GoogleCloudHealthcareV1beta1DicomBigQueryDestinationSchema),
    filterConfig: Type.Optional(DicomFilterConfigSchema),
    gcsDestination: Type.Optional(GoogleCloudHealthcareV1beta1DicomGcsDestinationSchema),
  },
  {
    ref: 'ExportDicomDataRequest',
    description:
      'Exports data from the specified DICOM store. If a given resource, such as a DICOM object with the same SOPInstance UID, already exists in the output, it is overwritten with the version in the source dataset. Exported DICOM data persists when the DICOM store from which it was exported is deleted.',
  },
)

export type ExportDicomDataRequest = Static<typeof ExportDicomDataRequestSchema>

export const ExportDicomDataResponseSchema = Type.Object(
  {},
  {
    ref: 'ExportDicomDataResponse',
    description: 'Returns additional information in regards to a completed DICOM store export.',
  },
)

export type ExportDicomDataResponse = Static<typeof ExportDicomDataResponseSchema>

export const GcsDestinationSchema = Type.Object(
  {
    contentStructure: Type.Optional(
      Type.Union([Type.Literal('CONTENT_STRUCTURE_UNSPECIFIED'), Type.Literal('MESSAGE_JSON')], {
        description: 'The format of the exported HL7v2 message files.',
      }),
    ),
    messageView: Type.Optional(
      Type.Union(
        [
          Type.Literal('MESSAGE_VIEW_UNSPECIFIED'),
          Type.Literal('RAW_ONLY'),
          Type.Literal('PARSED_ONLY'),
          Type.Literal('FULL'),
          Type.Literal('SCHEMATIZED_ONLY'),
          Type.Literal('BASIC'),
        ],
        {
          description:
            'Specifies the parts of the Message resource to include in the export. If not specified, FULL is used.',
        },
      ),
    ),
    uriPrefix: Type.Optional(
      Type.String({
        description:
          'URI of an existing Cloud Storage directory where the server writes result files, in the format `gs://{bucket-id}/{path/to/destination/dir}`. If there is no trailing slash, the service appends one when composing the object path.',
      }),
    ),
  },
  {
    ref: 'GcsDestination',
    description:
      'The Cloud Storage output destination. The Cloud Healthcare Service Agent requires the `roles/storage.objectAdmin` Cloud IAM roles on the Cloud Storage location.',
  },
)

export type GcsDestination = Static<typeof GcsDestinationSchema>

export const ExportMessagesRequestSchema = Type.Object(
  {
    endTime: Type.Optional(
      Type.String({
        description:
          'The end of the range in `send_time` (MSH.7, https://www.hl7.org/documentcenter/public_temp_2E58C1F9-1C23-BA17-0C6126475344DA9D/wg/conf/HL7MSH.htm) to process. If not specified, the time when the export is scheduled is used. This value has to come after the `start_time` defined below. Only messages whose `send_time` lies in the range `start_time` (inclusive) to `end_time` (exclusive) are exported.',
      }),
    ),
    gcsDestination: Type.Optional(GcsDestinationSchema),
    startTime: Type.Optional(
      Type.String({
        description:
          'The start of the range in `send_time` (MSH.7, https://www.hl7.org/documentcenter/public_temp_2E58C1F9-1C23-BA17-0C6126475344DA9D/wg/conf/HL7MSH.htm) to process. If not specified, the UNIX epoch (1970-01-01T00:00:00Z) is used. This value has to come before the `end_time` defined below. Only messages whose `send_time` lies in the range `start_time` (inclusive) to `end_time` (exclusive) are exported.',
      }),
    ),
  },
  { ref: 'ExportMessagesRequest', description: 'Request to schedule an export.' },
)

export type ExportMessagesRequest = Static<typeof ExportMessagesRequestSchema>

export const ExportMessagesResponseSchema = Type.Object(
  {},
  {
    ref: 'ExportMessagesResponse',
    description:
      'Final response for the export operation. This structure is included in the response to describe the detailed outcome.',
  },
)

export type ExportMessagesResponse = Static<typeof ExportMessagesResponseSchema>

export const TimePartitioningSchema = Type.Object(
  {
    expirationMs: Type.Optional(
      Type.String({
        description: 'Number of milliseconds for which to keep the storage for a partition.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('PARTITION_TYPE_UNSPECIFIED'),
          Type.Literal('HOUR'),
          Type.Literal('DAY'),
          Type.Literal('MONTH'),
          Type.Literal('YEAR'),
        ],
        { description: 'Type of partitioning.' },
      ),
    ),
  },
  {
    ref: 'TimePartitioning',
    description: 'Configuration for FHIR BigQuery time-partitioned tables.',
  },
)

export type TimePartitioning = Static<typeof TimePartitioningSchema>

export const SchemaConfigSchema = Type.Object(
  {
    lastUpdatedPartitionConfig: Type.Optional(TimePartitioningSchema),
    recursiveStructureDepth: Type.Optional(
      Type.String({
        description:
          'The depth for all recursive structures in the output analytics schema. For example, `concept` in the CodeSystem resource is a recursive structure; when the depth is 2, the CodeSystem table will have a column called `concept.concept` but not `concept.concept.concept`. If not specified or set to 0, the server will use the default value 2. The maximum depth allowed is 5.',
      }),
    ),
    schemaType: Type.Optional(
      Type.Union(
        [
          Type.Literal('SCHEMA_TYPE_UNSPECIFIED'),
          Type.Literal('LOSSLESS'),
          Type.Literal('ANALYTICS'),
          Type.Literal('ANALYTICS_V2'),
        ],
        { description: 'Specifies the output schema type. Schema type is required.' },
      ),
    ),
  },
  {
    ref: 'SchemaConfig',
    description:
      'Configuration for the FHIR BigQuery schema. Determines how the server generates the schema.',
  },
)

export type SchemaConfig = Static<typeof SchemaConfigSchema>

export const GoogleCloudHealthcareV1beta1FhirBigQueryDestinationSchema = Type.Object(
  {
    datasetUri: Type.Optional(
      Type.String({
        description:
          'BigQuery URI to an existing dataset, up to 2000 characters long, in the format `bq://projectId.bqDatasetId`.',
      }),
    ),
    force: Type.Optional(
      Type.Boolean({
        description:
          'Use `write_disposition` instead. If `write_disposition` is specified, this parameter is ignored. force=false is equivalent to write_disposition=WRITE_EMPTY and force=true is equivalent to write_disposition=WRITE_TRUNCATE.',
      }),
    ),
    schemaConfig: Type.Optional(SchemaConfigSchema),
    writeDisposition: Type.Optional(
      Type.Union(
        [
          Type.Literal('WRITE_DISPOSITION_UNSPECIFIED'),
          Type.Literal('WRITE_EMPTY'),
          Type.Literal('WRITE_TRUNCATE'),
          Type.Literal('WRITE_APPEND'),
        ],
        {
          description:
            'Determines if existing data in the destination dataset is overwritten, appended to, or not written if the tables contain data. If a write_disposition is specified, the `force` parameter is ignored.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleCloudHealthcareV1beta1FhirBigQueryDestination',
    description: 'The configuration for exporting to BigQuery.',
  },
)

export type GoogleCloudHealthcareV1beta1FhirBigQueryDestination = Static<
  typeof GoogleCloudHealthcareV1beta1FhirBigQueryDestinationSchema
>

export const GoogleCloudHealthcareV1beta1FhirGcsDestinationSchema = Type.Object(
  {
    uriPrefix: Type.Optional(
      Type.String({
        description:
          'URI for a Cloud Storage directory where result files should be written (in the format `gs://{bucket-id}/{path/to/destination/dir}`). If there is no trailing slash, the service appends one when composing the object path. The Cloud Storage bucket referenced in `uri_prefix` must exist or an error occurs.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudHealthcareV1beta1FhirGcsDestination',
    description: 'The configuration for exporting to Cloud Storage.',
  },
)

export type GoogleCloudHealthcareV1beta1FhirGcsDestination = Static<
  typeof GoogleCloudHealthcareV1beta1FhirGcsDestinationSchema
>

export const ExportResourcesRequestSchema = Type.Object(
  {
    _since: Type.Optional(
      Type.String({
        description:
          'If provided, only resources updated after this time are exported. The time uses the format YYYY-MM-DDThh:mm:ss.sss+zz:zz. For example, `2015-02-07T13:28:17.239+02:00` or `2017-01-01T00:00:00Z`. The time must be specified to the second and include a time zone.',
      }),
    ),
    _type: Type.Optional(
      Type.String({
        description:
          'String of comma-delimited FHIR resource types. If provided, only resources of the specified resource type(s) are exported.',
      }),
    ),
    bigqueryDestination: Type.Optional(GoogleCloudHealthcareV1beta1FhirBigQueryDestinationSchema),
    gcsDestination: Type.Optional(GoogleCloudHealthcareV1beta1FhirGcsDestinationSchema),
  },
  { ref: 'ExportResourcesRequest', description: 'Request to export resources.' },
)

export type ExportResourcesRequest = Static<typeof ExportResourcesRequestSchema>

export const FhirNotificationConfigSchema = Type.Object(
  {
    pubsubTopic: Type.Optional(
      Type.String({
        description:
          "The [Pub/Sub](https://cloud.google.com/pubsub/docs/) topic that notifications of changes are published on. Supplied by the client. The notification is a `PubsubMessage` with the following fields: * `PubsubMessage.Data` contains the resource name. * `PubsubMessage.MessageId` is the ID of this notification. It is guaranteed to be unique within the topic. * `PubsubMessage.PublishTime` is the time when the message was published. Note that notifications are only sent if the topic is non-empty. [Topic names](https://cloud.google.com/pubsub/docs/overview#names) must be scoped to a project. The Cloud Healthcare API service account, service-@gcp-sa-healthcare.iam.gserviceaccount.com, must have publisher permissions on the given Pub/Sub topic. Not having adequate permissions causes the calls that send notifications to fail (https://cloud.google.com/healthcare-api/docs/permissions-healthcare-api-gcp-products#dicom_fhir_and_hl7v2_store_cloud_pubsub_permissions). If a notification can't be published to Pub/Sub, errors are logged to Cloud Logging. For more information, see [Viewing error logs in Cloud Logging](https://cloud.google.com/healthcare-api/docs/how-tos/logging).",
      }),
    ),
    sendFullResource: Type.Optional(
      Type.Boolean({
        description:
          'Whether to send full FHIR resource to this Pub/Sub topic for Create and Update operation. Note that setting this to true does not guarantee that all resources will be sent in the format of full FHIR resource. When a resource change is too large or during heavy traffic, only the resource name will be sent. Clients should always check the "payloadType" label from a Pub/Sub message to determine whether it needs to fetch the full resource as a separate operation.',
      }),
    ),
  },
  {
    ref: 'FhirNotificationConfig',
    description: 'Contains the configuration for FHIR notifications.',
  },
)

export type FhirNotificationConfig = Static<typeof FhirNotificationConfigSchema>

export const SearchParameterSchema = Type.Object(
  {
    canonicalUrl: Type.Optional(
      Type.String({ description: 'The canonical url of the search parameter resource.' }),
    ),
    parameter: Type.Optional(
      Type.String({
        description:
          'The versioned name of the search parameter resource. The format is projects/{project-id}/locations/{location}/datasets/{dataset-id}/fhirStores/{fhirStore-id}/fhir/SearchParameter/{resource-id}/_history/{version-id} For fhir stores with disable_resource_versioning=true, the format is projects/{project-id}/locations/{location}/datasets/{dataset-id}/fhirStores/{fhirStore-id}/fhir/SearchParameter/{resource-id}/',
      }),
    ),
  },
  {
    ref: 'SearchParameter',
    description: 'Contains the versioned name and the URL for one SearchParameter.',
  },
)

export type SearchParameter = Static<typeof SearchParameterSchema>

export const SearchConfigSchema = Type.Object(
  {
    searchParameters: Type.Optional(
      Type.Array(SearchParameterSchema, {
        description:
          'A list of search parameters in this FHIR store that are used to configure this FHIR store.',
      }),
    ),
  },
  { ref: 'SearchConfig', description: 'Contains the configuration for FHIR search.' },
)

export type SearchConfig = Static<typeof SearchConfigSchema>

export const StreamConfigSchema = Type.Object(
  {
    bigqueryDestination: Type.Optional(GoogleCloudHealthcareV1beta1FhirBigQueryDestinationSchema),
    deidentifiedStoreDestination: Type.Optional(DeidentifiedStoreDestinationSchema),
    resourceTypes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Supply a FHIR resource type (such as "Patient" or "Observation"). See https://www.hl7.org/fhir/valueset-resource-types.html for a list of all FHIR resource types. The server treats an empty list as an intent to stream all the supported resource types in this FHIR store.',
      }),
    ),
  },
  { ref: 'StreamConfig', description: 'Contains configuration for streaming FHIR export.' },
)

export type StreamConfig = Static<typeof StreamConfigSchema>

export const ValidationConfigSchema = Type.Object(
  {
    disableFhirpathValidation: Type.Optional(
      Type.Boolean({
        description:
          'Whether to disable FHIRPath validation for incoming resources. Set this to true to disable checking incoming resources for conformance against FHIRPath requirement defined in the FHIR specification. This property only affects resource types that do not have profiles configured for them, any rules in enabled implementation guides will still be enforced.',
      }),
    ),
    disableProfileValidation: Type.Optional(
      Type.Boolean({
        description:
          'Whether to disable profile validation for this FHIR store. Set this to true to disable checking incoming resources for conformance against StructureDefinitions in this FHIR store.',
      }),
    ),
    disableReferenceTypeValidation: Type.Optional(
      Type.Boolean({
        description:
          'Whether to disable reference type validation for incoming resources. Set this to true to disable checking incoming resources for conformance against reference type requirement defined in the FHIR specification. This property only affects resource types that do not have profiles configured for them, any rules in enabled implementation guides will still be enforced.',
      }),
    ),
    disableRequiredFieldValidation: Type.Optional(
      Type.Boolean({
        description:
          'Whether to disable required fields validation for incoming resources. Set this to true to disable checking incoming resources for conformance against required fields requirement defined in the FHIR specification. This property only affects resource types that do not have profiles configured for them, any rules in enabled implementation guides will still be enforced.',
      }),
    ),
    enabledImplementationGuides: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of ImplementationGuide URLs in this FHIR store that are used to configure the profiles to use for validation. For example, to use the US Core profiles for validation, set `enabled_implementation_guides` to `["http://hl7.org/fhir/us/core/ImplementationGuide/ig"]`. If `enabled_implementation_guides` is empty or omitted, then incoming resources are only required to conform to the base FHIR profiles. Otherwise, a resource must conform to at least one profile listed in the `global` property of one of the enabled ImplementationGuides. The Cloud Healthcare API does not currently enforce all of the rules in a StructureDefinition. The following rules are supported: - min/max - minValue/maxValue - maxLength - type - fixed[x] - pattern[x] on simple types - slicing, when using "value" as the discriminator type When a URL cannot be resolved (for example, in a type assertion), the server does not return an error.',
      }),
    ),
  },
  {
    ref: 'ValidationConfig',
    description: 'Contains the configuration for FHIR profiles and validation.',
  },
)

export type ValidationConfig = Static<typeof ValidationConfigSchema>

export const FhirStoreSchema = Type.Object(
  {
    complexDataTypeReferenceParsing: Type.Optional(
      Type.Union(
        [
          Type.Literal('COMPLEX_DATA_TYPE_REFERENCE_PARSING_UNSPECIFIED'),
          Type.Literal('DISABLED'),
          Type.Literal('ENABLED'),
        ],
        {
          description:
            'Enable parsing of references within complex FHIR data types such as Extensions. If this value is set to ENABLED, then features like referential integrity and Bundle reference rewriting apply to all references. If this flag has not been specified the behavior of the FHIR store will not change, references in complex data types will not be parsed. New stores will have this value set to ENABLED after a notification period. Warning: turning on this flag causes processing existing resources to fail if they contain references to non-existent resources.',
        },
      ),
    ),
    defaultSearchHandlingStrict: Type.Optional(
      Type.Boolean({
        description:
          'If true, overrides the default search behavior for this FHIR store to `handling=strict` which returns an error for unrecognized search parameters. If false, uses the FHIR specification default `handling=lenient` which ignores unrecognized search parameters. The handling can always be changed from the default on an individual API call by setting the HTTP header `Prefer: handling=strict` or `Prefer: handling=lenient`.',
      }),
    ),
    disableReferentialIntegrity: Type.Optional(
      Type.Boolean({
        description:
          'Immutable. Whether to disable referential integrity in this FHIR store. This field is immutable after FHIR store creation. The default value is false, meaning that the API enforces referential integrity and fails the requests that result in inconsistent state in the FHIR store. When this field is set to true, the API skips referential integrity checks. Consequently, operations that rely on references, such as GetPatientEverything, do not return all the results if broken references exist.',
      }),
    ),
    disableResourceVersioning: Type.Optional(
      Type.Boolean({
        description:
          'Immutable. Whether to disable resource versioning for this FHIR store. This field can not be changed after the creation of FHIR store. If set to false, which is the default behavior, all write operations cause historical versions to be recorded automatically. The historical versions can be fetched through the history APIs, but cannot be updated. If set to true, no historical versions are kept. The server sends errors for attempts to read the historical versions.',
      }),
    ),
    enableUpdateCreate: Type.Optional(
      Type.Boolean({
        description:
          'Whether this FHIR store has the [updateCreate capability](https://www.hl7.org/fhir/capabilitystatement-definitions.html#CapabilityStatement.rest.resource.updateCreate). This determines if the client can use an Update operation to create a new resource with a client-specified ID. If false, all IDs are server-assigned through the Create operation and attempts to update a non-existent resource return errors. It is strongly advised not to include or encode any sensitive data such as patient identifiers in client-specified resource IDs. Those IDs are part of the FHIR resource path recorded in Cloud audit logs and Pub/Sub notifications. Those IDs can also be contained in reference fields within other resources.',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'User-supplied key-value pairs used to organize FHIR stores. Label keys must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: \\p{Ll}\\p{Lo}{0,62} Label values are optional, must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} No more than 64 labels can be associated with a given store.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. Resource name of the FHIR store, of the form `projects/{project_id}/datasets/{dataset_id}/fhirStores/{fhir_store_id}`.',
      }),
    ),
    notificationConfig: Type.Optional(NotificationConfigSchema),
    notificationConfigs: Type.Optional(
      Type.Array(FhirNotificationConfigSchema, {
        description:
          'Specifies where and whether to send notifications upon changes to a Fhir store.',
      }),
    ),
    searchConfig: Type.Optional(SearchConfigSchema),
    streamConfigs: Type.Optional(
      Type.Array(StreamConfigSchema, {
        description:
          "A list of streaming configs that configure the destinations of streaming export for every resource mutation in this FHIR store. Each store is allowed to have up to 10 streaming configs. After a new config is added, the next resource mutation is streamed to the new location in addition to the existing ones. When a location is removed from the list, the server stops streaming to that location. Before adding a new config, you must add the required [`bigquery.dataEditor`](https://cloud.google.com/bigquery/docs/access-control#bigquery.dataEditor) role to your project's **Cloud Healthcare Service Agent** [service account](https://cloud.google.com/iam/docs/service-accounts). Some lag (typically on the order of dozens of seconds) is expected before the results show up in the streaming destination.",
      }),
    ),
    validationConfig: Type.Optional(ValidationConfigSchema),
    version: Type.Optional(
      Type.Union(
        [
          Type.Literal('VERSION_UNSPECIFIED'),
          Type.Literal('DSTU2'),
          Type.Literal('STU3'),
          Type.Literal('R4'),
        ],
        {
          description:
            'Immutable. The FHIR specification version that this FHIR store supports natively. This field is immutable after store creation. Requests are rejected if they contain FHIR resources of a different version. Version is required for every FHIR store.',
        },
      ),
    ),
  },
  { ref: 'FhirStore', description: 'Represents a FHIR store.' },
)

export type FhirStore = Static<typeof FhirStoreSchema>

export const FhirStoreMetricSchema = Type.Object(
  {
    count: Type.Optional(
      Type.String({
        description: 'The total count of FHIR resources in the store of this resource type.',
      }),
    ),
    resourceType: Type.Optional(
      Type.String({ description: 'The FHIR resource type this metric applies to.' }),
    ),
    structuredStorageSizeBytes: Type.Optional(
      Type.String({
        description:
          'The total amount of structured storage used by FHIR resources of this resource type in the store.',
      }),
    ),
  },
  {
    ref: 'FhirStoreMetric',
    description: 'Count of resources and total storage size by type for a given FHIR store.',
  },
)

export type FhirStoreMetric = Static<typeof FhirStoreMetricSchema>

export const FhirStoreMetricsSchema = Type.Object(
  {
    metrics: Type.Optional(
      Type.Array(FhirStoreMetricSchema, {
        description: 'List of FhirStoreMetric by resource type.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the FHIR store to get metrics for, in the format `projects/{project_id}/datasets/{dataset_id}/fhirStores/{fhir_store_id}`.',
      }),
    ),
  },
  { ref: 'FhirStoreMetrics', description: 'List of metrics for a given FHIR store.' },
)

export type FhirStoreMetrics = Static<typeof FhirStoreMetricsSchema>

export const FieldSchema = Type.Object(
  {
    maxOccurs: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of times this field can be repeated. 0 or -1 means unbounded.',
      }),
    ),
    minOccurs: Type.Optional(
      Type.Integer({
        description: 'The minimum number of times this field must be present/repeated.',
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the field. For example, "PID-1" or just "1".' }),
    ),
    table: Type.Optional(
      Type.String({
        description:
          'The HL7v2 table this field refers to. For example, PID-15 (Patient\'s Primary Language) usually refers to table "0296".',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'The type of this field. A Type with this name must be defined in an Hl7TypesConfig.',
      }),
    ),
  },
  { ref: 'Field', description: 'A (sub) field of a type.' },
)

export type Field = Static<typeof FieldSchema>

export const GcsSourceSchema = Type.Object(
  {
    uri: Type.Optional(
      Type.String({
        description:
          'Points to a Cloud Storage URI containing file(s) to import. The URI must be in the following format: `gs://{bucket_id}/{object_id}`. The URI can include wildcards in `object_id` and thus identify multiple files. Supported wildcards: * `*` to match 0 or more non-separator characters * `**` to match 0 or more characters (including separators). Must be used at the end of a path and with no other wildcards in the path. Can also be used with a file extension (such as .ndjson), which imports all files with the extension in the specified directory and its sub-directories. For example, `gs://my-bucket/my-directory/**.ndjson` imports all files with `.ndjson` extensions in `my-directory/` and its sub-directories. * `?` to match 1 character Files matching the wildcard are expected to contain content only, no metadata.',
      }),
    ),
  },
  {
    ref: 'GcsSource',
    description: 'Specifies the configuration for importing data from Cloud Storage.',
  },
)

export type GcsSource = Static<typeof GcsSourceSchema>

export const GoogleCloudHealthcareV1beta1AnnotationGcsSourceSchema = Type.Object(
  {
    uri: Type.Optional(
      Type.String({
        description:
          "Points to a Cloud Storage URI containing file(s) with content only. The URI must be in the following format: `gs://{bucket_id}/{object_id}`. The URI can include wildcards in `object_id` and thus identify multiple files. Supported wildcards: '*' to match 0 or more non-separator characters '**' to match 0 or more characters (including separators). Must be used at the end of a path and with no other wildcards in the path. Can also be used with a file extension (such as .dcm), which imports all files with the extension in the specified directory and its sub-directories. For example, `gs://my-bucket/my-directory/**.json` imports all files with .json extensions in `my-directory/` and its sub-directories. '?' to match 1 character All other URI formats are invalid. Files matching the wildcard are expected to contain content only, no metadata.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudHealthcareV1beta1AnnotationGcsSource',
    description: 'Specifies the configuration for importing data from Cloud Storage.',
  },
)

export type GoogleCloudHealthcareV1beta1AnnotationGcsSource = Static<
  typeof GoogleCloudHealthcareV1beta1AnnotationGcsSourceSchema
>

export const GoogleCloudHealthcareV1beta1ConsentGcsDestinationSchema = Type.Object(
  {
    uriPrefix: Type.Optional(
      Type.String({
        description:
          'URI for a Cloud Storage directory where the server writes result files, in the format `gs://{bucket-id}/{path/to/destination/dir}`. If there is no trailing slash, the service appends one when composing the object path. The user is responsible for creating the Cloud Storage bucket and directory referenced in `uri_prefix`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudHealthcareV1beta1ConsentGcsDestination',
    description: 'The Cloud Storage location for export.',
  },
)

export type GoogleCloudHealthcareV1beta1ConsentGcsDestination = Static<
  typeof GoogleCloudHealthcareV1beta1ConsentGcsDestinationSchema
>

export const GoogleCloudHealthcareV1beta1DeidentifyDeidentifyDicomStoreSummarySchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudHealthcareV1beta1DeidentifyDeidentifyDicomStoreSummary',
    description: 'Contains a summary of the DeidentifyDicomStore operation.',
  },
)

export type GoogleCloudHealthcareV1beta1DeidentifyDeidentifyDicomStoreSummary = Static<
  typeof GoogleCloudHealthcareV1beta1DeidentifyDeidentifyDicomStoreSummarySchema
>

export const GoogleCloudHealthcareV1beta1DeidentifyDeidentifyFhirStoreSummarySchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudHealthcareV1beta1DeidentifyDeidentifyFhirStoreSummary',
    description: 'Contains a summary of the DeidentifyFhirStore operation.',
  },
)

export type GoogleCloudHealthcareV1beta1DeidentifyDeidentifyFhirStoreSummary = Static<
  typeof GoogleCloudHealthcareV1beta1DeidentifyDeidentifyFhirStoreSummarySchema
>

export const GoogleCloudHealthcareV1beta1DicomGcsSourceSchema = Type.Object(
  {
    uri: Type.Optional(
      Type.String({
        description:
          "Points to a Cloud Storage URI containing file(s) with content only. The URI must be in the following format: `gs://{bucket_id}/{object_id}`. The URI can include wildcards in `object_id` and thus identify multiple files. Supported wildcards: * '*' to match 0 or more non-separator characters * '**' to match 0 or more characters (including separators). Must be used at the end of a path and with no other wildcards in the path. Can also be used with a file extension (such as .dcm), which imports all files with the extension in the specified directory and its sub-directories. For example, `gs://my-bucket/my-directory/**.dcm` imports all files with .dcm extensions in `my-directory/` and its sub-directories. * '?' to match 1 character. All other URI formats are invalid. Files matching the wildcard are expected to contain content only, no metadata.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudHealthcareV1beta1DicomGcsSource',
    description: 'Specifies the configuration for importing data from Cloud Storage.',
  },
)

export type GoogleCloudHealthcareV1beta1DicomGcsSource = Static<
  typeof GoogleCloudHealthcareV1beta1DicomGcsSourceSchema
>

export const GoogleCloudHealthcareV1beta1FhirExportResourcesResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudHealthcareV1beta1FhirExportResourcesResponse',
    description:
      'Response when all resources export successfully. This structure is included in the response to describe the detailed outcome after the operation finishes successfully.',
  },
)

export type GoogleCloudHealthcareV1beta1FhirExportResourcesResponse = Static<
  typeof GoogleCloudHealthcareV1beta1FhirExportResourcesResponseSchema
>

export const GoogleCloudHealthcareV1beta1FhirGcsSourceSchema = Type.Object(
  {
    uri: Type.Optional(
      Type.String({
        description:
          'Points to a Cloud Storage URI containing file(s) to import. The URI must be in the following format: `gs://{bucket_id}/{object_id}`. The URI can include wildcards in `object_id` and thus identify multiple files. Supported wildcards: * `*` to match 0 or more non-separator characters * `**` to match 0 or more characters (including separators). Must be used at the end of a path and with no other wildcards in the path. Can also be used with a file extension (such as .ndjson), which imports all files with the extension in the specified directory and its sub-directories. For example, `gs://my-bucket/my-directory/**.ndjson` imports all files with `.ndjson` extensions in `my-directory/` and its sub-directories. * `?` to match 1 character Files matching the wildcard are expected to contain content only, no metadata.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudHealthcareV1beta1FhirGcsSource',
    description: 'Specifies the configuration for importing data from Cloud Storage.',
  },
)

export type GoogleCloudHealthcareV1beta1FhirGcsSource = Static<
  typeof GoogleCloudHealthcareV1beta1FhirGcsSourceSchema
>

export const GoogleCloudHealthcareV1beta1FhirImportResourcesResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudHealthcareV1beta1FhirImportResourcesResponse',
    description:
      'Final response of importing resources. This structure is included in the response to describe the detailed outcome after the operation finishes successfully.',
  },
)

export type GoogleCloudHealthcareV1beta1FhirImportResourcesResponse = Static<
  typeof GoogleCloudHealthcareV1beta1FhirImportResourcesResponseSchema
>

export const SchemaSegmentSchema = Type.Object(
  {
    maxOccurs: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of times this segment can be present in this group. 0 or -1 means unbounded.',
      }),
    ),
    minOccurs: Type.Optional(
      Type.Integer({
        description: 'The minimum number of times this segment can be present in this group.',
      }),
    ),
    type: Type.Optional(Type.String({ description: 'The Segment type. For example, "PID".' })),
  },
  { ref: 'SchemaSegment', description: 'An HL7v2 Segment.' },
)

export type SchemaSegment = Static<typeof SchemaSegmentSchema>

export const GroupOrSegmentSchema = Type.Cyclic(
  {
    SchemaGroupSchema: Type.Object(
      {
        choice: Type.Optional(
          Type.Boolean({
            description:
              'True indicates that this is a choice group, meaning that only one of its segments can exist in a given message.',
          }),
        ),
        maxOccurs: Type.Optional(
          Type.Integer({
            description:
              'The maximum number of times this group can be repeated. 0 or -1 means unbounded.',
          }),
        ),
        members: Type.Optional(
          Type.Array(Type.Ref('GroupOrSegmentSchema'), {
            description: 'Nested groups and/or segments.',
          }),
        ),
        minOccurs: Type.Optional(
          Type.Integer({
            description: 'The minimum number of times this group must be present/repeated.',
          }),
        ),
        name: Type.Optional(
          Type.String({ description: 'The name of this group. For example, "ORDER_DETAIL".' }),
        ),
      },
      { description: 'An HL7v2 logical group construct.' },
    ),
    GroupOrSegmentSchema: Type.Object(
      {
        group: Type.Optional(Type.Ref('SchemaGroupSchema')),
        segment: Type.Optional(SchemaSegmentSchema),
      },
      { description: 'Construct representing a logical group or a segment.' },
    ),
  },
  'GroupOrSegmentSchema',
  { ref: 'GroupOrSegment' },
)

export type GroupOrSegment = Static<typeof GroupOrSegmentSchema>

export const SchemaGroupSchema = Type.Cyclic(
  {
    GroupOrSegmentSchema: Type.Object(
      {
        group: Type.Optional(Type.Ref('SchemaGroupSchema')),
        segment: Type.Optional(SchemaSegmentSchema),
      },
      { description: 'Construct representing a logical group or a segment.' },
    ),
    SchemaGroupSchema: Type.Object(
      {
        choice: Type.Optional(
          Type.Boolean({
            description:
              'True indicates that this is a choice group, meaning that only one of its segments can exist in a given message.',
          }),
        ),
        maxOccurs: Type.Optional(
          Type.Integer({
            description:
              'The maximum number of times this group can be repeated. 0 or -1 means unbounded.',
          }),
        ),
        members: Type.Optional(
          Type.Array(Type.Ref('GroupOrSegmentSchema'), {
            description: 'Nested groups and/or segments.',
          }),
        ),
        minOccurs: Type.Optional(
          Type.Integer({
            description: 'The minimum number of times this group must be present/repeated.',
          }),
        ),
        name: Type.Optional(
          Type.String({ description: 'The name of this group. For example, "ORDER_DETAIL".' }),
        ),
      },
      { description: 'An HL7v2 logical group construct.' },
    ),
  },
  'SchemaGroupSchema',
  { ref: 'SchemaGroup' },
)

export type SchemaGroup = Static<typeof SchemaGroupSchema>

export const VersionSourceSchema = Type.Object(
  {
    mshField: Type.Optional(
      Type.String({
        description: 'The field to extract from the MSH segment. For example, "3.1" or "18[1].1".',
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'The value to match with the field. For example, "My Application Name" or "2.3".',
      }),
    ),
  },
  {
    ref: 'VersionSource',
    description: 'Describes a selector for extracting and matching an MSH field to a value.',
  },
)

export type VersionSource = Static<typeof VersionSourceSchema>

export const Hl7SchemaConfigSchema = Type.Object(
  {
    messageSchemaConfigs: Type.Optional(
      Type.Record(Type.String(), SchemaGroupSchema, {
        description:
          'Map from each HL7v2 message type and trigger event pair, such as ADT_A04, to its schema configuration root group.',
      }),
    ),
    version: Type.Optional(
      Type.Array(VersionSourceSchema, {
        description:
          'Each VersionSource is tested and only if they all match is the schema used for the message.',
      }),
    ),
  },
  {
    ref: 'Hl7SchemaConfig',
    description:
      'Root config message for HL7v2 schema. This contains a schema structure of groups and segments, and filters that determine which messages to apply the schema structure to.',
  },
)

export type Hl7SchemaConfig = Static<typeof Hl7SchemaConfigSchema>

export const TypeSchema = Type.Object(
  {
    fields: Type.Optional(
      Type.Array(FieldSchema, {
        description: 'The (sub) fields this type has (if not primitive).',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of this type. This would be the segment or datatype name. For example, "PID" or "XPN".',
      }),
    ),
    primitive: Type.Optional(
      Type.Union(
        [
          Type.Literal('PRIMITIVE_UNSPECIFIED'),
          Type.Literal('STRING'),
          Type.Literal('VARIES'),
          Type.Literal('UNESCAPED_STRING'),
        ],
        {
          description:
            'If this is a primitive type then this field is the type of the primitive For example, STRING. Leave unspecified for composite types.',
        },
      ),
    ),
  },
  {
    ref: 'Type',
    description: 'A type definition for some HL7v2 type (incl. Segments and Datatypes).',
  },
)

export type TypeType = Static<typeof TypeSchema>

export const Hl7TypesConfigSchema = Type.Object(
  {
    type: Type.Optional(Type.Array(TypeSchema, { description: 'The HL7v2 type definitions.' })),
    version: Type.Optional(
      Type.Array(VersionSourceSchema, {
        description:
          'The version selectors that this config applies to. A message must match ALL version sources to apply.',
      }),
    ),
  },
  {
    ref: 'Hl7TypesConfig',
    description: 'Root config for HL7v2 datatype definitions for a specific HL7v2 version.',
  },
)

export type Hl7TypesConfig = Static<typeof Hl7TypesConfigSchema>

export const Hl7V2NotificationConfigSchema = Type.Object(
  {
    filter: Type.Optional(
      Type.String({
        description:
          'Restricts notifications sent for messages matching a filter. If this is empty, all messages are matched. The following syntax is available: * A string field value can be written as text inside quotation marks, for example `"query text"`. The only valid relational operation for text fields is equality (`=`), where text is searched within the field, rather than having the field be equal to the text. For example, `"Comment = great"` returns messages with `great` in the comment field. * A number field value can be written as an integer, a decimal, or an exponential. The valid relational operators for number fields are the equality operator (`=`), along with the less than/greater than operators (`<`, `<=`, `>`, `>=`). Note that there is no inequality (`!=`) operator. You can prepend the `NOT` operator to an expression to negate it. * A date field value must be written in `yyyy-mm-dd` form. Fields with date and time use the RFC3339 time format. Leading zeros are required for one-digit months and days. The valid relational operators for date fields are the equality operator (`=`) , along with the less than/greater than operators (`<`, `<=`, `>`, `>=`). Note that there is no inequality (`!=`) operator. You can prepend the `NOT` operator to an expression to negate it. * Multiple field query expressions can be combined in one query by adding `AND` or `OR` operators between the expressions. If a boolean operator appears within a quoted string, it is not treated as special, it\'s just another part of the character string to be matched. You can prepend the `NOT` operator to an expression to negate it. Fields/functions available for filtering are: * `message_type`, from the MSH-9.1 field. For example, `NOT message_type = "ADT"`. * `send_date` or `sendDate`, the YYYY-MM-DD date the message was sent in the dataset\'s time_zone, from the MSH-7 segment. For example, `send_date < "2017-01-02"`. * `send_time`, the timestamp when the message was sent, using the RFC3339 time format for comparisons, from the MSH-7 segment. For example, `send_time < "2017-01-02T00:00:00-05:00"`. * `create_time`, the timestamp when the message was created in the HL7v2 store. Use the RFC3339 time format for comparisons. For example, `create_time < "2017-01-02T00:00:00-05:00"`. * `send_facility`, the care center that the message came from, from the MSH-4 segment. For example, `send_facility = "ABC"`. * `PatientId(value, type)`, which matches if the message lists a patient having an ID of the given value and type in the PID-2, PID-3, or PID-4 segments. For example, `PatientId("123456", "MRN")`. * `labels.x`, a string value of the label with key `x` as set using the Message.labels map. For example, `labels."priority"="high"`. The operator `:*` can be used to assert the existence of a label. For example, `labels."priority":*`.',
      }),
    ),
    pubsubTopic: Type.Optional(
      Type.String({
        description:
          "The [Pub/Sub](https://cloud.google.com/pubsub/docs/) topic that notifications of changes are published on. Supplied by the client. The notification is a `PubsubMessage` with the following fields: * `PubsubMessage.Data` contains the resource name. * `PubsubMessage.MessageId` is the ID of this notification. It is guaranteed to be unique within the topic. * `PubsubMessage.PublishTime` is the time when the message was published. Note that notifications are only sent if the topic is non-empty. [Topic names](https://cloud.google.com/pubsub/docs/overview#names) must be scoped to a project. Cloud Healthcare API service account must have publisher permissions on the given Pub/Sub topic. Not having adequate permissions causes the calls that send notifications to fail. If a notification can't be published to Pub/Sub, errors are logged to Cloud Logging. For more information, see [Viewing error logs in Cloud Logging](https://cloud.google.com/healthcare/docs/how-tos/logging).",
      }),
    ),
  },
  {
    ref: 'Hl7V2NotificationConfig',
    description: 'Specifies where and whether to send notifications upon changes to a data store.',
  },
)

export type Hl7V2NotificationConfig = Static<typeof Hl7V2NotificationConfigSchema>

export const SchemaPackageSchema = Type.Object(
  {
    ignoreMinOccurs: Type.Optional(
      Type.Boolean({
        description:
          'Flag to ignore all min_occurs restrictions in the schema. This means that incoming messages can omit any group, segment, field, component, or subcomponent.',
      }),
    ),
    schemas: Type.Optional(
      Type.Array(Hl7SchemaConfigSchema, {
        description:
          'Schema configs that are layered based on their VersionSources that match the incoming message. Schema configs present in higher indices override those in lower indices with the same message type and trigger event if their VersionSources all match an incoming message.',
      }),
    ),
    schematizedParsingType: Type.Optional(
      Type.Union(
        [
          Type.Literal('SCHEMATIZED_PARSING_TYPE_UNSPECIFIED'),
          Type.Literal('SOFT_FAIL'),
          Type.Literal('HARD_FAIL'),
        ],
        { description: 'Determines how messages that fail to parse are handled.' },
      ),
    ),
    types: Type.Optional(
      Type.Array(Hl7TypesConfigSchema, {
        description:
          'Schema type definitions that are layered based on their VersionSources that match the incoming message. Type definitions present in higher indices override those in lower indices with the same type name if their VersionSources all match an incoming message.',
      }),
    ),
    unexpectedSegmentHandling: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNEXPECTED_SEGMENT_HANDLING_MODE_UNSPECIFIED'),
          Type.Literal('FAIL'),
          Type.Literal('SKIP'),
          Type.Literal('PARSE'),
        ],
        {
          description:
            'Determines how unexpected segments (segments not matched to the schema) are handled.',
        },
      ),
    ),
  },
  {
    ref: 'SchemaPackage',
    description: 'A schema package contains a set of schemas and type definitions.',
  },
)

export type SchemaPackage = Static<typeof SchemaPackageSchema>

export const ParserConfigSchema = Type.Object(
  {
    allowNullHeader: Type.Optional(
      Type.Boolean({ description: 'Determines whether messages with no header are allowed.' }),
    ),
    schema: Type.Optional(SchemaPackageSchema),
    segmentTerminator: Type.Optional(
      Type.String({
        description:
          "Byte(s) to use as the segment terminator. If this is unset, '\\r' is used as segment terminator, matching the HL7 version 2 specification.",
      }),
    ),
    version: Type.Optional(
      Type.Union(
        [
          Type.Literal('PARSER_VERSION_UNSPECIFIED'),
          Type.Literal('V1'),
          Type.Literal('V2'),
          Type.Literal('V3'),
        ],
        {
          description:
            'Immutable. Determines the version of both the default parser to be used when `schema` is not given, as well as the schematized parser used when `schema` is specified. This field is immutable after HL7v2 store creation.',
        },
      ),
    ),
  },
  {
    ref: 'ParserConfig',
    description:
      'The configuration for the parser. It determines how the server parses the messages.',
  },
)

export type ParserConfig = Static<typeof ParserConfigSchema>

export const Hl7V2StoreSchema = Type.Object(
  {
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'User-supplied key-value pairs used to organize HL7v2 stores. Label keys must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: \\p{Ll}\\p{Lo}{0,62} Label values are optional, must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} No more than 64 labels can be associated with a given store.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Resource name of the HL7v2 store, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/hl7V2Stores/{hl7v2_store_id}`.',
      }),
    ),
    notificationConfig: Type.Optional(NotificationConfigSchema),
    notificationConfigs: Type.Optional(
      Type.Array(Hl7V2NotificationConfigSchema, {
        description:
          'A list of notification configs. Each configuration uses a filter to determine whether to publish a message (both Ingest & Create) on the corresponding notification destination. Only the message name is sent as part of the notification. Supplied by the client.',
      }),
    ),
    parserConfig: Type.Optional(ParserConfigSchema),
    rejectDuplicateMessage: Type.Optional(
      Type.Boolean({
        description:
          'Determines whether to reject duplicate messages. A duplicate message is a message with the same raw bytes as a message that has already been ingested/created in this HL7v2 store. The default value is false, meaning that the store accepts the duplicate messages and it also returns the same ACK message in the IngestMessageResponse as has been returned previously. Note that only one resource is created in the store. When this field is set to true, CreateMessage/IngestMessage requests with a duplicate message will be rejected by the store, and IngestMessageErrorDetail returns a NACK message upon rejection.',
      }),
    ),
  },
  { ref: 'Hl7V2Store', description: 'Represents an HL7v2 store.' },
)

export type Hl7V2Store = Static<typeof Hl7V2StoreSchema>

export const HttpBodySchema = Type.Object(
  {
    contentType: Type.Optional(
      Type.String({
        description: 'The HTTP Content-Type header value specifying the content type of the body.',
      }),
    ),
    data: Type.Optional(
      Type.String({ description: 'The HTTP request/response body as raw binary.' }),
    ),
    extensions: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'Application specific response metadata. Must be set in the first response for streaming APIs.',
        },
      ),
    ),
  },
  {
    ref: 'HttpBody',
    description:
      "Message that represents an arbitrary HTTP body. It should only be used for payload formats that can't be represented as JSON, such as raw binary or an HTML page. This message can be used both in streaming and non-streaming API methods in the request as well as the response. It can be used as a top-level request field, which is convenient if one wants to extract parameters from either the URL or HTTP template into the request fields and also want access to the raw HTTP body. Example: message GetResourceRequest { // A unique request id. string request_id = 1; // The raw HTTP body is bound to this field. google.api.HttpBody http_body = 2; } service ResourceService { rpc GetResource(GetResourceRequest) returns (google.api.HttpBody); rpc UpdateResource(google.api.HttpBody) returns (google.protobuf.Empty); } Example with streaming methods: service CaldavService { rpc GetCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); rpc UpdateCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); } Use of this type only changes how the request and response bodies are handled, all other features will continue to work unchanged.",
  },
)

export type HttpBody = Static<typeof HttpBodySchema>

export const ImportAnnotationsRequestSchema = Type.Object(
  { gcsSource: Type.Optional(GoogleCloudHealthcareV1beta1AnnotationGcsSourceSchema) },
  {
    ref: 'ImportAnnotationsRequest',
    description:
      'Request to import Annotations. The Annotations to be imported must have client-supplied resource names which indicate the annotation resource. The import operation is not atomic. If a failure occurs, any annotations already imported are not removed.',
  },
)

export type ImportAnnotationsRequest = Static<typeof ImportAnnotationsRequestSchema>

export const ImportAnnotationsResponseSchema = Type.Object(
  {},
  {
    ref: 'ImportAnnotationsResponse',
    description:
      'Final response of importing Annotations in successful case. This structure is included in the response. It is only included when the operation finishes.',
  },
)

export type ImportAnnotationsResponse = Static<typeof ImportAnnotationsResponseSchema>

export const ImportDicomDataRequestSchema = Type.Object(
  { gcsSource: Type.Optional(GoogleCloudHealthcareV1beta1DicomGcsSourceSchema) },
  {
    ref: 'ImportDicomDataRequest',
    description:
      'Imports data into the specified DICOM store. Returns an error if any of the files to import are not DICOM files. This API accepts duplicate DICOM instances by ignoring the newly-pushed instance. It does not overwrite.',
  },
)

export type ImportDicomDataRequest = Static<typeof ImportDicomDataRequestSchema>

export const ImportDicomDataResponseSchema = Type.Object(
  {},
  {
    ref: 'ImportDicomDataResponse',
    description: 'Returns additional information in regards to a completed DICOM store import.',
  },
)

export type ImportDicomDataResponse = Static<typeof ImportDicomDataResponseSchema>

export const ImportMessagesRequestSchema = Type.Object(
  { gcsSource: Type.Optional(GcsSourceSchema) },
  { ref: 'ImportMessagesRequest', description: 'Request to import messages.' },
)

export type ImportMessagesRequest = Static<typeof ImportMessagesRequestSchema>

export const ImportMessagesResponseSchema = Type.Object(
  {},
  {
    ref: 'ImportMessagesResponse',
    description:
      'Final response of importing messages. This structure is included in the response to describe the detailed outcome. It is only included when the operation finishes successfully.',
  },
)

export type ImportMessagesResponse = Static<typeof ImportMessagesResponseSchema>

export const ImportResourcesRequestSchema = Type.Object(
  {
    contentStructure: Type.Optional(
      Type.Union(
        [
          Type.Literal('CONTENT_STRUCTURE_UNSPECIFIED'),
          Type.Literal('BUNDLE'),
          Type.Literal('RESOURCE'),
          Type.Literal('BUNDLE_PRETTY'),
          Type.Literal('RESOURCE_PRETTY'),
        ],
        {
          description:
            'The content structure in the source location. If not specified, the server treats the input source files as BUNDLE.',
        },
      ),
    ),
    gcsSource: Type.Optional(GoogleCloudHealthcareV1beta1FhirGcsSourceSchema),
  },
  { ref: 'ImportResourcesRequest', description: 'Request to import resources.' },
)

export type ImportResourcesRequest = Static<typeof ImportResourcesRequestSchema>

export const IngestMessageRequestSchema = Type.Object(
  { message: Type.Optional(MessageSchema) },
  { ref: 'IngestMessageRequest', description: 'Ingests a message into the specified HL7v2 store.' },
)

export type IngestMessageRequest = Static<typeof IngestMessageRequestSchema>

export const IngestMessageResponseSchema = Type.Object(
  {
    hl7Ack: Type.Optional(Type.String({ description: 'HL7v2 ACK message.' })),
    message: Type.Optional(MessageSchema),
  },
  {
    ref: 'IngestMessageResponse',
    description: 'Acknowledges that a message has been ingested into the specified HL7v2 store.',
  },
)

export type IngestMessageResponse = Static<typeof IngestMessageResponseSchema>

export const ListAnnotationStoresResponseSchema = Type.Object(
  {
    annotationStores: Type.Optional(
      Type.Array(AnnotationStoreSchema, {
        description:
          "The returned Annotation stores. Won't be more Annotation stores than the value of page_size in the request.",
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results or empty if there are no more results in the list.',
      }),
    ),
  },
  {
    ref: 'ListAnnotationStoresResponse',
    description: 'Lists the Annotation stores in the given dataset.',
  },
)

export type ListAnnotationStoresResponse = Static<typeof ListAnnotationStoresResponseSchema>

export const ListAnnotationsResponseSchema = Type.Object(
  {
    annotations: Type.Optional(
      Type.Array(AnnotationSchema, {
        description:
          "The returned Annotations. Won't be more values than the value of page_size in the request. See `AnnotationView` in the request for populated fields.",
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results or empty if there are no more results in the list.',
      }),
    ),
  },
  {
    ref: 'ListAnnotationsResponse',
    description: 'Lists the Annotations in the specified Annotation store.',
  },
)

export type ListAnnotationsResponse = Static<typeof ListAnnotationsResponseSchema>

export const ListAttributeDefinitionsResponseSchema = Type.Object(
  {
    attributeDefinitions: Type.Optional(
      Type.Array(AttributeDefinitionSchema, {
        description:
          'The returned Attribute definitions. The maximum number of attributes returned is determined by the value of page_size in the ListAttributeDefinitionsRequest.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  { ref: 'ListAttributeDefinitionsResponse' },
)

export type ListAttributeDefinitionsResponse = Static<typeof ListAttributeDefinitionsResponseSchema>

export const ListConsentArtifactsResponseSchema = Type.Object(
  {
    consentArtifacts: Type.Optional(
      Type.Array(ConsentArtifactSchema, {
        description:
          'The returned Consent artifacts. The maximum number of artifacts returned is determined by the value of page_size in the ListConsentArtifactsRequest.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  { ref: 'ListConsentArtifactsResponse' },
)

export type ListConsentArtifactsResponse = Static<typeof ListConsentArtifactsResponseSchema>

export const ListConsentRevisionsResponseSchema = Type.Object(
  {
    consents: Type.Optional(
      Type.Array(ConsentSchema, {
        description:
          'The returned Consent revisions. The maximum number of revisions returned is determined by the value of `page_size` in the ListConsentRevisionsRequest.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  { ref: 'ListConsentRevisionsResponse' },
)

export type ListConsentRevisionsResponse = Static<typeof ListConsentRevisionsResponseSchema>

export const ListConsentStoresResponseSchema = Type.Object(
  {
    consentStores: Type.Optional(
      Type.Array(ConsentStoreSchema, {
        description:
          'The returned consent stores. The maximum number of stores returned is determined by the value of page_size in the ListConsentStoresRequest.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  { ref: 'ListConsentStoresResponse' },
)

export type ListConsentStoresResponse = Static<typeof ListConsentStoresResponseSchema>

export const ListConsentsResponseSchema = Type.Object(
  {
    consents: Type.Optional(
      Type.Array(ConsentSchema, {
        description:
          'The returned Consents. The maximum number of Consents returned is determined by the value of page_size in the ListConsentsRequest.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  { ref: 'ListConsentsResponse' },
)

export type ListConsentsResponse = Static<typeof ListConsentsResponseSchema>

export const ListDatasetsResponseSchema = Type.Object(
  {
    datasets: Type.Optional(
      Type.Array(DatasetSchema, { description: 'The first page of datasets.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  { ref: 'ListDatasetsResponse', description: 'Lists the available datasets.' },
)

export type ListDatasetsResponse = Static<typeof ListDatasetsResponseSchema>

export const ListDicomStoresResponseSchema = Type.Object(
  {
    dicomStores: Type.Optional(
      Type.Array(DicomStoreSchema, {
        description:
          "The returned DICOM stores. Won't be more DICOM stores than the value of page_size in the request.",
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results or empty if there are no more results in the list.',
      }),
    ),
  },
  { ref: 'ListDicomStoresResponse', description: 'Lists the DICOM stores in the given dataset.' },
)

export type ListDicomStoresResponse = Static<typeof ListDicomStoresResponseSchema>

export const ListFhirStoresResponseSchema = Type.Object(
  {
    fhirStores: Type.Optional(
      Type.Array(FhirStoreSchema, {
        description:
          "The returned FHIR stores. Won't be more FHIR stores than the value of page_size in the request.",
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results or empty if there are no more results in the list.',
      }),
    ),
  },
  { ref: 'ListFhirStoresResponse', description: 'Lists the FHIR stores in the given dataset.' },
)

export type ListFhirStoresResponse = Static<typeof ListFhirStoresResponseSchema>

export const ListHl7V2StoresResponseSchema = Type.Object(
  {
    hl7V2Stores: Type.Optional(
      Type.Array(Hl7V2StoreSchema, {
        description:
          "The returned HL7v2 stores. Won't be more HL7v2 stores than the value of page_size in the request.",
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results or empty if there are no more results in the list.',
      }),
    ),
  },
  { ref: 'ListHl7V2StoresResponse', description: 'Lists the HL7v2 stores in the given dataset.' },
)

export type ListHl7V2StoresResponse = Static<typeof ListHl7V2StoresResponseSchema>

export const LocationSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
      }),
    ),
    locationId: Type.Optional(
      Type.String({
        description: 'The canonical id for this location. For example: `"us-east1"`.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata. For example the available capacity at the given location.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
      }),
    ),
  },
  { ref: 'Location', description: 'A resource that represents Google Cloud Platform location.' },
)

export type Location = Static<typeof LocationSchema>

export const ListLocationsResponseSchema = Type.Object(
  {
    locations: Type.Optional(
      Type.Array(LocationSchema, {
        description: 'A list of locations that matches the specified filter in the request.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
  },
  {
    ref: 'ListLocationsResponse',
    description: 'The response message for Locations.ListLocations.',
  },
)

export type ListLocationsResponse = Static<typeof ListLocationsResponseSchema>

export const ListMessagesResponseSchema = Type.Object(
  {
    hl7V2Messages: Type.Optional(
      Type.Array(MessageSchema, {
        description:
          "The returned Messages. Won't be more Messages than the value of page_size in the request. See view for populated fields.",
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results or empty if there are no more results in the list.',
      }),
    ),
  },
  { ref: 'ListMessagesResponse', description: 'Lists the messages in the specified HL7v2 store.' },
)

export type ListMessagesResponse = Static<typeof ListMessagesResponseSchema>

export const StatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    ref: 'Status',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type Status = Static<typeof StatusSchema>

export const OperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: Type.Optional(StatusSchema),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        },
      ),
    ),
  },
  {
    ref: 'Operation',
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export type Operation = Static<typeof OperationSchema>

export const ListOperationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
    operations: Type.Optional(
      Type.Array(OperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  {
    ref: 'ListOperationsResponse',
    description: 'The response message for Operations.ListOperations.',
  },
)

export type ListOperationsResponse = Static<typeof ListOperationsResponseSchema>

export const UserDataMappingSchema = Type.Object(
  {
    archiveTime: Type.Optional(
      Type.String({
        description: 'Output only. Indicates the time when this mapping was archived.',
        readOnly: true,
      }),
    ),
    archived: Type.Optional(
      Type.Boolean({
        description: 'Output only. Indicates whether this mapping is archived.',
        readOnly: true,
      }),
    ),
    dataId: Type.Optional(
      Type.String({ description: 'Required. A unique identifier for the mapped resource.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Resource name of the User data mapping, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}/userDataMappings/{user_data_mapping_id}`.',
      }),
    ),
    resourceAttributes: Type.Optional(
      Type.Array(AttributeSchema, {
        description:
          'Attributes of the resource. Only explicitly set attributes are displayed here. Attribute definitions with defaults set implicitly apply to these User data mappings. Attributes listed here must be single valued, that is, exactly one value is specified for the field "values" in each Attribute.',
      }),
    ),
    userId: Type.Optional(
      Type.String({ description: "Required. User's UUID provided by the client." }),
    ),
  },
  { ref: 'UserDataMapping', description: 'Maps a resource to the associated user and Attributes.' },
)

export type UserDataMapping = Static<typeof UserDataMappingSchema>

export const ListUserDataMappingsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    userDataMappings: Type.Optional(
      Type.Array(UserDataMappingSchema, {
        description:
          'The returned User data mappings. The maximum number of User data mappings returned is determined by the value of page_size in the ListUserDataMappingsRequest.',
      }),
    ),
  },
  { ref: 'ListUserDataMappingsResponse' },
)

export type ListUserDataMappingsResponse = Static<typeof ListUserDataMappingsResponseSchema>

export const ProgressCounterSchema = Type.Object(
  {
    failure: Type.Optional(
      Type.String({ description: 'The number of units that failed in the operation.' }),
    ),
    pending: Type.Optional(
      Type.String({ description: 'The number of units that are pending in the operation.' }),
    ),
    success: Type.Optional(
      Type.String({ description: 'The number of units that succeeded in the operation.' }),
    ),
  },
  {
    ref: 'ProgressCounter',
    description: "ProgressCounter provides counters to describe an operation's progress.",
  },
)

export type ProgressCounter = Static<typeof ProgressCounterSchema>

export const OperationMetadataSchema = Type.Object(
  {
    apiMethodName: Type.Optional(
      Type.String({ description: 'The name of the API method that initiated the operation.' }),
    ),
    cancelRequested: Type.Optional(
      Type.Boolean({ description: 'Specifies if cancellation was requested for the operation.' }),
    ),
    counter: Type.Optional(ProgressCounterSchema),
    createTime: Type.Optional(
      Type.String({ description: 'The time at which the operation was created by the API.' }),
    ),
    endTime: Type.Optional(
      Type.String({ description: 'The time at which execution was completed.' }),
    ),
    logsUrl: Type.Optional(
      Type.String({
        description:
          'A link to audit and error logs in the log viewer. Error logs are generated only by some operations, listed at [Viewing error logs in Cloud Logging](https://cloud.google.com/healthcare/docs/how-tos/logging).',
      }),
    ),
  },
  {
    ref: 'OperationMetadata',
    description:
      "OperationMetadata provides information about the operation execution. Returned in the long-running operation's metadata field.",
  },
)

export type OperationMetadata = Static<typeof OperationMetadataSchema>

export const PolicySchema = Type.Object(
  {
    auditConfigs: Type.Optional(
      Type.Array(AuditConfigSchema, {
        description: 'Specifies cloud audit logging configuration for this policy.',
      }),
    ),
    bindings: Type.Optional(
      Type.Array(BindingSchema, {
        description:
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
      }),
    ),
    version: Type.Optional(
      Type.Integer({
        description:
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      }),
    ),
  },
  {
    ref: 'Policy',
    description:
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  },
)

export type Policy = Static<typeof PolicySchema>

export const QueryAccessibleDataRequestSchema = Type.Object(
  {
    gcsDestination: Type.Optional(GoogleCloudHealthcareV1beta1ConsentGcsDestinationSchema),
    requestAttributes: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'The values of request attributes associated with this access request.',
      }),
    ),
    resourceAttributes: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. The values of resource attributes associated with the type of resources being requested. If no values are specified, then all resource types are included in the output.',
      }),
    ),
  },
  {
    ref: 'QueryAccessibleDataRequest',
    description:
      'Queries all data_ids that are consented for a given use in the given consent store and writes them to a specified destination. The returned Operation includes a progress counter for the number of User data mappings processed. Errors are logged to Cloud Logging (see [Viewing error logs in Cloud Logging] (https://cloud.google.com/healthcare/docs/how-tos/logging) and [QueryAccessibleData] for a sample log entry).',
  },
)

export type QueryAccessibleDataRequest = Static<typeof QueryAccessibleDataRequestSchema>

export const QueryAccessibleDataResponseSchema = Type.Object(
  {
    gcsUris: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of files, each of which contains a list of data_id(s) that are consented for a specified use in the request.',
      }),
    ),
  },
  {
    ref: 'QueryAccessibleDataResponse',
    description:
      'Response for successful QueryAccessibleData operations. This structure is included in the response upon operation completion.',
  },
)

export type QueryAccessibleDataResponse = Static<typeof QueryAccessibleDataResponseSchema>

export const RejectConsentRequestSchema = Type.Object(
  {
    consentArtifact: Type.Optional(
      Type.String({
        description:
          "Optional. The resource name of the Consent artifact that contains documentation of the user's rejection of the draft Consent, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}/consentArtifacts/{consent_artifact_id}`. If the draft Consent had a Consent artifact, this Consent artifact overwrites it.",
      }),
    ),
  },
  {
    ref: 'RejectConsentRequest',
    description:
      'Rejects the latest revision of the specified Consent by committing a new revision with `state` updated to `REJECTED`. If the latest revision of the given Consent is in the `REJECTED` state, no new revision is committed.',
  },
)

export type RejectConsentRequest = Static<typeof RejectConsentRequestSchema>

export const RevokeConsentRequestSchema = Type.Object(
  {
    consentArtifact: Type.Optional(
      Type.String({
        description:
          "Optional. The resource name of the Consent artifact that contains proof of the user's revocation of the Consent, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}/consentArtifacts/{consent_artifact_id}`.",
      }),
    ),
  },
  {
    ref: 'RevokeConsentRequest',
    description:
      'Revokes the latest revision of the specified Consent by committing a new revision with `state` updated to `REVOKED`. If the latest revision of the given Consent is in the `REVOKED` state, no new revision is committed.',
  },
)

export type RevokeConsentRequest = Static<typeof RevokeConsentRequestSchema>

export const SearchResourcesRequestSchema = Type.Object(
  {
    resourceType: Type.Optional(
      Type.String({
        description:
          'The FHIR resource type to search, such as Patient or Observation. For a complete list, see the FHIR Resource Index ([DSTU2](https://hl7.org/implement/standards/fhir/DSTU2/resourcelist.html), [STU3](https://hl7.org/implement/standards/fhir/STU3/resourcelist.html), [R4](https://hl7.org/implement/standards/fhir/R4/resourcelist.html)).',
      }),
    ),
  },
  {
    ref: 'SearchResourcesRequest',
    description: 'Request to search the resources in the specified FHIR store.',
  },
)

export type SearchResourcesRequest = Static<typeof SearchResourcesRequestSchema>

export const SetIamPolicyRequestSchema = Type.Object(
  {
    policy: Type.Optional(PolicySchema),
    updateMask: Type.Optional(
      Type.String({
        description:
          'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
      }),
    ),
  },
  { ref: 'SetIamPolicyRequest', description: 'Request message for `SetIamPolicy` method.' },
)

export type SetIamPolicyRequest = Static<typeof SetIamPolicyRequestSchema>

export const TestIamPermissionsRequestSchema = Type.Object(
  {
    permissions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
      }),
    ),
  },
  {
    ref: 'TestIamPermissionsRequest',
    description: 'Request message for `TestIamPermissions` method.',
  },
)

export type TestIamPermissionsRequest = Static<typeof TestIamPermissionsRequestSchema>

export const TestIamPermissionsResponseSchema = Type.Object(
  {
    permissions: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
      }),
    ),
  },
  {
    ref: 'TestIamPermissionsResponse',
    description: 'Response message for `TestIamPermissions` method.',
  },
)

export type TestIamPermissionsResponse = Static<typeof TestIamPermissionsResponseSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
