import { t } from 'elysia'

export const ImageConfigSchema = t.Object(
  {
    additionalInfoTypes: t.Optional(
      t.Array(t.String(), {
        description:
          'Additional InfoTypes to redact in the images in addition to those used by `text_redaction_mode`. Can only be used when `text_redaction_mode` is set to `REDACT_SENSITIVE_TEXT`, `REDACT_SENSITIVE_TEXT_CLEAN_DESCRIPTORS` or `TEXT_REDACTION_MODE_UNSPECIFIED`.',
      }),
    ),
    excludeInfoTypes: t.Optional(
      t.Array(t.String(), {
        description:
          'InfoTypes to skip redacting, overriding those used by `text_redaction_mode`. Can only be used when `text_redaction_mode` is set to `REDACT_SENSITIVE_TEXT` or `REDACT_SENSITIVE_TEXT_CLEAN_DESCRIPTORS`.',
      }),
    ),
    textRedactionMode: t.Optional(
      t.UnionEnum(
        [
          'TEXT_REDACTION_MODE_UNSPECIFIED',
          'REDACT_ALL_TEXT',
          'REDACT_SENSITIVE_TEXT',
          'REDACT_NO_TEXT',
          'REDACT_SENSITIVE_TEXT_CLEAN_DESCRIPTORS',
        ],
        { description: 'Determines how to redact text from image.', default: undefined },
      ),
    ),
  },
  { description: 'Specifies how to handle de-identification of image pixels.' },
)

export const CleanTextTagSchema = t.Object(
  {},
  {
    description:
      'Inspect text and transform sensitive text. Configurable using `TextConfig`. Supported [Value Representations] (http://dicom.nema.org/medical/dicom/2018e/output/chtml/part05/sect_6.2.html#table_6.2-1): AE, LO, LT, PN, SH, ST, UC, UT, DA, DT, AS',
  },
)

export const DeleteTagSchema = t.Object({}, { description: 'Delete tag.' })

export const KeepTagSchema = t.Object({}, { description: 'Keep tag unchanged.' })

export const RecurseTagSchema = t.Object(
  {},
  {
    description:
      'Recursively apply DICOM de-id to tags nested in a sequence. Supported [Value Representation] (http://dicom.nema.org/medical/dicom/2018e/output/chtml/part05/sect_6.2.html#table_6.2-1): SQ',
  },
)

export const RegenUidTagSchema = t.Object(
  {},
  {
    description:
      'Replace UID with a new generated UID. Supported [Value Representation] (http://dicom.nema.org/medical/dicom/2018e/output/chtml/part05/sect_6.2.html#table_6.2-1): UI',
  },
)

export const RemoveTagSchema = t.Object({}, { description: 'Replace with empty tag.' })

export const ResetTagSchema = t.Object({}, { description: 'Reset tag to a placeholder value.' })

export const ActionSchema = t.Object(
  {
    cleanImageTag: t.Optional(ImageConfigSchema),
    cleanTextTag: t.Optional(CleanTextTagSchema),
    deleteTag: t.Optional(DeleteTagSchema),
    keepTag: t.Optional(KeepTagSchema),
    queries: t.Optional(
      t.Array(t.String(), {
        description:
          'Select all tags with the listed tag IDs, names, or Value Representations (VRs). Examples: ID: "00100010" Keyword: "PatientName" VR: "PN"',
      }),
    ),
    recurseTag: t.Optional(RecurseTagSchema),
    regenUidTag: t.Optional(RegenUidTagSchema),
    removeTag: t.Optional(RemoveTagSchema),
    resetTag: t.Optional(ResetTagSchema),
  },
  { description: 'Specifies a selection of tags and an `Action` to apply to each one.' },
)

export const ActivateConsentRequestSchema = t.Object(
  {
    consentArtifact: t.Optional(
      t.String({
        description:
          "Required. The resource name of the Consent artifact that contains documentation of the user's consent, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}/consentArtifacts/{consent_artifact_id}`. If the draft Consent had a Consent artifact, this Consent artifact overwrites it.",
      }),
    ),
    expireTime: t.Optional(
      t.String({ description: 'Timestamp in UTC of when this Consent is considered expired.' }),
    ),
    ttl: t.Optional(
      t.String({
        description: 'The time to live for this Consent from when it is marked as active.',
      }),
    ),
  },
  {
    description:
      'Activates the latest revision of the specified Consent by committing a new revision with `state` updated to `ACTIVE`. If the latest revision of the given Consent is in the `ACTIVE` state, no new revision is committed. A FAILED_PRECONDITION error occurs if the latest revision of the given consent is in the `REJECTED` or `REVOKED` state.',
  },
)

export const AnalyzeEntitiesRequestSchema = t.Object(
  {
    documentContent: t.Optional(
      t.String({ description: 'document_content is a document to be annotated.' }),
    ),
    licensedVocabularies: t.Optional(
      t.Array(
        t.UnionEnum(['LICENSED_VOCABULARY_UNSPECIFIED', 'ICD10CM', 'SNOMEDCT_US'], {
          default: undefined,
        }),
        {
          description:
            'A list of licensed vocabularies to use in the request, in addition to the default unlicensed vocabularies.',
        },
      ),
    ),
  },
  { description: 'The request to analyze healthcare entities in a document.' },
)

export const EntitySchema = t.Object(
  {
    entityId: t.Optional(
      t.String({
        description:
          'entity_id is a first class field entity_id uniquely identifies this concept and its meta-vocabulary. For example, "UMLS/C0000970".',
      }),
    ),
    preferredTerm: t.Optional(
      t.String({
        description:
          'preferred_term is the preferred term for this concept. For example, "Acetaminophen". For ad hoc entities formed by normalization, this is the most popular unnormalized string.',
      }),
    ),
    vocabularyCodes: t.Optional(
      t.Array(t.String(), {
        description:
          'Vocabulary codes are first-class fields and differentiated from the concept unique identifier (entity_id). vocabulary_codes contains the representation of this concept in particular vocabularies, such as ICD-10, SNOMED-CT and RxNORM. These are prefixed by the name of the vocabulary, followed by the unique code within that vocabulary. For example, "RXNORM/A10334543".',
      }),
    ),
  },
  { description: 'The candidate entities that an entity mention could link to.' },
)

export const FeatureSchema = t.Object(
  {
    confidence: t.Optional(
      t.Number({
        format: 'double',
        description: "The model's confidence in this feature annotation. A number between 0 and 1.",
      }),
    ),
    value: t.Optional(
      t.String({
        description:
          'The value of this feature annotation. Its range depends on the type of the feature.',
      }),
    ),
  },
  { description: 'A feature of an entity mention.' },
)

export const LinkedEntitySchema = t.Object(
  {
    entityId: t.Optional(
      t.String({
        description:
          'entity_id is a concept unique identifier. These are prefixed by a string that identifies the entity coding system, followed by the unique identifier within that system. For example, "UMLS/C0000970". This also supports ad hoc entities, which are formed by normalizing entity mention content.',
      }),
    ),
  },
  {
    description:
      'EntityMentions can be linked to multiple entities using a LinkedEntity message lets us add other fields, e.g. confidence.',
  },
)

export const TextSpanSchema = t.Object(
  {
    beginOffset: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The unicode codepoint index of the beginning of this span.',
      }),
    ),
    content: t.Optional(t.String({ description: 'The original text contained in this span.' })),
  },
  { description: 'A span of text in the provided document.' },
)

export const EntityMentionSchema = t.Object(
  {
    certaintyAssessment: t.Optional(FeatureSchema),
    confidence: t.Optional(
      t.Number({
        format: 'double',
        description:
          "The model's confidence in this entity mention annotation. A number between 0 and 1.",
      }),
    ),
    linkedEntities: t.Optional(
      t.Array(LinkedEntitySchema, {
        description:
          'linked_entities are candidate ontological concepts that this entity mention may refer to. They are sorted by decreasing confidence.',
      }),
    ),
    mentionId: t.Optional(
      t.String({
        description: 'mention_id uniquely identifies each entity mention in a single response.',
      }),
    ),
    subject: t.Optional(FeatureSchema),
    temporalAssessment: t.Optional(FeatureSchema),
    text: t.Optional(TextSpanSchema),
    type: t.Optional(
      t.String({
        description:
          'The semantic type of the entity: UNKNOWN_ENTITY_TYPE, ALONE, ANATOMICAL_STRUCTURE, ASSISTED_LIVING, BF_RESULT, BM_RESULT, BM_UNIT, BM_VALUE, BODY_FUNCTION, BODY_MEASUREMENT, COMPLIANT, DOESNOT_FOLLOWUP, FAMILY, FOLLOWSUP, LABORATORY_DATA, LAB_RESULT, LAB_UNIT, LAB_VALUE, MEDICAL_DEVICE, MEDICINE, MED_DOSE, MED_DURATION, MED_FORM, MED_FREQUENCY, MED_ROUTE, MED_STATUS, MED_STRENGTH, MED_TOTALDOSE, MED_UNIT, NON_COMPLIANT, OTHER_LIVINGSTATUS, PROBLEM, PROCEDURE, PROCEDURE_RESULT, PROC_METHOD, REASON_FOR_NONCOMPLIANCE, SEVERITY, SUBSTANCE_ABUSE, UNCLEAR_FOLLOWUP.',
      }),
    ),
  },
  { description: 'An entity mention in the document.' },
)

export const EntityMentionRelationshipSchema = t.Object(
  {
    confidence: t.Optional(
      t.Number({
        format: 'double',
        description: "The model's confidence in this annotation. A number between 0 and 1.",
      }),
    ),
    objectId: t.Optional(
      t.String({ description: 'object_id is the id of the object entity mention.' }),
    ),
    subjectId: t.Optional(
      t.String({ description: 'subject_id is the id of the subject entity mention.' }),
    ),
  },
  { description: 'Defines directed relationship from one entity mention to another.' },
)

export const AnalyzeEntitiesResponseSchema = t.Object(
  {
    entities: t.Optional(
      t.Array(EntitySchema, {
        description:
          'The union of all the candidate entities that the entity_mentions in this response could link to. These are UMLS concepts or normalized mention content.',
      }),
    ),
    entityMentions: t.Optional(
      t.Array(EntityMentionSchema, {
        description:
          'entity_mentions contains all the annotated medical entities that were mentioned in the provided document.',
      }),
    ),
    relationships: t.Optional(
      t.Array(EntityMentionRelationshipSchema, {
        description:
          'relationships contains all the binary relationships that were identified between entity mentions within the provided document.',
      }),
    ),
  },
  { description: 'Includes recognized entity mentions and relationships between them.' },
)

export const CloudHealthcareSourceSchema = t.Object(
  { name: t.Optional(t.String({ description: 'Full path of a Cloud Healthcare API resource.' })) },
  { description: 'Cloud Healthcare API resource.' },
)

export const AnnotationSourceSchema = t.Object(
  { cloudHealthcareSource: t.Optional(CloudHealthcareSourceSchema) },
  { description: 'AnnotationSource holds the source information of the annotation.' },
)

export const VertexSchema = t.Object(
  {
    x: t.Optional(t.Number({ format: 'float', description: 'X coordinate.' })),
    y: t.Optional(t.Number({ format: 'float', description: 'Y coordinate.' })),
  },
  { description: 'A 2D coordinate in an image. The origin is the top-left.' },
)

export const BoundingPolySchema = t.Object(
  {
    label: t.Optional(t.String({ description: 'A description of this polygon.' })),
    vertices: t.Optional(
      t.Array(VertexSchema, { description: 'List of the vertices of this polygon.' }),
    ),
  },
  { description: 'A bounding polygon for the detected image annotation.' },
)

export const ImageAnnotationSchema = t.Object(
  {
    boundingPolys: t.Optional(
      t.Array(BoundingPolySchema, {
        description: 'The list of polygons outlining the sensitive regions in the image.',
      }),
    ),
    frameIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          '0-based index of the image frame. For example, an image frame in a DICOM instance.',
      }),
    ),
  },
  { description: 'Image annotation.' },
)

export const ResourceAnnotationSchema = t.Object(
  { label: t.Optional(t.String({ description: 'A description of the annotation record.' })) },
  { description: 'Resource level annotation.' },
)

export const FindingSchema = t.Object({
  end: t.Optional(
    t.String({ description: 'Zero-based ending index of the found text, exclusively.' }),
  ),
  infoType: t.Optional(
    t.String({
      description:
        'The type of information stored in this text range. For example, HumanName, BirthDate, or Address.',
    }),
  ),
  quote: t.Optional(
    t.String({
      description:
        'The snippet of the sensitive text. This field is only populated during deidentification if `store_quote` is set to true in DeidentifyConfig.',
    }),
  ),
  start: t.Optional(
    t.String({ description: 'Zero-based starting index of the found text, inclusively.' }),
  ),
})

export const DetailSchema = t.Object(
  { findings: t.Optional(t.Array(FindingSchema)) },
  { description: 'Contains multiple sensitive information findings for each resource slice.' },
)

export const SensitiveTextAnnotationSchema = t.Object(
  {
    details: t.Optional(
      t.Record(t.String(), DetailSchema, {
        description:
          'Maps from a resource slice. For example, FHIR resource field path to a set of sensitive text findings. For example, Appointment.Narrative text1 --> {findings_1, findings_2, findings_3}',
      }),
    ),
  },
  { description: 'A TextAnnotation specifies a text range that includes sensitive information.' },
)

export const AnnotationSchema = t.Object(
  {
    annotationSource: t.Optional(AnnotationSourceSchema),
    customData: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Additional information for this annotation record, such as annotator and verifier information or study campaign.',
      }),
    ),
    imageAnnotation: t.Optional(ImageAnnotationSchema),
    name: t.Optional(
      t.String({
        description:
          'Resource name of the Annotation, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/annotationStores/{annotation_store_id}/annotations/{annotation_id}`.',
      }),
    ),
    resourceAnnotation: t.Optional(ResourceAnnotationSchema),
    textAnnotation: t.Optional(SensitiveTextAnnotationSchema),
  },
  { description: 'An annotation record.' },
)

export const AnnotationConfigSchema = t.Object(
  {
    annotationStoreName: t.Optional(
      t.String({
        description:
          'The name of the annotation store, in the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/annotationStores/{annotation_store_id}`). * The destination annotation store must be in the same project as the source data. De-identifying data across multiple projects is not supported. * The destination annotation store must exist when using DeidentifyDicomStore or DeidentifyFhirStore. DeidentifyDataset automatically creates the destination annotation store.',
      }),
    ),
    storeQuote: t.Optional(
      t.Boolean({
        description:
          'If set to true, the sensitive texts are included in SensitiveTextAnnotation of Annotation.',
      }),
    ),
  },
  { description: 'Specifies how to store annotations during de-identification operation.' },
)

