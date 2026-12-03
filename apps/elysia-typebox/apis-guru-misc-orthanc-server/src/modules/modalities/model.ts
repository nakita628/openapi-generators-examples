import { t, type UnwrapSchema } from 'elysia'

export const ModalitiesModel = {
  getModalitiesQuery: t.Object({ expand: t.Optional(t.String()) }),
  getModalitiesResponse200: t.Unknown(),
  getModalitiesByIdParams: t.Object({ id: t.String() }),
  getModalitiesByIdResponse200: t.Unknown(),
  putModalitiesByIdParams: t.Object({ id: t.String() }),
  putModalitiesByIdBody: t.Object(
    {
      AET: t.Optional(t.String({ description: 'AET of the remote DICOM modality' })),
      AllowEcho: t.Optional(
        t.Boolean({
          description: 'Whether to accept C-ECHO SCU commands issued by the remote modality',
        }),
      ),
      AllowFind: t.Optional(
        t.Boolean({
          description: 'Whether to accept C-FIND SCU commands issued by the remote modality',
        }),
      ),
      AllowFindWorklist: t.Optional(
        t.Boolean({
          description:
            'Whether to accept C-FIND SCU commands for worklists issued by the remote modality',
        }),
      ),
      AllowGet: t.Optional(
        t.Boolean({
          description: 'Whether to accept C-GET SCU commands issued by the remote modality',
        }),
      ),
      AllowMove: t.Optional(
        t.Boolean({
          description: 'Whether to accept C-MOVE SCU commands issued by the remote modality',
        }),
      ),
      AllowStorageCommitment: t.Optional(
        t.Boolean({
          description:
            'Whether to accept storage commitment requests issued by the remote modality',
        }),
      ),
      AllowStore: t.Optional(
        t.Boolean({
          description: 'Whether to accept C-STORE SCU commands issued by the remote modality',
        }),
      ),
      AllowTranscoding: t.Optional(
        t.Boolean({
          description:
            'Whether to allow transcoding for operations initiated by this modality. This option applies to Orthanc C-GET SCP and to Orthanc C-STORE SCU. It only has an effect if the global option `EnableTranscoding` is set to `true`.',
        }),
      ),
      Host: t.Optional(
        t.String({
          description: 'Host address of the remote DICOM modality (typically, an IP address)',
        }),
      ),
      Manufacturer: t.Optional(
        t.String({
          description:
            'Manufacturer of the remote DICOM modality (check configuration option `DicomModalities` for possible values',
        }),
      ),
      Port: t.Optional(t.Number({ description: 'TCP port of the remote DICOM modality' })),
      UseDicomTls: t.Optional(
        t.Boolean({
          description:
            'Whether to use DICOM TLS in the SCU connection initiated by Orthanc (new in Orthanc 1.9.0)',
        }),
      ),
    },
    { description: '' },
  ),
  deleteModalitiesByIdParams: t.Object({ id: t.String() }),
  getModalitiesByIdConfigurationParams: t.Object({ id: t.String() }),
  getModalitiesByIdConfigurationResponse200: t.Unknown(),
  postModalitiesByIdEchoParams: t.Object({ id: t.String() }),
  postModalitiesByIdEchoBody: t.Object(
    {
      CheckFind: t.Optional(
        t.Boolean({
          description:
            'Issue a dummy C-FIND command after the C-GET SCU, in order to check whether the remote modality knows about Orthanc. This field defaults to the value of the `DicomEchoChecksFind` configuration option. New in Orthanc 1.8.1.',
        }),
      ),
      Timeout: t.Optional(t.Number({ description: 'Timeout for the C-ECHO command, in seconds' })),
    },
    { description: '' },
  ),
  postModalitiesByIdFindParams: t.Object({ id: t.String() }),
  postModalitiesByIdFindBody: t.Unknown(),
  postModalitiesByIdFindResponse200: t.Unknown(),
  postModalitiesByIdFindInstanceParams: t.Object({ id: t.String() }),
  postModalitiesByIdFindInstanceBody: t.Unknown(),
  postModalitiesByIdFindInstanceResponse200: t.Unknown(),
  postModalitiesByIdFindPatientParams: t.Object({ id: t.String() }),
  postModalitiesByIdFindPatientBody: t.Unknown(),
  postModalitiesByIdFindPatientResponse200: t.Unknown(),
  postModalitiesByIdFindSeriesParams: t.Object({ id: t.String() }),
  postModalitiesByIdFindSeriesBody: t.Unknown(),
  postModalitiesByIdFindSeriesResponse200: t.Unknown(),
  postModalitiesByIdFindStudyParams: t.Object({ id: t.String() }),
  postModalitiesByIdFindStudyBody: t.Unknown(),
  postModalitiesByIdFindStudyResponse200: t.Unknown(),
  postModalitiesByIdFindWorklistParams: t.Object({ id: t.String() }),
  postModalitiesByIdFindWorklistBody: t.Object(
    {
      Full: t.Optional(
        t.Boolean({
          description:
            'If set to `true`, report the DICOM tags in full format (tags indexed by their hexadecimal format, associated with their symbolic name and their value)',
        }),
      ),
      Query: t.Optional(
        t.Object(
          {},
          {
            description: 'Associative array containing the filter on the values of the DICOM tags',
          },
        ),
      ),
      Short: t.Optional(
        t.Boolean({ description: 'If set to `true`, report the DICOM tags in hexadecimal format' }),
      ),
    },
    { description: '' },
  ),
  postModalitiesByIdFindWorklistResponse200: t.Unknown(),
  postModalitiesByIdMoveParams: t.Object({ id: t.String() }),
  postModalitiesByIdMoveBody: t.Object(
    {
      Asynchronous: t.Optional(
        t.Boolean({
          description:
            'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
        }),
      ),
      Level: t.Optional(
        t.String({
          description: 'Level of the query (`Patient`, `Study`, `Series` or `Instance`)',
        }),
      ),
      LocalAet: t.Optional(
        t.String({
          description:
            'Local AET that is used for this commands, defaults to `DicomAet` configuration option. Ignored if `DicomModalities` already sets `LocalAet` for this modality.',
        }),
      ),
      Permissive: t.Optional(
        t.Boolean({
          description: 'If `true`, ignore errors during the individual steps of the job.',
        }),
      ),
      Priority: t.Optional(
        t.Number({
          description:
            'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
        }),
      ),
      Resources: t.Optional(
        t.Array(t.Object({}), {
          description: 'List of queries identifying all the DICOM resources to be sent',
        }),
      ),
      Synchronous: t.Optional(
        t.Boolean({
          description:
            'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
        }),
      ),
      TargetAet: t.Optional(
        t.String({
          description:
            'Target AET that will be used by the remote DICOM modality as a target for its C-STORE SCU commands, defaults to `DicomAet` configuration option in order to do a simple query/retrieve',
        }),
      ),
      Timeout: t.Optional(t.Number({ description: 'Timeout for the C-MOVE command, in seconds' })),
    },
    { description: '' },
  ),
  postModalitiesByIdMoveResponse200: t.Object(
    {
      ID: t.Optional(t.String({ description: 'In asynchronous mode, identifier of the job' })),
      Path: t.Optional(
        t.String({ description: 'In asynchronous mode, path to access the job in the REST API' }),
      ),
    },
    { description: '' },
  ),
  postModalitiesByIdQueryParams: t.Object({ id: t.String() }),
  postModalitiesByIdQueryBody: t.Object(
    {
      Level: t.Optional(
        t.String({
          description: 'Level of the query (`Patient`, `Study`, `Series` or `Instance`)',
        }),
      ),
      LocalAet: t.Optional(
        t.String({
          description:
            'Local AET that is used for this commands, defaults to `DicomAet` configuration option. Ignored if `DicomModalities` already sets `LocalAet` for this modality.',
        }),
      ),
      Normalize: t.Optional(
        t.Boolean({
          description:
            'Whether to normalize the query, i.e. whether to wipe out from the query, the DICOM tags that are not applicable for the query-retrieve level of interest',
        }),
      ),
      Query: t.Optional(
        t.Object(
          {},
          {
            description: 'Associative array containing the filter on the values of the DICOM tags',
          },
        ),
      ),
      Timeout: t.Optional(
        t.Number({
          description:
            'Timeout for the C-FIND command and subsequent C-MOVE retrievals, in seconds (new in Orthanc 1.9.1)',
        }),
      ),
    },
    { description: '' },
  ),
  postModalitiesByIdQueryResponse200: t.Object(
    {
      ID: t.Optional(
        t.Object({}, { description: 'Identifier of the query, to be used with `/queries/{id}`' }),
      ),
      Path: t.Optional(t.Object({}, { description: 'Root path to the query in the REST API' })),
    },
    { description: '' },
  ),
  postModalitiesByIdStorageCommitmentParams: t.Object({ id: t.String() }),
  postModalitiesByIdStorageCommitmentBody: t.Object(
    {
      DicomInstances: t.Optional(
        t.Array(t.Object({}), {
          description:
            'List of DICOM resources that are not necessarily stored within Orthanc, but that must be checked by storage commitment. This is a list of JSON objects that must contain the `SOPClassUID` and `SOPInstanceUID` fields.',
        }),
      ),
      Resources: t.Optional(
        t.Array(t.String(), {
          description:
            'List of the Orthanc identifiers of the DICOM resources to be checked by storage commitment',
        }),
      ),
      Timeout: t.Optional(
        t.Number({
          description: 'Timeout for the storage commitment command (new in Orthanc 1.9.1)',
        }),
      ),
    },
    { description: '' },
  ),
  postModalitiesByIdStorageCommitmentResponse200: t.Object(
    {
      ID: t.Optional(
        t.Object(
          {},
          {
            description:
              'Identifier of the storage commitment report, to be used with `/storage-commitment/{id}`',
          },
        ),
      ),
      Path: t.Optional(
        t.Object({}, { description: 'Root path to the storage commitment report in the REST API' }),
      ),
    },
    { description: '' },
  ),
  postModalitiesByIdStoreParams: t.Object({ id: t.String() }),
  postModalitiesByIdStoreBody: t.Object(
    {
      Asynchronous: t.Optional(
        t.Boolean({
          description:
            'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
        }),
      ),
      CalledAet: t.Optional(
        t.String({
          description:
            'Called AET that is used for this commands, defaults to `AET` configuration option. Allows you to overwrite the destination AET for a specific operation.',
        }),
      ),
      Host: t.Optional(
        t.String({
          description:
            'Host that is used for this commands, defaults to `Host` configuration option. Allows you to overwrite the destination host for a specific operation.',
        }),
      ),
      LocalAet: t.Optional(
        t.String({
          description:
            'Local AET that is used for this commands, defaults to `DicomAet` configuration option. Ignored if `DicomModalities` already sets `LocalAet` for this modality.',
        }),
      ),
      MoveOriginatorAet: t.Optional(
        t.String({
          description:
            'Move originator AET that is used for this commands, in order to fake a C-MOVE SCU',
        }),
      ),
      MoveOriginatorID: t.Optional(
        t.Number({
          description:
            'Move originator ID that is used for this commands, in order to fake a C-MOVE SCU',
        }),
      ),
      Permissive: t.Optional(
        t.Boolean({
          description: 'If `true`, ignore errors during the individual steps of the job.',
        }),
      ),
      Port: t.Optional(
        t.Number({
          description:
            'Port that is used for this commands, defaults to `Port` configuration option. Allows you to overwrite the destination port for a specific operation.',
        }),
      ),
      Priority: t.Optional(
        t.Number({
          description:
            'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
        }),
      ),
      Resources: t.Optional(
        t.Array(t.String(), {
          description: 'List of the Orthanc identifiers of all the DICOM resources to be sent',
        }),
      ),
      StorageCommitment: t.Optional(
        t.Boolean({
          description:
            'Whether to chain C-STORE with DICOM storage commitment to validate the success of the transmission: https://book.orthanc-server.com/users/storage-commitment.html#chaining-c-store-with-storage-commitment',
        }),
      ),
      Synchronous: t.Optional(
        t.Boolean({
          description:
            'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
        }),
      ),
      Timeout: t.Optional(t.Number({ description: 'Timeout for the C-STORE command, in seconds' })),
    },
    { description: '' },
  ),
  postModalitiesByIdStoreResponse200: t.Object(
    {
      ID: t.Optional(t.String({ description: 'In asynchronous mode, identifier of the job' })),
      Path: t.Optional(
        t.String({ description: 'In asynchronous mode, path to access the job in the REST API' }),
      ),
    },
    { description: '' },
  ),
  postModalitiesByIdStoreStraightParams: t.Object({ id: t.String() }),
  postModalitiesByIdStoreStraightResponse200: t.Object(
    {
      SOPClassUID: t.Optional(
        t.String({
          description: 'SOP class UID of the DICOM instance, if the C-STORE SCU has succeeded',
        }),
      ),
      SOPInstanceUID: t.Optional(
        t.String({
          description: 'SOP instance UID of the DICOM instance, if the C-STORE SCU has succeeded',
        }),
      ),
    },
    { description: '' },
  ),
} as const

export type ModalitiesModel = {
  [k in keyof typeof ModalitiesModel]: UnwrapSchema<(typeof ModalitiesModel)[k]>
}