export const AnnotationStoreSchema = t.Object(
  {
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Optional. User-supplied key-value pairs used to organize Annotation stores. Label keys must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: \\p{Ll}\\p{Lo}{0,62} Label values must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} No more than 64 labels can be associated with a given store.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Resource name of the Annotation store, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/annotationStores/{annotation_store_id}`.',
      }),
    ),
  },
  {
    description:
      'An Annotation store that can store annotation resources such as labels and tags for text, image and audio.',
  },
)

export const ArchiveUserDataMappingRequestSchema = t.Object(
  {},
  { description: 'Archives the specified User data mapping.' },
)

export const ArchiveUserDataMappingResponseSchema = t.Object(
  {},
  { description: 'Archives the specified User data mapping.' },
)

export const AttributeSchema = t.Object(
  {
    attributeDefinitionId: t.Optional(
      t.String({ description: 'Indicates the name of an attribute defined in the consent store.' }),
    ),
    values: t.Optional(
      t.Array(t.String(), {
        description:
          'The value of the attribute. Must be an acceptable value as defined in the consent store. For example, if the consent store defines "data type" with acceptable values "questionnaire" and "step-count", when the attribute name is data type, this field must contain one of those values.',
      }),
    ),
  },
  {
    description:
      'An attribute value for a Consent or User data mapping. Each Attribute must have a corresponding AttributeDefinition in the consent store that defines the default and allowed values.',
  },
)

export const AttributeDefinitionSchema = t.Object(
  {
    allowedValues: t.Optional(
      t.Array(t.String(), {
        description:
          'Required. Possible values for the attribute. The number of allowed values must not exceed 500. An empty list is invalid. The list can only be expanded after creation.',
      }),
    ),
    category: t.Optional(
      t.UnionEnum(['CATEGORY_UNSPECIFIED', 'RESOURCE', 'REQUEST'], {
        description:
          'Required. The category of the attribute. The value of this field cannot be changed after creation.',
        default: undefined,
      }),
    ),
    consentDefaultValues: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. Default values of the attribute in Consents. If no default values are specified, it defaults to an empty value.',
      }),
    ),
    dataMappingDefaultValue: t.Optional(
      t.String({
        description:
          'Optional. Default value of the attribute in User data mappings. If no default value is specified, it defaults to an empty value. This field is only applicable to attributes of the category `RESOURCE`.',
      }),
    ),
    description: t.Optional(t.String({ description: 'Optional. A description of the attribute.' })),
    name: t.Optional(
      t.String({
        description:
          'Resource name of the Attribute definition, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}/attributeDefinitions/{attribute_definition_id}`. Cannot be changed after creation.',
      }),
    ),
  },
  { description: 'A client-defined consent attribute.' },
)

export const AuditLogConfigSchema = t.Object(
  {
    exemptedMembers: t.Optional(
      t.Array(t.String(), {
        description:
          'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
      }),
    ),
    logType: t.Optional(
      t.UnionEnum(['LOG_TYPE_UNSPECIFIED', 'ADMIN_READ', 'DATA_WRITE', 'DATA_READ'], {
        description: 'The log type that this config enables.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
  },
)

export const AuditConfigSchema = t.Object(
  {
    auditLogConfigs: t.Optional(
      t.Array(AuditLogConfigSchema, {
        description: 'The configuration for logging of each type of permission.',
      }),
    ),
    service: t.Optional(
      t.String({
        description:
          'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
      }),
    ),
  },
  {
    description:
      'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
  },
)

export const SegmentSchema = t.Object(
  {
    fields: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'A mapping from the positional location to the value. The key string uses zero-based indexes separated by dots to identify Fields, components and sub-components. A bracket notation is also used to identify different instances of a repeated field. Regex for key: (\\d+)(\\[\\d+\\])?(.\\d+)?(.\\d+)? Examples of (key, value) pairs: * (0.1, "hemoglobin") denotes that the first component of Field 0 has the value "hemoglobin". * (1.1.2, "CBC") denotes that the second sub-component of the first component of Field 1 has the value "CBC". * (1[0].1, "HbA1c") denotes that the first component of the first Instance of Field 1, which is repeated, has the value "HbA1c".',
      }),
    ),
    segmentId: t.Optional(
      t.String({
        description: 'A string that indicates the type of segment. For example, EVN or PID.',
      }),
    ),
    setId: t.Optional(
      t.String({
        description:
          "Set ID for segments that can be in a set. This can be empty if it's missing or isn't applicable.",
      }),
    ),
  },
  { description: 'A segment in a structured format.' },
)

export const ParsedDataSchema = t.Object(
  { segments: t.Optional(t.Array(SegmentSchema)) },
  { description: 'The content of an HL7v2 message in a structured format.' },
)

export const PatientIdSchema = t.Object(
  {
    type: t.Optional(t.String({ description: 'ID type. For example, MRN or NHS.' })),
    value: t.Optional(t.String({ description: "The patient's unique identifier." })),
  },
  { description: 'A patient identifier and associated type.' },
)

export const SchematizedDataSchema = t.Object(
  {
    data: t.Optional(t.String({ description: 'JSON output of the parser.' })),
    error: t.Optional(t.String({ description: 'The error output of the parser.' })),
  },
  {
    description: 'The content of an HL7v2 message in a structured format as specified by a schema.',
  },
)

export const MessageSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The datetime when the message was created. Set by the server.',
        readOnly: true,
      }),
    ),
    data: t.Optional(t.String({ format: 'byte', description: 'Raw message bytes.' })),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'User-supplied key-value pairs used to organize HL7v2 stores. Label keys must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: \\p{Ll}\\p{Lo}{0,62} Label values are optional, must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} No more than 64 labels can be associated with a given store.',
      }),
    ),
    messageType: t.Optional(
      t.String({ description: 'The message type for this message. MSH-9.1.' }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Resource name of the Message, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/hl7V2Stores/{hl7_v2_store_id}/messages/{message_id}`. Assigned by the server.',
      }),
    ),
    parsedData: t.ReadonlyOptional(ParsedDataSchema),
    patientIds: t.Optional(
      t.Array(PatientIdSchema, {
        description:
          'All patient IDs listed in the PID-2, PID-3, and PID-4 segments of this message.',
      }),
    ),
    schematizedData: t.Optional(SchematizedDataSchema),
    sendFacility: t.Optional(
      t.String({ description: 'The hospital that this message came from. MSH-4.' }),
    ),
    sendTime: t.Optional(
      t.String({ description: 'The datetime the sending application sent this message. MSH-7.' }),
    ),
  },
  {
    description:
      'A complete HL7v2 message. See [Introduction to HL7 Standards] (https://www.hl7.org/implement/standards/index.cfm?ref=common) for details on the standard.',
  },
)

export const BatchGetMessagesResponseSchema = t.Object(
  {
    messages: t.Optional(
      t.Array(MessageSchema, {
        description: 'The returned Messages. See `MessageView` for populated fields.',
      }),
    ),
  },
  { description: 'Gets multiple messages in a specified HL7v2 store.' },
)

export const ExprSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
      }),
    ),
    expression: t.Optional(
      t.String({
        description:
          'Textual representation of an expression in Common Expression Language syntax.',
      }),
    ),
    location: t.Optional(
      t.String({
        description:
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
      }),
    ),
    title: t.Optional(
      t.String({
        description:
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
      }),
    ),
  },
  {
    description:
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  },
)

export const BindingSchema = t.Object(
  {
    condition: t.Optional(ExprSchema),
    members: t.Optional(
      t.Array(t.String(), {
        description:
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
      }),
    ),
    role: t.Optional(
      t.String({
        description:
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
      }),
    ),
  },
  { description: 'Associates `members`, or principals, with a `role`.' },
)

export const CancelOperationRequestSchema = t.Object(
  {},
  { description: 'The request message for Operations.CancelOperation.' },
)

export const CharacterMaskConfigSchema = t.Object(
  {
    maskingCharacter: t.Optional(
      t.String({
        description: 'Character to mask the sensitive values. If not supplied, defaults to "*".',
      }),
    ),
  },
  { description: 'Mask a string by replacing its characters with a fixed character.' },
)

export const CharacterMaskFieldSchema = t.Object(
  {},
  {
    description:
      'Replace field value with masking character. Supported [types](https://www.hl7.org/fhir/datatypes.html): Code, Decimal, HumanName, Id, LanguageCode, Markdown, Oid, String, Uri, Uuid, Xhtml',
  },
)

export const ConsentListSchema = t.Object(
  {
    consents: t.Optional(
      t.Array(t.String(), {
        description:
          'The resource names of the Consents to evaluate against, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}/consents/{consent_id}`.',
      }),
    ),
  },
  { description: 'List of resource names of Consent resources.' },
)

export const CheckDataAccessRequestSchema = t.Object(
  {
    consentList: t.Optional(ConsentListSchema),
    dataId: t.Optional(
      t.String({
        description:
          'Required. The unique identifier of the resource to check access for. This identifier must correspond to a User data mapping in the given consent store.',
      }),
    ),
    requestAttributes: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'The values of request attributes associated with this access request.',
      }),
    ),
    responseView: t.Optional(
      t.UnionEnum(['RESPONSE_VIEW_UNSPECIFIED', 'BASIC', 'FULL'], {
        description:
          'Optional. The view for CheckDataAccessResponse. If unspecified, defaults to `BASIC` and returns `consented` as `TRUE` or `FALSE`.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Checks if a particular data_id of a User data mapping in the given consent store is consented for a given use.',
  },
)

export const ConsentEvaluationSchema = t.Object(
  {
    evaluationResult: t.Optional(
      t.UnionEnum(
        [
          'EVALUATION_RESULT_UNSPECIFIED',
          'NOT_APPLICABLE',
          'NO_MATCHING_POLICY',
          'NO_SATISFIED_POLICY',
          'HAS_SATISFIED_POLICY',
        ],
        { description: 'The evaluation result.', default: undefined },
      ),
    ),
  },
  { description: 'The detailed evaluation of a particular Consent.' },
)

export const CheckDataAccessResponseSchema = t.Object(
  {
    consentDetails: t.Optional(
      t.Record(t.String(), ConsentEvaluationSchema, {
        description: 'The resource names of all evaluated Consents mapped to their evaluation.',
      }),
    ),
    consented: t.Optional(
      t.Boolean({ description: 'Whether the requested resource is consented for the given use.' }),
    ),
  },
  {
    description:
      'Checks if a particular data_id of a User data mapping in the given consent store is consented for a given use.',
  },
)

export const CleanDescriptorsOptionSchema = t.Object(
  {},
  {
    description:
      'This option is based on the DICOM Standard\'s [Clean Descriptors Option](http://dicom.nema.org/medical/dicom/2018e/output/chtml/part15/sect_E.3.5.html), and the `CleanText` `Action` is applied to all the specified fields. When cleaning text, the process attempts to transform phrases matching any of the tags marked for removal (action codes D, Z, X, and U) in the [Basic Profile](http://dicom.nema.org/medical/dicom/2018e/output/chtml/part15/chapter_E.html). These contextual phrases are replaced with the token "[CTX]". This option uses an additional `InfoType` during inspection.',
  },
)

export const CleanTextFieldSchema = t.Object(
  {},
  {
    description:
      'Inspect text and transform sensitive text. Configure using `TextConfig`. Supported [types](https://www.hl7.org/fhir/datatypes.html): Code, Date, DateTime, Decimal, HumanName, Id, LanguageCode, Markdown, Oid, String, Uri, Uuid, Xhtml',
  },
)

export const ConfigureSearchRequestSchema = t.Object(
  {
    canonicalUrls: t.Optional(
      t.Array(t.String(), {
        description:
          'The canonical URLs of the search parameters that are intended to be used for the FHIR store. See https://www.hl7.org/fhir/references.html#canonical for explanation on FHIR canonical urls',
      }),
    ),
    validateOnly: t.Optional(
      t.Boolean({
        description:
          'If `validate_only` is set to true, the method will compile all the search parameters without actually setting the search config for the store and triggering the reindex.',
      }),
    ),
  },
  { description: 'Request to configure the search parameters for the specified FHIR store.' },
)

export const GoogleCloudHealthcareV1beta1ConsentPolicySchema = t.Object(
  {
    authorizationRule: t.Optional(ExprSchema),
    resourceAttributes: t.Optional(
      t.Array(AttributeSchema, {
        description:
          'The resources that this policy applies to. A resource is a match if it matches all the attributes listed here. If empty, this policy applies to all User data mappings for the given user.',
      }),
    ),
  },
  {
    description:
      "Represents a user's consent in terms of the resources that can be accessed and under what conditions.",
  },
)

export const ConsentSchema = t.Object(
  {
    consentArtifact: t.Optional(
      t.String({
        description:
          "Required. The resource name of the Consent artifact that contains proof of the end user's consent, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}/consentArtifacts/{consent_artifact_id}`.",
      }),
    ),
    expireTime: t.Optional(
      t.String({ description: 'Timestamp in UTC of when this Consent is considered expired.' }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Optional. User-supplied key-value pairs used to organize Consent resources. Metadata keys must: - be between 1 and 63 characters long - have a UTF-8 encoding of maximum 128 bytes - begin with a letter - consist of up to 63 characters including lowercase letters, numeric characters, underscores, and dashes Metadata values must be: - be between 1 and 63 characters long - have a UTF-8 encoding of maximum 128 bytes - consist of up to 63 characters including lowercase letters, numeric characters, underscores, and dashes No more than 64 metadata entries can be associated with a given consent.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Resource name of the Consent, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}/consents/{consent_id}`. Cannot be changed after creation.',
      }),
    ),
    policies: t.Optional(
      t.Array(GoogleCloudHealthcareV1beta1ConsentPolicySchema, {
        description:
          "Optional. Represents a user's consent in terms of the resources that can be accessed and under what conditions.",
      }),
    ),
    revisionCreateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The timestamp that the revision was created.',
        readOnly: true,
      }),
    ),
    revisionId: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. The revision ID of the Consent. The format is an 8-character hexadecimal string. Refer to a specific revision of a Consent by appending `@{revision_id}` to the Consent's resource name.",
        readOnly: true,
      }),
    ),
    state: t.Optional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'ACTIVE', 'ARCHIVED', 'REVOKED', 'DRAFT', 'REJECTED'], {
        description: 'Required. Indicates the current state of this Consent.',
        default: undefined,
      }),
    ),
    ttl: t.Optional(
      t.String({
        description: 'Input only. The time to live for this Consent from when it is created.',
      }),
    ),
    userId: t.Optional(t.String({ description: "Required. User's UUID provided by the client." })),
  },
  { description: "Represents a user's consent." },
)

export const ImageSchema = t.Object(
  {
    gcsUri: t.Optional(
      t.String({
        description:
          'Input only. Points to a Cloud Storage URI containing the consent artifact content. The URI must be in the following format: `gs://{bucket_id}/{object_id}`. The Cloud Healthcare API service account must have the `roles/storage.objectViewer` Cloud IAM role for this Cloud Storage location. The consent artifact content at this URI is copied to a Cloud Storage location managed by the Cloud Healthcare API. Responses to fetching requests return the consent artifact content in raw_bytes.',
      }),
    ),
    rawBytes: t.Optional(
      t.String({
        format: 'byte',
        description:
          'Consent artifact content represented as a stream of bytes. This field is populated when returned in GetConsentArtifact response, but not included in CreateConsentArtifact and ListConsentArtifact response.',
      }),
    ),
  },
  { description: 'Raw bytes representing consent artifact content.' },
)

export const SignatureSchema = t.Object(
  {
    image: t.Optional(ImageSchema),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          "Optional. Metadata associated with the user's signature. For example, the user's name or the user's title.",
      }),
    ),
    signatureTime: t.Optional(t.String({ description: 'Optional. Timestamp of the signature.' })),
    userId: t.Optional(t.String({ description: "Required. User's UUID provided by the client." })),
  },
  { description: 'User signature.' },
)

export const ConsentArtifactSchema = t.Object(
  {
    consentContentScreenshots: t.Optional(
      t.Array(ImageSchema, {
        description:
          "Optional. Screenshots, PDFs, or other binary information documenting the user's consent.",
      }),
    ),
    consentContentVersion: t.Optional(
      t.String({
        description:
          'Optional. An string indicating the version of the consent information shown to the user.',
      }),
    ),
    guardianSignature: t.Optional(SignatureSchema),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Optional. Metadata associated with the Consent artifact. For example, the consent locale or user agent version.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Resource name of the Consent artifact, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}/consentArtifacts/{consent_artifact_id}`. Cannot be changed after creation.',
      }),
    ),
    userId: t.Optional(t.String({ description: "Required. User's UUID provided by the client." })),
    userSignature: t.Optional(SignatureSchema),
    witnessSignature: t.Optional(SignatureSchema),
  },
  { description: "Documentation of a user's consent." },
)

export const ConsentStoreSchema = t.Object(
  {
    defaultConsentTtl: t.Optional(
      t.String({
        description:
          'Optional. Default time to live for Consents created in this store. Must be at least 24 hours. Updating this field will not affect the expiration time of existing consents.',
      }),
    ),
    enableConsentCreateOnUpdate: t.Optional(
      t.Boolean({
        description:
          'Optional. If `true`, UpdateConsent creates the Consent if it does not already exist. If unspecified, defaults to `false`.',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Optional. User-supplied key-value pairs used to organize consent stores. Label keys must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: \\p{Ll}\\p{Lo}{0,62}. Label values must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63}. No more than 64 labels can be associated with a given store. For more information: https://cloud.google.com/healthcare/docs/how-tos/labeling-resources',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Resource name of the consent store, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}`. Cannot be changed after creation.',
      }),
    ),
  },
  { description: 'Represents a consent store.' },
)

export const ContextualDeidConfigSchema = t.Object(
  {},
  {
    description:
      'The fields that aren\'t marked `Keep` or `CleanText` in the `BASIC` profile are collected into a contextual phrase list. For fields marked `CleanText`, the process attempts to transform phrases matching these contextual entries. These contextual phrases are replaced with the token "[CTX]". This feature uses an additional InfoType during inspection.',
  },
)

export const CreateMessageRequestSchema = t.Object(
  { message: t.Optional(MessageSchema) },
  { description: 'Creates a new message.' },
)

export const KmsWrappedCryptoKeySchema = t.Object(
  {
    cryptoKey: t.Optional(
      t.String({
        description:
          'Required. The resource name of the KMS CryptoKey to use for unwrapping. For example, `projects/{project_id}/locations/{location_id}/keyRings/{keyring}/cryptoKeys/{key}`.',
      }),
    ),
    wrappedKey: t.Optional(
      t.String({ format: 'byte', description: 'Required. The wrapped data crypto key.' }),
    ),
  },
  {
    description:
      "Include to use an existing data crypto key wrapped by KMS. The wrapped key must be a 128-, 192-, or 256-bit key. The key must grant the Cloud IAM permission `cloudkms.cryptoKeyVersions.useToDecrypt` to the project's Cloud Healthcare Service Agent service account. For more information, see [Creating a wrapped key] (https://cloud.google.com/dlp/docs/create-wrapped-key).",
  },
)

export const CryptoHashConfigSchema = t.Object(
  {
    cryptoKey: t.Optional(
      t.String({
        format: 'byte',
        description:
          'An AES 128/192/256 bit key. Causes the hash to be computed based on this key. A default key is generated for each Deidentify operation and is used when neither `crypto_key` nor `kms_wrapped` is specified. Must not be set if `kms_wrapped` is set.',
      }),
    ),
    kmsWrapped: t.Optional(KmsWrappedCryptoKeySchema),
  },
  {
    description:
      'Pseudonymization method that generates surrogates via cryptographic hashing. Uses SHA-256. Outputs a base64-encoded representation of the hashed output. For example, `L7k0BHmF1ha5U3NfGykjro4xWi1MPVQPjhMAZbSV9mM=`.',
  },
)

export const CryptoHashFieldSchema = t.Object(
  {},
  {
    description:
      'Replace field value with a hash of that value. Supported [types](https://www.hl7.org/fhir/datatypes.html): Code, Decimal, HumanName, Id, LanguageCode, Markdown, Oid, String, Uri, Uuid, Xhtml',
  },
)

export const DatasetSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'Resource name of the dataset, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}`.',
      }),
    ),
    timeZone: t.Optional(
      t.String({
        description:
          'The default timezone used by this dataset. Must be a either a valid IANA time zone name such as "America/New_York" or empty, which defaults to UTC. This is used for parsing times in resources, such as HL7 messages, where no explicit timezone is specified.',
      }),
    ),
  },
  {
    description:
      'A message representing a health dataset. A health dataset represents a collection of healthcare data pertaining to one or more patients. This may include multiple modalities of healthcare data, such as electronic medical records or medical imaging data.',
  },
)

export const DateShiftConfigSchema = t.Object(
  {
    cryptoKey: t.Optional(
      t.String({
        format: 'byte',
        description:
          'An AES 128/192/256 bit key. The date shift is computed based on this key and the patient ID. If the patient ID is empty for a DICOM resource, the date shift is computed based on this key and the study instance UID. If `crypto_key` is not set, then `kms_wrapped` is used to calculate the date shift. If neither is set, a default key is generated for each de-identify operation. Must not be set if `kms_wrapped` is set.',
      }),
    ),
    kmsWrapped: t.Optional(KmsWrappedCryptoKeySchema),
  },
  {
    description:
      'Shift a date forward or backward in time by a random amount which is consistent for a given patient and crypto key combination.',
  },
)

export const DateShiftFieldSchema = t.Object(
  {},
  {
    description:
      'Shift the date by a randomized number of days. See [date shifting](https://cloud.google.com/dlp/docs/concepts-date-shifting) for more information. Supported [types](https://www.hl7.org/fhir/datatypes.html): Date, DateTime',
  },
)

export const TagFilterListSchema = t.Object(
  {
    tags: t.Optional(
      t.Array(t.String(), {
        description:
          'Tags to be filtered. Tags must be DICOM Data Elements, File Meta Elements, or Directory Structuring Elements, as defined at: http://dicom.nema.org/medical/dicom/current/output/html/part06.html#table_6-1,. They may be provided by "Keyword" or "Tag". For example, "PatientID", "00100010".',
      }),
    ),
  },
  { description: 'List of tags to be filtered.' },
)

export const DicomConfigSchema = t.Object(
  {
    filterProfile: t.Optional(
      t.UnionEnum(
        [
          'TAG_FILTER_PROFILE_UNSPECIFIED',
          'MINIMAL_KEEP_LIST_PROFILE',
          'ATTRIBUTE_CONFIDENTIALITY_BASIC_PROFILE',
          'KEEP_ALL_PROFILE',
          'DEIDENTIFY_TAG_CONTENTS',
        ],
        {
          description: 'Tag filtering profile that determines which tags to keep/remove.',
          default: undefined,
        },
      ),
    ),
    keepList: t.Optional(TagFilterListSchema),
    removeList: t.Optional(TagFilterListSchema),
    skipIdRedaction: t.Optional(
      t.Boolean({
        description:
          'If true, skip replacing StudyInstanceUID, SeriesInstanceUID, SOPInstanceUID, and MediaStorageSOPInstanceUID and leave them untouched. The Cloud Healthcare API regenerates these UIDs by default based on the DICOM Standard\'s reasoning: "Whilst these UIDs cannot be mapped directly to an individual out of context, given access to the original images, or to a database of the original images containing the UIDs, it would be possible to recover the individual\'s identity." http://dicom.nema.org/medical/dicom/current/output/chtml/part15/sect_E.3.9.html',
      }),
    ),
  },
  { description: 'Specifies the parameters needed for de-identification of DICOM stores.' },
)

export const OptionsSchema = t.Object(
  {
    cleanDescriptors: t.Optional(CleanDescriptorsOptionSchema),
    cleanImage: t.Optional(ImageConfigSchema),
    primaryIds: t.Optional(
      t.UnionEnum(['PRIMARY_IDS_OPTION_UNSPECIFIED', 'KEEP', 'REGEN'], {
        description:
          'Set `Action` for [`StudyInstanceUID`, `SeriesInstanceUID`, `SOPInstanceUID`, and `MediaStorageSOPInstanceUID`](http://dicom.nema.org/medical/dicom/2018e/output/chtml/part06/chapter_6.html).',
        default: undefined,
      }),
    ),
  },
  { description: 'Specifies additional options to apply to the base profile.' },
)

export const DicomTagConfigSchema = t.Object(
  {
    actions: t.Optional(
      t.Array(ActionSchema, {
        description:
          'Specifies custom tag selections and `Actions` to apply to them. Overrides `options` and `profile`. Conflicting `Actions` are applied in the order given.',
      }),
    ),
    options: t.Optional(OptionsSchema),
    profileType: t.Optional(
      t.UnionEnum(
        [
          'PROFILE_TYPE_UNSPECIFIED',
          'MINIMAL_KEEP_LIST_PROFILE',
          'ATTRIBUTE_CONFIDENTIALITY_BASIC_PROFILE',
          'KEEP_ALL_PROFILE',
          'DEIDENTIFY_TAG_CONTENTS',
        ],
        { description: 'Base profile type for handling DICOM tags.', default: undefined },
      ),
    ),
  },
  { description: 'Specifies the parameters needed for the de-identification of DICOM stores.' },
)

export const FieldMetadataSchema = t.Object(
  {
    action: t.Optional(
      t.UnionEnum(
        ['ACTION_UNSPECIFIED', 'TRANSFORM', 'INSPECT_AND_TRANSFORM', 'DO_NOT_TRANSFORM'],
        { description: 'Deidentify action for one field.', default: undefined },
      ),
    ),
    paths: t.Optional(
      t.Array(t.String(), {
        description:
          'List of paths to FHIR fields to redact. Each path is a period-separated list where each component is either a field name or FHIR type name. All types begin with an upper case letter. For example, the resource field "Patient.Address.city", which uses a string type, can be matched by "Patient.Address.String". Path also supports partial matching. For example, "Patient.Address.city" can be matched by "Address.city" (Patient omitted). Partial matching and type matching can be combined. For example, "Patient.Address.city" can be matched by "Address.String". For "choice" types (those defined in the FHIR spec with the form: field[x]), use two separate components. For example, "deceasedAge.unit" is matched by "Deceased.Age.unit". Supported types are: AdministrativeGenderCode, Base64Binary, Boolean, Code, Date, DateTime, Decimal, HumanName, Id, Instant, Integer, LanguageCode, Markdown, Oid, PositiveInt, String, UnsignedInt, Uri, Uuid, Xhtml. The sub-type for HumanName(for example HumanName.given, HumanName.family) can be omitted.',
      }),
    ),
  },
  {
    description:
      'Specifies FHIR paths to match, and how to handle de-identification of matching fields.',
  },
)

export const FhirConfigSchema = t.Object(
  {
    defaultKeepExtensions: t.Optional(
      t.Boolean({
        description:
          "The behaviour for handling FHIR extensions that aren't otherwise specified for de-identification. If true, all extensions are preserved during de-identification by default. If false or unspecified, all extensions are removed during de-identification by default.",
      }),
    ),
    fieldMetadataList: t.Optional(
      t.Array(FieldMetadataSchema, {
        description:
          'Specifies FHIR paths to match and how to transform them. Any field that is not matched by a FieldMetadata is passed through to the output dataset unmodified. All extensions will be processed according to `default_keep_extensions`. If a field can be matched by more than one FieldMetadata, the first FieldMetadata.Action is applied.',
      }),
    ),
  },
  { description: 'Specifies how to handle de-identification of a FHIR store.' },
)

export const KeepFieldSchema = t.Object({}, { description: 'Keep field unchanged.' })

export const RemoveFieldSchema = t.Object({}, { description: 'Remove field.' })

export const GoogleCloudHealthcareV1beta1DeidentifyFieldMetadataSchema = t.Object(
  {
    characterMaskField: t.Optional(CharacterMaskFieldSchema),
    cleanTextField: t.Optional(CleanTextFieldSchema),
    cryptoHashField: t.Optional(CryptoHashFieldSchema),
    dateShiftField: t.Optional(DateShiftFieldSchema),
    keepField: t.Optional(KeepFieldSchema),
    paths: t.Optional(
      t.Array(t.String(), {
        description:
          'List of paths to FHIR fields to redact. Each path is a period-separated list where each component is either a field name or FHIR type name. All types begin with an upper case letter. For example, the resource field "Patient.Address.city", which uses a string type, can be matched by "Patient.Address.String". Path also supports partialkk matching. For example, "Patient.Address.city" can be matched by "Address.city" (Patient omitted). Partial matching and type matching can be combined, for example "Patient.Address.city" can be matched by "Address.String". For "choice" types (those defined in the FHIR spec with the form: field[x]), use two separate components. For example, "deceasedAge.unit" is matched by "Deceased.Age.unit". Supported [types](https://www.hl7.org/fhir/datatypes.html) are: AdministrativeGenderCode, Base64Binary, Boolean, Code, Date, DateTime, Decimal, HumanName, Id, Instant, Integer, LanguageCode, Markdown, Oid, PositiveInt, String, UnsignedInt, Uri, Uuid, Xhtml. The sub-type for HumanName (for example HumanName.given, HumanName.family) can be omitted.',
      }),
    ),
    removeField: t.Optional(RemoveFieldSchema),
  },
  {
    description:
      'Specifies the FHIR paths to match and how to handle the de-identification of matching fields.',
  },
)

export const KeepExtensionsConfigSchema = t.Object(
  {},
  {
    description:
      "The behaviour for handling FHIR extensions that aren't otherwise specified for de-identification. If provided, all extensions are preserved during de-identification by default. If unspecified, all extensions are removed during de-identification by default.",
  },
)

export const GoogleCloudHealthcareV1beta1DeidentifyOptionsSchema = t.Object(
  {
    characterMaskConfig: t.Optional(CharacterMaskConfigSchema),
    contextualDeid: t.Optional(ContextualDeidConfigSchema),
    cryptoHashConfig: t.Optional(CryptoHashConfigSchema),
    dateShiftConfig: t.Optional(DateShiftConfigSchema),
    keepExtensions: t.Optional(KeepExtensionsConfigSchema),
  },
  { description: 'Specifies additional options to apply to the base `profile`.' },
)

export const FhirFieldConfigSchema = t.Object(
  {
    fieldMetadataList: t.Optional(
      t.Array(GoogleCloudHealthcareV1beta1DeidentifyFieldMetadataSchema, {
        description:
          'Specifies FHIR paths to match and how to transform them. Any field that is not matched by a `FieldMetadata` is passed through to the output dataset unmodified. All extensions will be processed according to `keep_extensions`. If a field can be matched by more than one `FieldMetadata`, the first `FieldMetadata.Action` is applied. Overrides `options` and `profile`.',
      }),
    ),
    options: t.Optional(GoogleCloudHealthcareV1beta1DeidentifyOptionsSchema),
    profileType: t.Optional(
      t.UnionEnum(['PROFILE_TYPE_UNSPECIFIED', 'KEEP_ALL', 'BASIC', 'CLEAN_ALL'], {
        description: 'Base profile type for handling FHIR fields.',
        default: undefined,
      }),
    ),
  },
  { description: 'Specifies how to handle the de-identification of a FHIR store.' },
)

export const FhirOutputSchema = t.Object(
  {
    fhirStore: t.Optional(
      t.String({
        description:
          "Name of the output FHIR store, which must already exist. You must grant the healthcare.fhirResources.update permission on the destination store to your project's **Cloud Healthcare Service Agent** [service account](https://cloud.google.com/healthcare/docs/how-tos/permissions-healthcare-api-gcp-products#the_cloud_healthcare_service_agent). The destination store must set `enable_update_create` to true. The destination store must use FHIR version R4. Writing these resources will consume FHIR operations quota from the project containing the source data. De-identify operation metadata is only generated for DICOM de-identification operations.",
      }),
    ),
  },
  { description: 'Details about the FHIR store to write the output to.' },
)

export const DeidentifyOperationMetadataSchema = t.Object(
  { fhirOutput: t.Optional(FhirOutputSchema) },
  { description: 'Details about the work the de-identify operation performed.' },
)

export const RedactConfigSchema = t.Object(
  {},
  {
    description:
      'Define how to redact sensitive values. Default behaviour is erase. For example, "My name is Jane." becomes "My name is ."',
  },
)

export const ReplaceWithInfoTypeConfigSchema = t.Object(
  {},
  {
    description:
      'When using the INSPECT_AND_TRANSFORM action, each match is replaced with the name of the info_type. For example, "My name is Jane" becomes "My name is [PERSON_NAME]." The TRANSFORM action is equivalent to redacting.',
  },
)

export const InfoTypeTransformationSchema = t.Object(
  {
    characterMaskConfig: t.Optional(CharacterMaskConfigSchema),
    cryptoHashConfig: t.Optional(CryptoHashConfigSchema),
    dateShiftConfig: t.Optional(DateShiftConfigSchema),
    infoTypes: t.Optional(
      t.Array(t.String(), {
        description:
          '`InfoTypes` to apply this transformation to. If this is not specified, this transformation becomes the default transformation, and is used for any `info_type` that is not specified in another transformation.',
      }),
    ),
    redactConfig: t.Optional(RedactConfigSchema),
    replaceWithInfoTypeConfig: t.Optional(ReplaceWithInfoTypeConfigSchema),
  },
  { description: 'A transformation to apply to text that is identified as a specific info_type.' },
)

export const TextConfigSchema = t.Object(
  {
    additionalTransformations: t.Optional(
      t.Array(InfoTypeTransformationSchema, {
        description:
          'Additional transformations to apply to the detected data, overriding `profile`.',
      }),
    ),
    excludeInfoTypes: t.Optional(
      t.Array(t.String(), { description: 'InfoTypes to skip transforming, overriding `profile`.' }),
    ),
    profileType: t.Optional(
      t.UnionEnum(['PROFILE_TYPE_UNSPECIFIED', 'EMPTY', 'BASIC'], {
        description: 'Base profile type for text transformation.',
        default: undefined,
      }),
    ),
    transformations: t.Optional(
      t.Array(InfoTypeTransformationSchema, {
        description:
          'The transformations to apply to the detected data. Deprecated. Use `additional_transformations` instead.',
      }),
    ),
  },
  { description: 'Configures how to transform sensitive text `InfoTypes`.' },
)

export const DeidentifyConfigSchema = t.Object(
  {
    annotation: t.Optional(AnnotationConfigSchema),
    dicom: t.Optional(DicomConfigSchema),
    dicomTagConfig: t.Optional(DicomTagConfigSchema),
    fhir: t.Optional(FhirConfigSchema),
    fhirFieldConfig: t.Optional(FhirFieldConfigSchema),
    image: t.Optional(ImageConfigSchema),
    operationMetadata: t.Optional(DeidentifyOperationMetadataSchema),
    text: t.Optional(TextConfigSchema),
  },
  {
    description:
      'Configures de-id options specific to different types of content. Each submessage customizes the handling of an https://tools.ietf.org/html/rfc6838 media type or subtype. Configs are applied in a nested manner at runtime.',
  },
)

export const DeidentifiedStoreDestinationSchema = t.Object(
  {
    config: t.Optional(DeidentifyConfigSchema),
    store: t.Optional(
      t.String({
        description:
          'The full resource name of a Cloud Healthcare FHIR store, for example, `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/fhirStores/{fhir_store_id}`.',
      }),
    ),
  },
  { description: 'Contains configuration for streaming de-identified FHIR export.' },
)

export const DeidentifyDatasetRequestSchema = t.Object(
  {
    config: t.Optional(DeidentifyConfigSchema),
    destinationDataset: t.Optional(
      t.String({
        description:
          'The name of the dataset resource to create and write the redacted data to. * The destination dataset must not exist. * The destination dataset must be in the same location as the source dataset. De-identifying data across multiple locations is not supported.',
      }),
    ),
    gcsConfigUri: t.Optional(
      t.String({
        description:
          "Cloud Storage location to read the JSON cloud.healthcare.deidentify.DeidentifyConfig from, overriding the default config. Must be of the form `gs://{bucket_id}/path/to/object`. The Cloud Storage location must grant the Cloud IAM role `roles/storage.objectViewer` to the project's Cloud Healthcare Service Agent service account. Only one of `config` and `gcs_config_uri` can be specified.",
      }),
    ),
  },
  { description: 'Redacts identifying information from the specified dataset.' },
)

export const DicomFilterConfigSchema = t.Object(
  {
    resourcePathsGcsUri: t.Optional(
      t.String({
        description:
          'The Cloud Storage location of the filter configuration file. The `gcs_uri` must be in the format `gs://bucket/path/to/object`. The filter configuration file must contain a list of resource paths separated by newline characters (\\n or \\r\\n). Each resource path must be in the format "/studies/{studyUID}[/series/{seriesUID}[/instances/{instanceUID}]]" The Cloud Healthcare API service account must have the `roles/storage.objectViewer` Cloud IAM role for this Cloud Storage location.',
      }),
    ),
  },
  { description: 'Specifies the filter configuration for DICOM resources.' },
)

export const DeidentifyDicomStoreRequestSchema = t.Object(
  {
    config: t.Optional(DeidentifyConfigSchema),
    destinationStore: t.Optional(
      t.String({
        description:
          'The name of the DICOM store to create and write the redacted data to. For example, `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/dicomStores/{dicom_store_id}`. * The destination dataset must exist. * The source dataset and destination dataset must both reside in the same location. De-identifying data across multiple locations is not supported. * The destination DICOM store must not exist. * The caller must have the necessary permissions to create the destination DICOM store.',
      }),
    ),
    filterConfig: t.Optional(DicomFilterConfigSchema),
    gcsConfigUri: t.Optional(
      t.String({
        description:
          "Cloud Storage location to read the JSON cloud.healthcare.deidentify.DeidentifyConfig from, overriding the default config. Must be of the form `gs://{bucket_id}/path/to/object`. The Cloud Storage location must grant the Cloud IAM role `roles/storage.objectViewer` to the project's Cloud Healthcare Service Agent service account. Only one of `config` and `gcs_config_uri` can be specified.",
      }),
    ),
  },
  { description: 'Creates a new DICOM store with sensitive information de-identified.' },
)

export const ResourcesSchema = t.Object(
  {
    resources: t.Optional(
      t.Array(t.String(), { description: 'List of resources IDs. For example, "Patient/1234".' }),
    ),
  },
  { description: 'A list of FHIR resources.' },
)

export const FhirFilterSchema = t.Object(
  { resources: t.Optional(ResourcesSchema) },
  { description: 'Filter configuration.' },
)

export const DeidentifyFhirStoreRequestSchema = t.Object(
  {
    config: t.Optional(DeidentifyConfigSchema),
    destinationStore: t.Optional(
      t.String({
        description:
          'The name of the FHIR store to create and write the redacted data to. For example, `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/fhirStores/{fhir_store_id}`. * The destination dataset must exist. * The source dataset and destination dataset must both reside in the same location. De-identifying data across multiple locations is not supported. * The destination FHIR store must exist. * The caller must have the healthcare.fhirResources.update permission to write to the destination FHIR store.',
      }),
    ),
    gcsConfigUri: t.Optional(
      t.String({
        description:
          "Cloud Storage location to read the JSON cloud.healthcare.deidentify.DeidentifyConfig from, overriding the default config. Must be of the form `gs://{bucket_id}/path/to/object`. The Cloud Storage location must grant the Cloud IAM role `roles/storage.objectViewer` to the project's Cloud Healthcare Service Agent service account. Only one of `config` and `gcs_config_uri` can be specified.",
      }),
    ),
    resourceFilter: t.Optional(FhirFilterSchema),
    skipModifiedResources: t.Optional(
      t.Boolean({
        description:
          'If true, skips resources that are created or modified after the de-identify operation is created.',
      }),
    ),
  },
  { description: 'Creates a new FHIR store with sensitive information de-identified.' },
)

export const DeidentifySummarySchema = t.Object(
  {},
  { description: 'Contains a detailed summary of the Deidentify operation.' },
)

export const NotificationConfigSchema = t.Object(
  {
    pubsubTopic: t.Optional(
      t.String({
        description:
          "The [Pub/Sub](https://cloud.google.com/pubsub/docs/) topic that notifications of changes are published on. Supplied by the client. PubsubMessage.Data contains the resource name. PubsubMessage.MessageId is the ID of this message. It is guaranteed to be unique within the topic. PubsubMessage.PublishTime is the time at which the message was published. Notifications are only sent if the topic is non-empty. [Topic names](https://cloud.google.com/pubsub/docs/overview#names) must be scoped to a project. Cloud Healthcare API service account must have publisher permissions on the given Pub/Sub topic. Not having adequate permissions causes the calls that send notifications to fail. If a notification can't be published to Pub/Sub, errors are logged to Cloud Logging (see [Viewing error logs in Cloud Logging](https://cloud.google.com/healthcare/docs/how-tos/logging)). If the number of errors exceeds a certain rate, some aren't submitted. Note that not all operations trigger notifications, see [Configuring Pub/Sub notifications](https://cloud.google.com/healthcare/docs/how-tos/pubsub) for specific details.",
      }),
    ),
    sendForBulkImport: t.Optional(
      t.Boolean({
        description:
          'Indicates whether or not to send Pub/Sub notifications on bulk import. Only supported for DICOM imports.',
      }),
    ),
  },
  { description: 'Specifies where to send notifications upon changes to a data store.' },
)

export const GoogleCloudHealthcareV1beta1DicomBigQueryDestinationSchema = t.Object(
  {
    force: t.Optional(
      t.Boolean({
        description:
          'Use `write_disposition` instead. If `write_disposition` is specified, this parameter is ignored. force=false is equivalent to write_disposition=WRITE_EMPTY and force=true is equivalent to write_disposition=WRITE_TRUNCATE.',
      }),
    ),
    tableUri: t.Optional(
      t.String({
        description:
          'BigQuery URI to a table, up to 2000 characters long, in the format `bq://projectId.bqDatasetId.tableId`',
      }),
    ),
    writeDisposition: t.Optional(
      t.UnionEnum(
        ['WRITE_DISPOSITION_UNSPECIFIED', 'WRITE_EMPTY', 'WRITE_TRUNCATE', 'WRITE_APPEND'],
        {
          description:
            'Determines whether the existing table in the destination is to be overwritten or appended to. If a write_disposition is specified, the `force` parameter is ignored.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'The BigQuery table where the server writes output.' },
)

export const GoogleCloudHealthcareV1beta1DicomStreamConfigSchema = t.Object(
  { bigqueryDestination: t.Optional(GoogleCloudHealthcareV1beta1DicomBigQueryDestinationSchema) },
  { description: 'StreamConfig specifies configuration for a streaming DICOM export.' },
)

export const DicomStoreSchema = t.Object(
  {
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'User-supplied key-value pairs used to organize DICOM stores. Label keys must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: \\p{Ll}\\p{Lo}{0,62} Label values are optional, must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} No more than 64 labels can be associated with a given store.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Resource name of the DICOM store, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/dicomStores/{dicom_store_id}`.',
      }),
    ),
    notificationConfig: t.Optional(NotificationConfigSchema),
    streamConfigs: t.Optional(
      t.Array(GoogleCloudHealthcareV1beta1DicomStreamConfigSchema, {
        description:
          'A list of streaming configs used to configure the destination of streaming exports for every DICOM instance insertion in this DICOM store. After a new config is added to `stream_configs`, DICOM instance insertions are streamed to the new destination. When a config is removed from `stream_configs`, the server stops streaming to that destination. Each config must contain a unique destination.',
      }),
    ),
  },
  { description: 'Represents a DICOM store.' },
)

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const GoogleCloudHealthcareV1beta1AnnotationBigQueryDestinationSchema = t.Object(
  {
    force: t.Optional(
      t.Boolean({
        description:
          'Use `write_disposition` instead. If `write_disposition` is specified, this parameter is ignored. force=false is equivalent to write_disposition=WRITE_EMPTY and force=true is equivalent to write_disposition=WRITE_TRUNCATE.',
      }),
    ),
    schemaType: t.Optional(
      t.UnionEnum(['SCHEMA_TYPE_UNSPECIFIED', 'SIMPLE'], {
        description: 'Specifies the schema format to export.',
        default: undefined,
      }),
    ),
    tableUri: t.Optional(
      t.String({
        description:
          'BigQuery URI to a table, up to 2000 characters long, must be of the form bq://projectId.bqDatasetId.tableId.',
      }),
    ),
    writeDisposition: t.Optional(
      t.UnionEnum(
        ['WRITE_DISPOSITION_UNSPECIFIED', 'WRITE_EMPTY', 'WRITE_TRUNCATE', 'WRITE_APPEND'],
        {
          description:
            'Determines if existing data in the destination dataset is overwritten, appended to, or not written if the tables contain data. If a write_disposition is specified, the `force` parameter is ignored.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'The BigQuery table for export.' },
)

export const FilterListSchema = t.Object(
  {
    infoTypes: t.Optional(
      t.Array(t.String(), {
        description:
          'These infoTypes are based on after the `eval_info_type_mapping` and `golden_info_type_mapping`.',
      }),
    ),
  },
  { description: 'List of infoTypes to be filtered.' },
)

export const InfoTypeConfigSchema = t.Object(
  {
    evaluateList: t.Optional(FilterListSchema),
    ignoreList: t.Optional(FilterListSchema),
    strictMatching: t.Optional(
      t.Boolean({
        description:
          'If `TRUE`, infoTypes described by `filter` are used for evaluation. Otherwise, infoTypes are not considered for evaluation. For example: * Annotated text: "Toronto is a location" * Finding 1: `{"infoType": "PERSON", "quote": "Toronto", "start": 0, "end": 7}` * Finding 2: `{"infoType": "CITY", "quote": "Toronto", "start": 0, "end": 7}` * Finding 3: `{}` * Ground truth: `{"infoType": "LOCATION", "quote": "Toronto", "start": 0, "end": 7}` When `strict_matching` is `TRUE`: * Finding 1: 1 false positive * Finding 2: 1 false positive * Finding 3: 1 false negative When `strict_matching` is `FALSE`: * Finding 1: 1 true positive * Finding 2: 1 true positive * Finding 3: 1 false negative',
      }),
    ),
  },
  {
    description:
      'Specifies how to use infoTypes for evaluation. For example, a user might only want to evaluate `PERSON`, `LOCATION`, and `AGE`.',
  },
)

export const EvaluateAnnotationStoreRequestSchema = t.Object(
  {
    bigqueryDestination: t.Optional(
      GoogleCloudHealthcareV1beta1AnnotationBigQueryDestinationSchema,
    ),
    evalInfoTypeMapping: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Optional. InfoType mapping for `eval_store`. Different resources can map to the same infoType. For example, `PERSON_NAME`, `PERSON`, `NAME`, and `HUMAN` are different. To map all of these into a single infoType (such as `PERSON_NAME`), specify the following mapping: ``` info_type_mapping["PERSON"] = "PERSON_NAME" info_type_mapping["NAME"] = "PERSON_NAME" info_type_mapping["HUMAN"] = "PERSON_NAME" ``` Unmentioned infoTypes, such as `DATE`, are treated as identity mapping. For example: ``` info_type_mapping["DATE"] = "DATE" ``` InfoTypes are case-insensitive.',
      }),
    ),
    goldenInfoTypeMapping: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Optional. Similar to `eval_info_type_mapping`, infoType mapping for `golden_store`.',
      }),
    ),
    goldenStore: t.Optional(
      t.String({
        description:
          'The Annotation store to use as ground truth, in the format of `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/annotationStores/{annotation_store_id}`.',
      }),
    ),
    infoTypeConfig: t.Optional(InfoTypeConfigSchema),
  },
  {
    description:
      'Request to evaluate an Annotation store against a ground truth [Annotation store].',
  },
)

export const EvaluateAnnotationStoreResponseSchema = t.Object(
  {},
  {
    description:
      'Response for successful Annotation store evaluation operations. This structure is included in the response upon operation completion.',
  },
)

export const EvaluateUserConsentsRequestSchema = t.Object(
  {
    consentList: t.Optional(ConsentListSchema),
    pageSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. Limit on the number of User data mappings to return in a single response. If not specified, 100 is used. May not be larger than 1000.',
      }),
    ),
    pageToken: t.Optional(
      t.String({
        description:
          'Optional. Token to retrieve the next page of results, or empty to get the first page.',
      }),
    ),
    requestAttributes: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Required. The values of request attributes associated with this access request.',
      }),
    ),
    resourceAttributes: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Optional. The values of resource attributes associated with the resources being requested. If no values are specified, then all resources are queried.',
      }),
    ),
    responseView: t.Optional(
      t.UnionEnum(['RESPONSE_VIEW_UNSPECIFIED', 'BASIC', 'FULL'], {
        description:
          'Optional. The view for EvaluateUserConsentsResponse. If unspecified, defaults to `BASIC` and returns `consented` as `TRUE` or `FALSE`.',
        default: undefined,
      }),
    ),
    userId: t.Optional(t.String({ description: 'Required. User ID to evaluate consents for.' })),
  },
  {
    description:
      "Evaluate a user's Consents for all matching User data mappings. Note: User data mappings are indexed asynchronously, causing slight delays between the time mappings are created or updated and when they are included in EvaluateUserConsents results.",
  },
)

export const ResultSchema = t.Object(
  {
    consentDetails: t.Optional(
      t.Record(t.String(), ConsentEvaluationSchema, {
        description: 'The resource names of all evaluated Consents mapped to their evaluation.',
      }),
    ),
    consented: t.Optional(
      t.Boolean({ description: 'Whether the resource is consented for the given use.' }),
    ),
    dataId: t.Optional(
      t.String({ description: 'The unique identifier of the evaluated resource.' }),
    ),
  },
  { description: 'The consent evaluation result for a single `data_id`.' },
)

export const EvaluateUserConsentsResponseSchema = t.Object({
  nextPageToken: t.Optional(
    t.String({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list. This token is valid for 72 hours after it is created.',
    }),
  ),
  results: t.Optional(
    t.Array(ResultSchema, { description: 'The consent evaluation result for each `data_id`.' }),
  ),
})

export const GoogleCloudHealthcareV1beta1AnnotationGcsDestinationSchema = t.Object(
  {
    uriPrefix: t.Optional(
      t.String({
        description:
          'The Cloud Storage destination to export to. URI for a Cloud Storage directory where the server writes result files, in the format `gs://{bucket-id}/{path/to/destination/dir}`. If there is no trailing slash, the service appends one when composing the object path. The user is responsible for creating the Cloud Storage bucket referenced in `uri_prefix`.',
      }),
    ),
  },
  { description: 'The Cloud Storage location for export.' },
)

export const ExportAnnotationsRequestSchema = t.Object(
  {
    bigqueryDestination: t.Optional(
      GoogleCloudHealthcareV1beta1AnnotationBigQueryDestinationSchema,
    ),
    gcsDestination: t.Optional(GoogleCloudHealthcareV1beta1AnnotationGcsDestinationSchema),
  },
  {
    description:
      'Request to export Annotations. The export operation is not atomic. If a failure occurs, any annotations already exported are not removed.',
  },
)

export const ExportAnnotationsResponseSchema = t.Object(
  {},
  {
    description:
      'Response for successful annotation export operations. This structure is included in response upon operation completion.',
  },
)

export const GoogleCloudHealthcareV1beta1DicomGcsDestinationSchema = t.Object(
  {
    mimeType: t.Optional(
      t.String({
        description:
          'MIME types supported by DICOM spec. Each file is written in the following format: `.../{study_id}/{series_id}/{instance_id}[/{frame_number}].{extension}` The frame_number component exists only for multi-frame instances. Supported MIME types are consistent with supported formats in DICOMweb: https://cloud.google.com/healthcare/docs/dicom#retrieve_transaction. Specifically, the following are supported: - application/dicom; transfer-syntax=1.2.840.10008.1.2.1 (uncompressed DICOM) - application/dicom; transfer-syntax=1.2.840.10008.1.2.4.50 (DICOM with embedded JPEG Baseline) - application/dicom; transfer-syntax=1.2.840.10008.1.2.4.90 (DICOM with embedded JPEG 2000 Lossless Only) - application/dicom; transfer-syntax=1.2.840.10008.1.2.4.91 (DICOM with embedded JPEG 2000)h - application/dicom; transfer-syntax=* (DICOM with no transcoding) - application/octet-stream; transfer-syntax=1.2.840.10008.1.2.1 (raw uncompressed PixelData) - application/octet-stream; transfer-syntax=* (raw PixelData in whatever format it was uploaded in) - image/jpeg; transfer-syntax=1.2.840.10008.1.2.4.50 (Consumer JPEG) - image/png The following extensions are used for output files: - application/dicom -> .dcm - image/jpeg -> .jpg - image/png -> .png - application/octet-stream -> no extension If unspecified, the instances are exported in the original DICOM format they were uploaded in.',
      }),
    ),
    uriPrefix: t.Optional(
      t.String({
        description:
          'The Cloud Storage destination to export to. URI for a Cloud Storage directory where the server writes the result files, in the format `gs://{bucket-id}/{path/to/destination/dir}`). If there is no trailing slash, the service appends one when composing the object path. The user is responsible for creating the Cloud Storage bucket referenced in `uri_prefix`.',
      }),
    ),
  },
  {
    description:
      'The Cloud Storage location where the server writes the output and the export configuration.',
  },
)

export const ExportDicomDataRequestSchema = t.Object(
  {
    bigqueryDestination: t.Optional(GoogleCloudHealthcareV1beta1DicomBigQueryDestinationSchema),
    filterConfig: t.Optional(DicomFilterConfigSchema),
    gcsDestination: t.Optional(GoogleCloudHealthcareV1beta1DicomGcsDestinationSchema),
  },
  {
    description:
      'Exports data from the specified DICOM store. If a given resource, such as a DICOM object with the same SOPInstance UID, already exists in the output, it is overwritten with the version in the source dataset. Exported DICOM data persists when the DICOM store from which it was exported is deleted.',
  },
)

export const ExportDicomDataResponseSchema = t.Object(
  {},
  { description: 'Returns additional information in regards to a completed DICOM store export.' },
)

export const GcsDestinationSchema = t.Object(
  {
    contentStructure: t.Optional(
      t.UnionEnum(['CONTENT_STRUCTURE_UNSPECIFIED', 'MESSAGE_JSON'], {
        description: 'The format of the exported HL7v2 message files.',
        default: undefined,
      }),
    ),
    messageView: t.Optional(
      t.UnionEnum(
        [
          'MESSAGE_VIEW_UNSPECIFIED',
          'RAW_ONLY',
          'PARSED_ONLY',
          'FULL',
          'SCHEMATIZED_ONLY',
          'BASIC',
        ],
        {
          description:
            'Specifies the parts of the Message resource to include in the export. If not specified, FULL is used.',
          default: undefined,
        },
      ),
    ),
    uriPrefix: t.Optional(
      t.String({
        description:
          'URI of an existing Cloud Storage directory where the server writes result files, in the format `gs://{bucket-id}/{path/to/destination/dir}`. If there is no trailing slash, the service appends one when composing the object path.',
      }),
    ),
  },
  {
    description:
      'The Cloud Storage output destination. The Cloud Healthcare Service Agent requires the `roles/storage.objectAdmin` Cloud IAM roles on the Cloud Storage location.',
  },
)

export const ExportMessagesRequestSchema = t.Object(
  {
    endTime: t.Optional(
      t.String({
        description:
          'The end of the range in `send_time` (MSH.7, https://www.hl7.org/documentcenter/public_temp_2E58C1F9-1C23-BA17-0C6126475344DA9D/wg/conf/HL7MSH.htm) to process. If not specified, the time when the export is scheduled is used. This value has to come after the `start_time` defined below. Only messages whose `send_time` lies in the range `start_time` (inclusive) to `end_time` (exclusive) are exported.',
      }),
    ),
    gcsDestination: t.Optional(GcsDestinationSchema),
    startTime: t.Optional(
      t.String({
        description:
          'The start of the range in `send_time` (MSH.7, https://www.hl7.org/documentcenter/public_temp_2E58C1F9-1C23-BA17-0C6126475344DA9D/wg/conf/HL7MSH.htm) to process. If not specified, the UNIX epoch (1970-01-01T00:00:00Z) is used. This value has to come before the `end_time` defined below. Only messages whose `send_time` lies in the range `start_time` (inclusive) to `end_time` (exclusive) are exported.',
      }),
    ),
  },
  { description: 'Request to schedule an export.' },
)

export const ExportMessagesResponseSchema = t.Object(
  {},
  {
    description:
      'Final response for the export operation. This structure is included in the response to describe the detailed outcome.',
  },
)

export const TimePartitioningSchema = t.Object(
  {
    expirationMs: t.Optional(
      t.String({
        description: 'Number of milliseconds for which to keep the storage for a partition.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['PARTITION_TYPE_UNSPECIFIED', 'HOUR', 'DAY', 'MONTH', 'YEAR'], {
        description: 'Type of partitioning.',
        default: undefined,
      }),
    ),
  },
  { description: 'Configuration for FHIR BigQuery time-partitioned tables.' },
)

export const SchemaConfigSchema = t.Object(
  {
    lastUpdatedPartitionConfig: t.Optional(TimePartitioningSchema),
    recursiveStructureDepth: t.Optional(
      t.String({
        description:
          'The depth for all recursive structures in the output analytics schema. For example, `concept` in the CodeSystem resource is a recursive structure; when the depth is 2, the CodeSystem table will have a column called `concept.concept` but not `concept.concept.concept`. If not specified or set to 0, the server will use the default value 2. The maximum depth allowed is 5.',
      }),
    ),
    schemaType: t.Optional(
      t.UnionEnum(['SCHEMA_TYPE_UNSPECIFIED', 'LOSSLESS', 'ANALYTICS', 'ANALYTICS_V2'], {
        description: 'Specifies the output schema type. Schema type is required.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Configuration for the FHIR BigQuery schema. Determines how the server generates the schema.',
  },
)

export const GoogleCloudHealthcareV1beta1FhirBigQueryDestinationSchema = t.Object(
  {
    datasetUri: t.Optional(
      t.String({
        description:
          'BigQuery URI to an existing dataset, up to 2000 characters long, in the format `bq://projectId.bqDatasetId`.',
      }),
    ),
    force: t.Optional(
      t.Boolean({
        description:
          'Use `write_disposition` instead. If `write_disposition` is specified, this parameter is ignored. force=false is equivalent to write_disposition=WRITE_EMPTY and force=true is equivalent to write_disposition=WRITE_TRUNCATE.',
      }),
    ),
    schemaConfig: t.Optional(SchemaConfigSchema),
    writeDisposition: t.Optional(
      t.UnionEnum(
        ['WRITE_DISPOSITION_UNSPECIFIED', 'WRITE_EMPTY', 'WRITE_TRUNCATE', 'WRITE_APPEND'],
        {
          description:
            'Determines if existing data in the destination dataset is overwritten, appended to, or not written if the tables contain data. If a write_disposition is specified, the `force` parameter is ignored.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'The configuration for exporting to BigQuery.' },
)

export const GoogleCloudHealthcareV1beta1FhirGcsDestinationSchema = t.Object(
  {
    uriPrefix: t.Optional(
      t.String({
        description:
          'URI for a Cloud Storage directory where result files should be written (in the format `gs://{bucket-id}/{path/to/destination/dir}`). If there is no trailing slash, the service appends one when composing the object path. The Cloud Storage bucket referenced in `uri_prefix` must exist or an error occurs.',
      }),
    ),
  },
  { description: 'The configuration for exporting to Cloud Storage.' },
)

export const ExportResourcesRequestSchema = t.Object(
  {
    _since: t.Optional(
      t.String({
        description:
          'If provided, only resources updated after this time are exported. The time uses the format YYYY-MM-DDThh:mm:ss.sss+zz:zz. For example, `2015-02-07T13:28:17.239+02:00` or `2017-01-01T00:00:00Z`. The time must be specified to the second and include a time zone.',
      }),
    ),
    _type: t.Optional(
      t.String({
        description:
          'String of comma-delimited FHIR resource types. If provided, only resources of the specified resource type(s) are exported.',
      }),
    ),
    bigqueryDestination: t.Optional(GoogleCloudHealthcareV1beta1FhirBigQueryDestinationSchema),
    gcsDestination: t.Optional(GoogleCloudHealthcareV1beta1FhirGcsDestinationSchema),
  },
  { description: 'Request to export resources.' },
)

export const FhirNotificationConfigSchema = t.Object(
  {
    pubsubTopic: t.Optional(
      t.String({
        description:
          "The [Pub/Sub](https://cloud.google.com/pubsub/docs/) topic that notifications of changes are published on. Supplied by the client. The notification is a `PubsubMessage` with the following fields: * `PubsubMessage.Data` contains the resource name. * `PubsubMessage.MessageId` is the ID of this notification. It is guaranteed to be unique within the topic. * `PubsubMessage.PublishTime` is the time when the message was published. Note that notifications are only sent if the topic is non-empty. [Topic names](https://cloud.google.com/pubsub/docs/overview#names) must be scoped to a project. The Cloud Healthcare API service account, service-@gcp-sa-healthcare.iam.gserviceaccount.com, must have publisher permissions on the given Pub/Sub topic. Not having adequate permissions causes the calls that send notifications to fail (https://cloud.google.com/healthcare-api/docs/permissions-healthcare-api-gcp-products#dicom_fhir_and_hl7v2_store_cloud_pubsub_permissions). If a notification can't be published to Pub/Sub, errors are logged to Cloud Logging. For more information, see [Viewing error logs in Cloud Logging](https://cloud.google.com/healthcare-api/docs/how-tos/logging).",
      }),
    ),
    sendFullResource: t.Optional(
      t.Boolean({
        description:
          'Whether to send full FHIR resource to this Pub/Sub topic for Create and Update operation. Note that setting this to true does not guarantee that all resources will be sent in the format of full FHIR resource. When a resource change is too large or during heavy traffic, only the resource name will be sent. Clients should always check the "payloadType" label from a Pub/Sub message to determine whether it needs to fetch the full resource as a separate operation.',
      }),
    ),
  },
  { description: 'Contains the configuration for FHIR notifications.' },
)

export const SearchParameterSchema = t.Object(
  {
    canonicalUrl: t.Optional(
      t.String({ description: 'The canonical url of the search parameter resource.' }),
    ),
    parameter: t.Optional(
      t.String({
        description:
          'The versioned name of the search parameter resource. The format is projects/{project-id}/locations/{location}/datasets/{dataset-id}/fhirStores/{fhirStore-id}/fhir/SearchParameter/{resource-id}/_history/{version-id} For fhir stores with disable_resource_versioning=true, the format is projects/{project-id}/locations/{location}/datasets/{dataset-id}/fhirStores/{fhirStore-id}/fhir/SearchParameter/{resource-id}/',
      }),
    ),
  },
  { description: 'Contains the versioned name and the URL for one SearchParameter.' },
)

export const SearchConfigSchema = t.Object(
  {
    searchParameters: t.Optional(
      t.Array(SearchParameterSchema, {
        description:
          'A list of search parameters in this FHIR store that are used to configure this FHIR store.',
      }),
    ),
  },
  { description: 'Contains the configuration for FHIR search.' },
)

export const StreamConfigSchema = t.Object(
  {
    bigqueryDestination: t.Optional(GoogleCloudHealthcareV1beta1FhirBigQueryDestinationSchema),
    deidentifiedStoreDestination: t.Optional(DeidentifiedStoreDestinationSchema),
    resourceTypes: t.Optional(
      t.Array(t.String(), {
        description:
          'Supply a FHIR resource type (such as "Patient" or "Observation"). See https://www.hl7.org/fhir/valueset-resource-types.html for a list of all FHIR resource types. The server treats an empty list as an intent to stream all the supported resource types in this FHIR store.',
      }),
    ),
  },
  { description: 'Contains configuration for streaming FHIR export.' },
)

export const ValidationConfigSchema = t.Object(
  {
    disableFhirpathValidation: t.Optional(
      t.Boolean({
        description:
          'Whether to disable FHIRPath validation for incoming resources. Set this to true to disable checking incoming resources for conformance against FHIRPath requirement defined in the FHIR specification. This property only affects resource types that do not have profiles configured for them, any rules in enabled implementation guides will still be enforced.',
      }),
    ),
    disableProfileValidation: t.Optional(
      t.Boolean({
        description:
          'Whether to disable profile validation for this FHIR store. Set this to true to disable checking incoming resources for conformance against StructureDefinitions in this FHIR store.',
      }),
    ),
    disableReferenceTypeValidation: t.Optional(
      t.Boolean({
        description:
          'Whether to disable reference type validation for incoming resources. Set this to true to disable checking incoming resources for conformance against reference type requirement defined in the FHIR specification. This property only affects resource types that do not have profiles configured for them, any rules in enabled implementation guides will still be enforced.',
      }),
    ),
    disableRequiredFieldValidation: t.Optional(
      t.Boolean({
        description:
          'Whether to disable required fields validation for incoming resources. Set this to true to disable checking incoming resources for conformance against required fields requirement defined in the FHIR specification. This property only affects resource types that do not have profiles configured for them, any rules in enabled implementation guides will still be enforced.',
      }),
    ),
    enabledImplementationGuides: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of ImplementationGuide URLs in this FHIR store that are used to configure the profiles to use for validation. For example, to use the US Core profiles for validation, set `enabled_implementation_guides` to `["http://hl7.org/fhir/us/core/ImplementationGuide/ig"]`. If `enabled_implementation_guides` is empty or omitted, then incoming resources are only required to conform to the base FHIR profiles. Otherwise, a resource must conform to at least one profile listed in the `global` property of one of the enabled ImplementationGuides. The Cloud Healthcare API does not currently enforce all of the rules in a StructureDefinition. The following rules are supported: - min/max - minValue/maxValue - maxLength - type - fixed[x] - pattern[x] on simple types - slicing, when using "value" as the discriminator type When a URL cannot be resolved (for example, in a type assertion), the server does not return an error.',
      }),
    ),
  },
  { description: 'Contains the configuration for FHIR profiles and validation.' },
)

export const FhirStoreSchema = t.Object(
  {
    complexDataTypeReferenceParsing: t.Optional(
      t.UnionEnum(['COMPLEX_DATA_TYPE_REFERENCE_PARSING_UNSPECIFIED', 'DISABLED', 'ENABLED'], {
        description:
          'Enable parsing of references within complex FHIR data types such as Extensions. If this value is set to ENABLED, then features like referential integrity and Bundle reference rewriting apply to all references. If this flag has not been specified the behavior of the FHIR store will not change, references in complex data types will not be parsed. New stores will have this value set to ENABLED after a notification period. Warning: turning on this flag causes processing existing resources to fail if they contain references to non-existent resources.',
        default: undefined,
      }),
    ),
    defaultSearchHandlingStrict: t.Optional(
      t.Boolean({
        description:
          'If true, overrides the default search behavior for this FHIR store to `handling=strict` which returns an error for unrecognized search parameters. If false, uses the FHIR specification default `handling=lenient` which ignores unrecognized search parameters. The handling can always be changed from the default on an individual API call by setting the HTTP header `Prefer: handling=strict` or `Prefer: handling=lenient`.',
      }),
    ),
    disableReferentialIntegrity: t.Optional(
      t.Boolean({
        description:
          'Immutable. Whether to disable referential integrity in this FHIR store. This field is immutable after FHIR store creation. The default value is false, meaning that the API enforces referential integrity and fails the requests that result in inconsistent state in the FHIR store. When this field is set to true, the API skips referential integrity checks. Consequently, operations that rely on references, such as GetPatientEverything, do not return all the results if broken references exist.',
      }),
    ),
    disableResourceVersioning: t.Optional(
      t.Boolean({
        description:
          'Immutable. Whether to disable resource versioning for this FHIR store. This field can not be changed after the creation of FHIR store. If set to false, which is the default behavior, all write operations cause historical versions to be recorded automatically. The historical versions can be fetched through the history APIs, but cannot be updated. If set to true, no historical versions are kept. The server sends errors for attempts to read the historical versions.',
      }),
    ),
    enableUpdateCreate: t.Optional(
      t.Boolean({
        description:
          'Whether this FHIR store has the [updateCreate capability](https://www.hl7.org/fhir/capabilitystatement-definitions.html#CapabilityStatement.rest.resource.updateCreate). This determines if the client can use an Update operation to create a new resource with a client-specified ID. If false, all IDs are server-assigned through the Create operation and attempts to update a non-existent resource return errors. It is strongly advised not to include or encode any sensitive data such as patient identifiers in client-specified resource IDs. Those IDs are part of the FHIR resource path recorded in Cloud audit logs and Pub/Sub notifications. Those IDs can also be contained in reference fields within other resources.',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'User-supplied key-value pairs used to organize FHIR stores. Label keys must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: \\p{Ll}\\p{Lo}{0,62} Label values are optional, must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} No more than 64 labels can be associated with a given store.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Output only. Resource name of the FHIR store, of the form `projects/{project_id}/datasets/{dataset_id}/fhirStores/{fhir_store_id}`.',
      }),
    ),
    notificationConfig: t.Optional(NotificationConfigSchema),
    notificationConfigs: t.Optional(
      t.Array(FhirNotificationConfigSchema, {
        description:
          'Specifies where and whether to send notifications upon changes to a Fhir store.',
      }),
    ),
    searchConfig: t.Optional(SearchConfigSchema),
    streamConfigs: t.Optional(
      t.Array(StreamConfigSchema, {
        description:
          "A list of streaming configs that configure the destinations of streaming export for every resource mutation in this FHIR store. Each store is allowed to have up to 10 streaming configs. After a new config is added, the next resource mutation is streamed to the new location in addition to the existing ones. When a location is removed from the list, the server stops streaming to that location. Before adding a new config, you must add the required [`bigquery.dataEditor`](https://cloud.google.com/bigquery/docs/access-control#bigquery.dataEditor) role to your project's **Cloud Healthcare Service Agent** [service account](https://cloud.google.com/iam/docs/service-accounts). Some lag (typically on the order of dozens of seconds) is expected before the results show up in the streaming destination.",
      }),
    ),
    validationConfig: t.Optional(ValidationConfigSchema),
    version: t.Optional(
      t.UnionEnum(['VERSION_UNSPECIFIED', 'DSTU2', 'STU3', 'R4'], {
        description:
          'Immutable. The FHIR specification version that this FHIR store supports natively. This field is immutable after store creation. Requests are rejected if they contain FHIR resources of a different version. Version is required for every FHIR store.',
        default: undefined,
      }),
    ),
  },
  { description: 'Represents a FHIR store.' },
)

export const FhirStoreMetricSchema = t.Object(
  {
    count: t.Optional(
      t.String({
        description: 'The total count of FHIR resources in the store of this resource type.',
      }),
    ),
    resourceType: t.Optional(
      t.String({ description: 'The FHIR resource type this metric applies to.' }),
    ),
    structuredStorageSizeBytes: t.Optional(
      t.String({
        description:
          'The total amount of structured storage used by FHIR resources of this resource type in the store.',
      }),
    ),
  },
  { description: 'Count of resources and total storage size by type for a given FHIR store.' },
)

export const FhirStoreMetricsSchema = t.Object(
  {
    metrics: t.Optional(
      t.Array(FhirStoreMetricSchema, { description: 'List of FhirStoreMetric by resource type.' }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The resource name of the FHIR store to get metrics for, in the format `projects/{project_id}/datasets/{dataset_id}/fhirStores/{fhir_store_id}`.',
      }),
    ),
  },
  { description: 'List of metrics for a given FHIR store.' },
)

export const FieldSchema = t.Object(
  {
    maxOccurs: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum number of times this field can be repeated. 0 or -1 means unbounded.',
      }),
    ),
    minOccurs: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The minimum number of times this field must be present/repeated.',
      }),
    ),
    name: t.Optional(
      t.String({ description: 'The name of the field. For example, "PID-1" or just "1".' }),
    ),
    table: t.Optional(
      t.String({
        description:
          'The HL7v2 table this field refers to. For example, PID-15 (Patient\'s Primary Language) usually refers to table "0296".',
      }),
    ),
    type: t.Optional(
      t.String({
        description:
          'The type of this field. A Type with this name must be defined in an Hl7TypesConfig.',
      }),
    ),
  },
  { description: 'A (sub) field of a type.' },
)

export const GcsSourceSchema = t.Object(
  {
    uri: t.Optional(
      t.String({
        description:
          'Points to a Cloud Storage URI containing file(s) to import. The URI must be in the following format: `gs://{bucket_id}/{object_id}`. The URI can include wildcards in `object_id` and thus identify multiple files. Supported wildcards: * `*` to match 0 or more non-separator characters * `**` to match 0 or more characters (including separators). Must be used at the end of a path and with no other wildcards in the path. Can also be used with a file extension (such as .ndjson), which imports all files with the extension in the specified directory and its sub-directories. For example, `gs://my-bucket/my-directory/**.ndjson` imports all files with `.ndjson` extensions in `my-directory/` and its sub-directories. * `?` to match 1 character Files matching the wildcard are expected to contain content only, no metadata.',
      }),
    ),
  },
  { description: 'Specifies the configuration for importing data from Cloud Storage.' },
)

export const GoogleCloudHealthcareV1beta1AnnotationGcsSourceSchema = t.Object(
  {
    uri: t.Optional(
      t.String({
        description:
          "Points to a Cloud Storage URI containing file(s) with content only. The URI must be in the following format: `gs://{bucket_id}/{object_id}`. The URI can include wildcards in `object_id` and thus identify multiple files. Supported wildcards: '*' to match 0 or more non-separator characters '**' to match 0 or more characters (including separators). Must be used at the end of a path and with no other wildcards in the path. Can also be used with a file extension (such as .dcm), which imports all files with the extension in the specified directory and its sub-directories. For example, `gs://my-bucket/my-directory/**.json` imports all files with .json extensions in `my-directory/` and its sub-directories. '?' to match 1 character All other URI formats are invalid. Files matching the wildcard are expected to contain content only, no metadata.",
      }),
    ),
  },
  { description: 'Specifies the configuration for importing data from Cloud Storage.' },
)

export const GoogleCloudHealthcareV1beta1ConsentGcsDestinationSchema = t.Object(
  {
    uriPrefix: t.Optional(
      t.String({
        description:
          'URI for a Cloud Storage directory where the server writes result files, in the format `gs://{bucket-id}/{path/to/destination/dir}`. If there is no trailing slash, the service appends one when composing the object path. The user is responsible for creating the Cloud Storage bucket and directory referenced in `uri_prefix`.',
      }),
    ),
  },
  { description: 'The Cloud Storage location for export.' },
)

export const GoogleCloudHealthcareV1beta1DeidentifyDeidentifyDicomStoreSummarySchema = t.Object(
  {},
  { description: 'Contains a summary of the DeidentifyDicomStore operation.' },
)

export const GoogleCloudHealthcareV1beta1DeidentifyDeidentifyFhirStoreSummarySchema = t.Object(
  {},
  { description: 'Contains a summary of the DeidentifyFhirStore operation.' },
)

export const GoogleCloudHealthcareV1beta1DicomGcsSourceSchema = t.Object(
  {
    uri: t.Optional(
      t.String({
        description:
          "Points to a Cloud Storage URI containing file(s) with content only. The URI must be in the following format: `gs://{bucket_id}/{object_id}`. The URI can include wildcards in `object_id` and thus identify multiple files. Supported wildcards: * '*' to match 0 or more non-separator characters * '**' to match 0 or more characters (including separators). Must be used at the end of a path and with no other wildcards in the path. Can also be used with a file extension (such as .dcm), which imports all files with the extension in the specified directory and its sub-directories. For example, `gs://my-bucket/my-directory/**.dcm` imports all files with .dcm extensions in `my-directory/` and its sub-directories. * '?' to match 1 character. All other URI formats are invalid. Files matching the wildcard are expected to contain content only, no metadata.",
      }),
    ),
  },
  { description: 'Specifies the configuration for importing data from Cloud Storage.' },
)

export const GoogleCloudHealthcareV1beta1FhirExportResourcesResponseSchema = t.Object(
  {},
  {
    description:
      'Response when all resources export successfully. This structure is included in the response to describe the detailed outcome after the operation finishes successfully.',
  },
)

export const GoogleCloudHealthcareV1beta1FhirGcsSourceSchema = t.Object(
  {
    uri: t.Optional(
      t.String({
        description:
          'Points to a Cloud Storage URI containing file(s) to import. The URI must be in the following format: `gs://{bucket_id}/{object_id}`. The URI can include wildcards in `object_id` and thus identify multiple files. Supported wildcards: * `*` to match 0 or more non-separator characters * `**` to match 0 or more characters (including separators). Must be used at the end of a path and with no other wildcards in the path. Can also be used with a file extension (such as .ndjson), which imports all files with the extension in the specified directory and its sub-directories. For example, `gs://my-bucket/my-directory/**.ndjson` imports all files with `.ndjson` extensions in `my-directory/` and its sub-directories. * `?` to match 1 character Files matching the wildcard are expected to contain content only, no metadata.',
      }),
    ),
  },
  { description: 'Specifies the configuration for importing data from Cloud Storage.' },
)

export const GoogleCloudHealthcareV1beta1FhirImportResourcesResponseSchema = t.Object(
  {},
  {
    description:
      'Final response of importing resources. This structure is included in the response to describe the detailed outcome after the operation finishes successfully.',
  },
)

export const SchemaSegmentSchema = t.Object(
  {
    maxOccurs: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum number of times this segment can be present in this group. 0 or -1 means unbounded.',
      }),
    ),
    minOccurs: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The minimum number of times this segment can be present in this group.',
      }),
    ),
    type: t.Optional(t.String({ description: 'The Segment type. For example, "PID".' })),
  },
  { description: 'An HL7v2 Segment.' },
)

export const GroupOrSegmentSchema = t.Recursive((Self) =>
  t.Object(
    {
      group: t.Optional(
        t.Object(
          {
            choice: t.Optional(
              t.Boolean({
                description:
                  'True indicates that this is a choice group, meaning that only one of its segments can exist in a given message.',
              }),
            ),
            maxOccurs: t.Optional(
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description:
                  'The maximum number of times this group can be repeated. 0 or -1 means unbounded.',
              }),
            ),
            members: t.Optional(t.Array(Self, { description: 'Nested groups and/or segments.' })),
            minOccurs: t.Optional(
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'The minimum number of times this group must be present/repeated.',
              }),
            ),
            name: t.Optional(
              t.String({ description: 'The name of this group. For example, "ORDER_DETAIL".' }),
            ),
          },
          { description: 'An HL7v2 logical group construct.' },
        ),
      ),
      segment: t.Optional(SchemaSegmentSchema),
    },
    { description: 'Construct representing a logical group or a segment.' },
  ),
)

export const SchemaGroupSchema = t.Object(
  {
    choice: t.Optional(
      t.Boolean({
        description:
          'True indicates that this is a choice group, meaning that only one of its segments can exist in a given message.',
      }),
    ),
    maxOccurs: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum number of times this group can be repeated. 0 or -1 means unbounded.',
      }),
    ),
    members: t.Optional(
      t.Array(GroupOrSegmentSchema, { description: 'Nested groups and/or segments.' }),
    ),
    minOccurs: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The minimum number of times this group must be present/repeated.',
      }),
    ),
    name: t.Optional(
      t.String({ description: 'The name of this group. For example, "ORDER_DETAIL".' }),
    ),
  },
  { description: 'An HL7v2 logical group construct.' },
)

export const VersionSourceSchema = t.Object(
  {
    mshField: t.Optional(
      t.String({
        description: 'The field to extract from the MSH segment. For example, "3.1" or "18[1].1".',
      }),
    ),
    value: t.Optional(
      t.String({
        description:
          'The value to match with the field. For example, "My Application Name" or "2.3".',
      }),
    ),
  },
  { description: 'Describes a selector for extracting and matching an MSH field to a value.' },
)

export const Hl7SchemaConfigSchema = t.Object(
  {
    messageSchemaConfigs: t.Optional(
      t.Record(t.String(), SchemaGroupSchema, {
        description:
          'Map from each HL7v2 message type and trigger event pair, such as ADT_A04, to its schema configuration root group.',
      }),
    ),
    version: t.Optional(
      t.Array(VersionSourceSchema, {
        description:
          'Each VersionSource is tested and only if they all match is the schema used for the message.',
      }),
    ),
  },
  {
    description:
      'Root config message for HL7v2 schema. This contains a schema structure of groups and segments, and filters that determine which messages to apply the schema structure to.',
  },
)

export const TypeSchema = t.Object(
  {
    fields: t.Optional(
      t.Array(FieldSchema, { description: 'The (sub) fields this type has (if not primitive).' }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name of this type. This would be the segment or datatype name. For example, "PID" or "XPN".',
      }),
    ),
    primitive: t.Optional(
      t.UnionEnum(['PRIMITIVE_UNSPECIFIED', 'STRING', 'VARIES', 'UNESCAPED_STRING'], {
        description:
          'If this is a primitive type then this field is the type of the primitive For example, STRING. Leave unspecified for composite types.',
        default: undefined,
      }),
    ),
  },
  { description: 'A type definition for some HL7v2 type (incl. Segments and Datatypes).' },
)

export const Hl7TypesConfigSchema = t.Object(
  {
    type: t.Optional(t.Array(TypeSchema, { description: 'The HL7v2 type definitions.' })),
    version: t.Optional(
      t.Array(VersionSourceSchema, {
        description:
          'The version selectors that this config applies to. A message must match ALL version sources to apply.',
      }),
    ),
  },
  { description: 'Root config for HL7v2 datatype definitions for a specific HL7v2 version.' },
)

export const Hl7V2NotificationConfigSchema = t.Object(
  {
    filter: t.Optional(
      t.String({
        description:
          'Restricts notifications sent for messages matching a filter. If this is empty, all messages are matched. The following syntax is available: * A string field value can be written as text inside quotation marks, for example `"query text"`. The only valid relational operation for text fields is equality (`=`), where text is searched within the field, rather than having the field be equal to the text. For example, `"Comment = great"` returns messages with `great` in the comment field. * A number field value can be written as an integer, a decimal, or an exponential. The valid relational operators for number fields are the equality operator (`=`), along with the less than/greater than operators (`<`, `<=`, `>`, `>=`). Note that there is no inequality (`!=`) operator. You can prepend the `NOT` operator to an expression to negate it. * A date field value must be written in `yyyy-mm-dd` form. Fields with date and time use the RFC3339 time format. Leading zeros are required for one-digit months and days. The valid relational operators for date fields are the equality operator (`=`) , along with the less than/greater than operators (`<`, `<=`, `>`, `>=`). Note that there is no inequality (`!=`) operator. You can prepend the `NOT` operator to an expression to negate it. * Multiple field query expressions can be combined in one query by adding `AND` or `OR` operators between the expressions. If a boolean operator appears within a quoted string, it is not treated as special, it\'s just another part of the character string to be matched. You can prepend the `NOT` operator to an expression to negate it. Fields/functions available for filtering are: * `message_type`, from the MSH-9.1 field. For example, `NOT message_type = "ADT"`. * `send_date` or `sendDate`, the YYYY-MM-DD date the message was sent in the dataset\'s time_zone, from the MSH-7 segment. For example, `send_date < "2017-01-02"`. * `send_time`, the timestamp when the message was sent, using the RFC3339 time format for comparisons, from the MSH-7 segment. For example, `send_time < "2017-01-02T00:00:00-05:00"`. * `create_time`, the timestamp when the message was created in the HL7v2 store. Use the RFC3339 time format for comparisons. For example, `create_time < "2017-01-02T00:00:00-05:00"`. * `send_facility`, the care center that the message came from, from the MSH-4 segment. For example, `send_facility = "ABC"`. * `PatientId(value, type)`, which matches if the message lists a patient having an ID of the given value and type in the PID-2, PID-3, or PID-4 segments. For example, `PatientId("123456", "MRN")`. * `labels.x`, a string value of the label with key `x` as set using the Message.labels map. For example, `labels."priority"="high"`. The operator `:*` can be used to assert the existence of a label. For example, `labels."priority":*`.',
      }),
    ),
    pubsubTopic: t.Optional(
      t.String({
        description:
          "The [Pub/Sub](https://cloud.google.com/pubsub/docs/) topic that notifications of changes are published on. Supplied by the client. The notification is a `PubsubMessage` with the following fields: * `PubsubMessage.Data` contains the resource name. * `PubsubMessage.MessageId` is the ID of this notification. It is guaranteed to be unique within the topic. * `PubsubMessage.PublishTime` is the time when the message was published. Note that notifications are only sent if the topic is non-empty. [Topic names](https://cloud.google.com/pubsub/docs/overview#names) must be scoped to a project. Cloud Healthcare API service account must have publisher permissions on the given Pub/Sub topic. Not having adequate permissions causes the calls that send notifications to fail. If a notification can't be published to Pub/Sub, errors are logged to Cloud Logging. For more information, see [Viewing error logs in Cloud Logging](https://cloud.google.com/healthcare/docs/how-tos/logging).",
      }),
    ),
  },
  {
    description: 'Specifies where and whether to send notifications upon changes to a data store.',
  },
)

export const SchemaPackageSchema = t.Object(
  {
    ignoreMinOccurs: t.Optional(
      t.Boolean({
        description:
          'Flag to ignore all min_occurs restrictions in the schema. This means that incoming messages can omit any group, segment, field, component, or subcomponent.',
      }),
    ),
    schemas: t.Optional(
      t.Array(Hl7SchemaConfigSchema, {
        description:
          'Schema configs that are layered based on their VersionSources that match the incoming message. Schema configs present in higher indices override those in lower indices with the same message type and trigger event if their VersionSources all match an incoming message.',
      }),
    ),
    schematizedParsingType: t.Optional(
      t.UnionEnum(['SCHEMATIZED_PARSING_TYPE_UNSPECIFIED', 'SOFT_FAIL', 'HARD_FAIL'], {
        description: 'Determines how messages that fail to parse are handled.',
        default: undefined,
      }),
    ),
    types: t.Optional(
      t.Array(Hl7TypesConfigSchema, {
        description:
          'Schema type definitions that are layered based on their VersionSources that match the incoming message. Type definitions present in higher indices override those in lower indices with the same type name if their VersionSources all match an incoming message.',
      }),
    ),
    unexpectedSegmentHandling: t.Optional(
      t.UnionEnum(['UNEXPECTED_SEGMENT_HANDLING_MODE_UNSPECIFIED', 'FAIL', 'SKIP', 'PARSE'], {
        description:
          'Determines how unexpected segments (segments not matched to the schema) are handled.',
        default: undefined,
      }),
    ),
  },
  { description: 'A schema package contains a set of schemas and type definitions.' },
)

export const ParserConfigSchema = t.Object(
  {
    allowNullHeader: t.Optional(
      t.Boolean({ description: 'Determines whether messages with no header are allowed.' }),
    ),
    schema: t.Optional(SchemaPackageSchema),
    segmentTerminator: t.Optional(
      t.String({
        format: 'byte',
        description:
          "Byte(s) to use as the segment terminator. If this is unset, '\\r' is used as segment terminator, matching the HL7 version 2 specification.",
      }),
    ),
    version: t.Optional(
      t.UnionEnum(['PARSER_VERSION_UNSPECIFIED', 'V1', 'V2', 'V3'], {
        description:
          'Immutable. Determines the version of both the default parser to be used when `schema` is not given, as well as the schematized parser used when `schema` is specified. This field is immutable after HL7v2 store creation.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'The configuration for the parser. It determines how the server parses the messages.',
  },
)

export const Hl7V2StoreSchema = t.Object(
  {
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'User-supplied key-value pairs used to organize HL7v2 stores. Label keys must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: \\p{Ll}\\p{Lo}{0,62} Label values are optional, must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} No more than 64 labels can be associated with a given store.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Resource name of the HL7v2 store, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/hl7V2Stores/{hl7v2_store_id}`.',
      }),
    ),
    notificationConfig: t.Optional(NotificationConfigSchema),
    notificationConfigs: t.Optional(
      t.Array(Hl7V2NotificationConfigSchema, {
        description:
          'A list of notification configs. Each configuration uses a filter to determine whether to publish a message (both Ingest & Create) on the corresponding notification destination. Only the message name is sent as part of the notification. Supplied by the client.',
      }),
    ),
    parserConfig: t.Optional(ParserConfigSchema),
    rejectDuplicateMessage: t.Optional(
      t.Boolean({
        description:
          'Determines whether to reject duplicate messages. A duplicate message is a message with the same raw bytes as a message that has already been ingested/created in this HL7v2 store. The default value is false, meaning that the store accepts the duplicate messages and it also returns the same ACK message in the IngestMessageResponse as has been returned previously. Note that only one resource is created in the store. When this field is set to true, CreateMessage/IngestMessage requests with a duplicate message will be rejected by the store, and IngestMessageErrorDetail returns a NACK message upon rejection.',
      }),
    ),
  },
  { description: 'Represents an HL7v2 store.' },
)

export const HttpBodySchema = t.Object(
  {
    contentType: t.Optional(
      t.String({
        description: 'The HTTP Content-Type header value specifying the content type of the body.',
      }),
    ),
    data: t.Optional(
      t.String({ format: 'byte', description: 'The HTTP request/response body as raw binary.' }),
    ),
    extensions: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'Application specific response metadata. Must be set in the first response for streaming APIs.',
      }),
    ),
  },
  {
    description:
      "Message that represents an arbitrary HTTP body. It should only be used for payload formats that can't be represented as JSON, such as raw binary or an HTML page. This message can be used both in streaming and non-streaming API methods in the request as well as the response. It can be used as a top-level request field, which is convenient if one wants to extract parameters from either the URL or HTTP template into the request fields and also want access to the raw HTTP body. Example: message GetResourceRequest { // A unique request id. string request_id = 1; // The raw HTTP body is bound to this field. google.api.HttpBody http_body = 2; } service ResourceService { rpc GetResource(GetResourceRequest) returns (google.api.HttpBody); rpc UpdateResource(google.api.HttpBody) returns (google.protobuf.Empty); } Example with streaming methods: service CaldavService { rpc GetCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); rpc UpdateCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); } Use of this type only changes how the request and response bodies are handled, all other features will continue to work unchanged.",
  },
)

export const ImportAnnotationsRequestSchema = t.Object(
  { gcsSource: t.Optional(GoogleCloudHealthcareV1beta1AnnotationGcsSourceSchema) },
  {
    description:
      'Request to import Annotations. The Annotations to be imported must have client-supplied resource names which indicate the annotation resource. The import operation is not atomic. If a failure occurs, any annotations already imported are not removed.',
  },
)

export const ImportAnnotationsResponseSchema = t.Object(
  {},
  {
    description:
      'Final response of importing Annotations in successful case. This structure is included in the response. It is only included when the operation finishes.',
  },
)

export const ImportDicomDataRequestSchema = t.Object(
  { gcsSource: t.Optional(GoogleCloudHealthcareV1beta1DicomGcsSourceSchema) },
  {
    description:
      'Imports data into the specified DICOM store. Returns an error if any of the files to import are not DICOM files. This API accepts duplicate DICOM instances by ignoring the newly-pushed instance. It does not overwrite.',
  },
)

export const ImportDicomDataResponseSchema = t.Object(
  {},
  { description: 'Returns additional information in regards to a completed DICOM store import.' },
)

export const ImportMessagesRequestSchema = t.Object(
  { gcsSource: t.Optional(GcsSourceSchema) },
  { description: 'Request to import messages.' },
)

export const ImportMessagesResponseSchema = t.Object(
  {},
  {
    description:
      'Final response of importing messages. This structure is included in the response to describe the detailed outcome. It is only included when the operation finishes successfully.',
  },
)

export const ImportResourcesRequestSchema = t.Object(
  {
    contentStructure: t.Optional(
      t.UnionEnum(
        ['CONTENT_STRUCTURE_UNSPECIFIED', 'BUNDLE', 'RESOURCE', 'BUNDLE_PRETTY', 'RESOURCE_PRETTY'],
        {
          description:
            'The content structure in the source location. If not specified, the server treats the input source files as BUNDLE.',
          default: undefined,
        },
      ),
    ),
    gcsSource: t.Optional(GoogleCloudHealthcareV1beta1FhirGcsSourceSchema),
  },
  { description: 'Request to import resources.' },
)

export const IngestMessageRequestSchema = t.Object(
  { message: t.Optional(MessageSchema) },
  { description: 'Ingests a message into the specified HL7v2 store.' },
)

export const IngestMessageResponseSchema = t.Object(
  {
    hl7Ack: t.Optional(t.String({ format: 'byte', description: 'HL7v2 ACK message.' })),
    message: t.Optional(MessageSchema),
  },
  { description: 'Acknowledges that a message has been ingested into the specified HL7v2 store.' },
)

export const ListAnnotationStoresResponseSchema = t.Object(
  {
    annotationStores: t.Optional(
      t.Array(AnnotationStoreSchema, {
        description:
          "The returned Annotation stores. Won't be more Annotation stores than the value of page_size in the request.",
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results or empty if there are no more results in the list.',
      }),
    ),
  },
  { description: 'Lists the Annotation stores in the given dataset.' },
)

export const ListAnnotationsResponseSchema = t.Object(
  {
    annotations: t.Optional(
      t.Array(AnnotationSchema, {
        description:
          "The returned Annotations. Won't be more values than the value of page_size in the request. See `AnnotationView` in the request for populated fields.",
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results or empty if there are no more results in the list.',
      }),
    ),
  },
  { description: 'Lists the Annotations in the specified Annotation store.' },
)

export const ListAttributeDefinitionsResponseSchema = t.Object({
  attributeDefinitions: t.Optional(
    t.Array(AttributeDefinitionSchema, {
      description:
        'The returned Attribute definitions. The maximum number of attributes returned is determined by the value of page_size in the ListAttributeDefinitionsRequest.',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
})

export const ListConsentArtifactsResponseSchema = t.Object({
  consentArtifacts: t.Optional(
    t.Array(ConsentArtifactSchema, {
      description:
        'The returned Consent artifacts. The maximum number of artifacts returned is determined by the value of page_size in the ListConsentArtifactsRequest.',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
})

export const ListConsentRevisionsResponseSchema = t.Object({
  consents: t.Optional(
    t.Array(ConsentSchema, {
      description:
        'The returned Consent revisions. The maximum number of revisions returned is determined by the value of `page_size` in the ListConsentRevisionsRequest.',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
})

export const ListConsentStoresResponseSchema = t.Object({
  consentStores: t.Optional(
    t.Array(ConsentStoreSchema, {
      description:
        'The returned consent stores. The maximum number of stores returned is determined by the value of page_size in the ListConsentStoresRequest.',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
})

export const ListConsentsResponseSchema = t.Object({
  consents: t.Optional(
    t.Array(ConsentSchema, {
      description:
        'The returned Consents. The maximum number of Consents returned is determined by the value of page_size in the ListConsentsRequest.',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
})

export const ListDatasetsResponseSchema = t.Object(
  {
    datasets: t.Optional(t.Array(DatasetSchema, { description: 'The first page of datasets.' })),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  { description: 'Lists the available datasets.' },
)

export const ListDicomStoresResponseSchema = t.Object(
  {
    dicomStores: t.Optional(
      t.Array(DicomStoreSchema, {
        description:
          "The returned DICOM stores. Won't be more DICOM stores than the value of page_size in the request.",
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results or empty if there are no more results in the list.',
      }),
    ),
  },
  { description: 'Lists the DICOM stores in the given dataset.' },
)

export const ListFhirStoresResponseSchema = t.Object(
  {
    fhirStores: t.Optional(
      t.Array(FhirStoreSchema, {
        description:
          "The returned FHIR stores. Won't be more FHIR stores than the value of page_size in the request.",
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results or empty if there are no more results in the list.',
      }),
    ),
  },
  { description: 'Lists the FHIR stores in the given dataset.' },
)

export const ListHl7V2StoresResponseSchema = t.Object(
  {
    hl7V2Stores: t.Optional(
      t.Array(Hl7V2StoreSchema, {
        description:
          "The returned HL7v2 stores. Won't be more HL7v2 stores than the value of page_size in the request.",
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results or empty if there are no more results in the list.',
      }),
    ),
  },
  { description: 'Lists the HL7v2 stores in the given dataset.' },
)

export const LocationSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
      }),
    ),
    locationId: t.Optional(
      t.String({ description: 'The canonical id for this location. For example: `"us-east1"`.' }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Service-specific metadata. For example the available capacity at the given location.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
      }),
    ),
  },
  { description: 'A resource that represents Google Cloud Platform location.' },
)

export const ListLocationsResponseSchema = t.Object(
  {
    locations: t.Optional(
      t.Array(LocationSchema, {
        description: 'A list of locations that matches the specified filter in the request.',
      }),
    ),
    nextPageToken: t.Optional(t.String({ description: 'The standard List next-page token.' })),
  },
  { description: 'The response message for Locations.ListLocations.' },
)

export const ListMessagesResponseSchema = t.Object(
  {
    hl7V2Messages: t.Optional(
      t.Array(MessageSchema, {
        description:
          "The returned Messages. Won't be more Messages than the value of page_size in the request. See view for populated fields.",
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results or empty if there are no more results in the list.',
      }),
    ),
  },
  { description: 'Lists the messages in the specified HL7v2 store.' },
)

export const StatusSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export const OperationSchema = t.Object(
  {
    done: t.Optional(
      t.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: t.Optional(StatusSchema),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      }),
    ),
  },
  {
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export const ListOperationsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(t.String({ description: 'The standard List next-page token.' })),
    operations: t.Optional(
      t.Array(OperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  { description: 'The response message for Operations.ListOperations.' },
)

export const UserDataMappingSchema = t.Object(
  {
    archiveTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Indicates the time when this mapping was archived.',
        readOnly: true,
      }),
    ),
    archived: t.ReadonlyOptional(
      t.Boolean({
        description: 'Output only. Indicates whether this mapping is archived.',
        readOnly: true,
      }),
    ),
    dataId: t.Optional(
      t.String({ description: 'Required. A unique identifier for the mapped resource.' }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Resource name of the User data mapping, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}/userDataMappings/{user_data_mapping_id}`.',
      }),
    ),
    resourceAttributes: t.Optional(
      t.Array(AttributeSchema, {
        description:
          'Attributes of the resource. Only explicitly set attributes are displayed here. Attribute definitions with defaults set implicitly apply to these User data mappings. Attributes listed here must be single valued, that is, exactly one value is specified for the field "values" in each Attribute.',
      }),
    ),
    userId: t.Optional(t.String({ description: "Required. User's UUID provided by the client." })),
  },
  { description: 'Maps a resource to the associated user and Attributes.' },
)

export const ListUserDataMappingsResponseSchema = t.Object({
  nextPageToken: t.Optional(
    t.String({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
  userDataMappings: t.Optional(
    t.Array(UserDataMappingSchema, {
      description:
        'The returned User data mappings. The maximum number of User data mappings returned is determined by the value of page_size in the ListUserDataMappingsRequest.',
    }),
  ),
})

export const ProgressCounterSchema = t.Object(
  {
    failure: t.Optional(
      t.String({ description: 'The number of units that failed in the operation.' }),
    ),
    pending: t.Optional(
      t.String({ description: 'The number of units that are pending in the operation.' }),
    ),
    success: t.Optional(
      t.String({ description: 'The number of units that succeeded in the operation.' }),
    ),
  },
  { description: "ProgressCounter provides counters to describe an operation's progress." },
)

export const OperationMetadataSchema = t.Object(
  {
    apiMethodName: t.Optional(
      t.String({ description: 'The name of the API method that initiated the operation.' }),
    ),
    cancelRequested: t.Optional(
      t.Boolean({ description: 'Specifies if cancellation was requested for the operation.' }),
    ),
    counter: t.Optional(ProgressCounterSchema),
    createTime: t.Optional(
      t.String({ description: 'The time at which the operation was created by the API.' }),
    ),
    endTime: t.Optional(t.String({ description: 'The time at which execution was completed.' })),
    logsUrl: t.Optional(
      t.String({
        description:
          'A link to audit and error logs in the log viewer. Error logs are generated only by some operations, listed at [Viewing error logs in Cloud Logging](https://cloud.google.com/healthcare/docs/how-tos/logging).',
      }),
    ),
  },
  {
    description:
      "OperationMetadata provides information about the operation execution. Returned in the long-running operation's metadata field.",
  },
)

export const PolicySchema = t.Object(
  {
    auditConfigs: t.Optional(
      t.Array(AuditConfigSchema, {
        description: 'Specifies cloud audit logging configuration for this policy.',
      }),
    ),
    bindings: t.Optional(
      t.Array(BindingSchema, {
        description:
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
      }),
    ),
    etag: t.Optional(
      t.String({
        format: 'byte',
        description:
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
      }),
    ),
    version: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      }),
    ),
  },
  {
    description:
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  },
)

export const QueryAccessibleDataRequestSchema = t.Object(
  {
    gcsDestination: t.Optional(GoogleCloudHealthcareV1beta1ConsentGcsDestinationSchema),
    requestAttributes: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'The values of request attributes associated with this access request.',
      }),
    ),
    resourceAttributes: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Optional. The values of resource attributes associated with the type of resources being requested. If no values are specified, then all resource types are included in the output.',
      }),
    ),
  },
  {
    description:
      'Queries all data_ids that are consented for a given use in the given consent store and writes them to a specified destination. The returned Operation includes a progress counter for the number of User data mappings processed. Errors are logged to Cloud Logging (see [Viewing error logs in Cloud Logging] (https://cloud.google.com/healthcare/docs/how-tos/logging) and [QueryAccessibleData] for a sample log entry).',
  },
)

export const QueryAccessibleDataResponseSchema = t.Object(
  {
    gcsUris: t.Optional(
      t.Array(t.String(), {
        description:
          'List of files, each of which contains a list of data_id(s) that are consented for a specified use in the request.',
      }),
    ),
  },
  {
    description:
      'Response for successful QueryAccessibleData operations. This structure is included in the response upon operation completion.',
  },
)

export const RejectConsentRequestSchema = t.Object(
  {
    consentArtifact: t.Optional(
      t.String({
        description:
          "Optional. The resource name of the Consent artifact that contains documentation of the user's rejection of the draft Consent, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}/consentArtifacts/{consent_artifact_id}`. If the draft Consent had a Consent artifact, this Consent artifact overwrites it.",
      }),
    ),
  },
  {
    description:
      'Rejects the latest revision of the specified Consent by committing a new revision with `state` updated to `REJECTED`. If the latest revision of the given Consent is in the `REJECTED` state, no new revision is committed.',
  },
)

export const RevokeConsentRequestSchema = t.Object(
  {
    consentArtifact: t.Optional(
      t.String({
        description:
          "Optional. The resource name of the Consent artifact that contains proof of the user's revocation of the Consent, of the form `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}/consentArtifacts/{consent_artifact_id}`.",
      }),
    ),
  },
  {
    description:
      'Revokes the latest revision of the specified Consent by committing a new revision with `state` updated to `REVOKED`. If the latest revision of the given Consent is in the `REVOKED` state, no new revision is committed.',
  },
)

export const SearchResourcesRequestSchema = t.Object(
  {
    resourceType: t.Optional(
      t.String({
        description:
          'The FHIR resource type to search, such as Patient or Observation. For a complete list, see the FHIR Resource Index ([DSTU2](https://hl7.org/implement/standards/fhir/DSTU2/resourcelist.html), [STU3](https://hl7.org/implement/standards/fhir/STU3/resourcelist.html), [R4](https://hl7.org/implement/standards/fhir/R4/resourcelist.html)).',
      }),
    ),
  },
  { description: 'Request to search the resources in the specified FHIR store.' },
)

export const SetIamPolicyRequestSchema = t.Object(
  {
    policy: t.Optional(PolicySchema),
    updateMask: t.Optional(
      t.String({
        description:
          'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
      }),
    ),
  },
  { description: 'Request message for `SetIamPolicy` method.' },
)

export const TestIamPermissionsRequestSchema = t.Object(
  {
    permissions: t.Optional(
      t.Array(t.String(), {
        description:
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
      }),
    ),
  },
  { description: 'Request message for `TestIamPermissions` method.' },
)

export const TestIamPermissionsResponseSchema = t.Object(
  {
    permissions: t.Optional(
      t.Array(t.String(), {
        description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
      }),
    ),
  },
  { description: 'Response message for `TestIamPermissions` method.' },
)
