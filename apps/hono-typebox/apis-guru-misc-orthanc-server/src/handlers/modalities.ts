import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const modalitiesHandler = new Hono()
  .get(
    '/modalities',
    tbValidator('query', Type.Object({ expand: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/modalities/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/modalities/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          AET: Type.Optional(Type.String({ description: 'AET of the remote DICOM modality' })),
          AllowEcho: Type.Optional(
            Type.Boolean({
              description: 'Whether to accept C-ECHO SCU commands issued by the remote modality',
            }),
          ),
          AllowFind: Type.Optional(
            Type.Boolean({
              description: 'Whether to accept C-FIND SCU commands issued by the remote modality',
            }),
          ),
          AllowFindWorklist: Type.Optional(
            Type.Boolean({
              description:
                'Whether to accept C-FIND SCU commands for worklists issued by the remote modality',
            }),
          ),
          AllowGet: Type.Optional(
            Type.Boolean({
              description: 'Whether to accept C-GET SCU commands issued by the remote modality',
            }),
          ),
          AllowMove: Type.Optional(
            Type.Boolean({
              description: 'Whether to accept C-MOVE SCU commands issued by the remote modality',
            }),
          ),
          AllowStorageCommitment: Type.Optional(
            Type.Boolean({
              description:
                'Whether to accept storage commitment requests issued by the remote modality',
            }),
          ),
          AllowStore: Type.Optional(
            Type.Boolean({
              description: 'Whether to accept C-STORE SCU commands issued by the remote modality',
            }),
          ),
          AllowTranscoding: Type.Optional(
            Type.Boolean({
              description:
                'Whether to allow transcoding for operations initiated by this modality. This option applies to Orthanc C-GET SCP and to Orthanc C-STORE SCU. It only has an effect if the global option `EnableTranscoding` is set to `true`.',
            }),
          ),
          Host: Type.Optional(
            Type.String({
              description: 'Host address of the remote DICOM modality (typically, an IP address)',
            }),
          ),
          Manufacturer: Type.Optional(
            Type.String({
              description:
                'Manufacturer of the remote DICOM modality (check configuration option `DicomModalities` for possible values',
            }),
          ),
          Port: Type.Optional(
            Type.Number({ description: 'TCP port of the remote DICOM modality' }),
          ),
          UseDicomTls: Type.Optional(
            Type.Boolean({
              description:
                'Whether to use DICOM TLS in the SCU connection initiated by Orthanc (new in Orthanc 1.9.0)',
            }),
          ),
        },
        { description: '' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/modalities/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/modalities/:id/configuration',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/modalities/:id/echo',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          CheckFind: Type.Optional(
            Type.Boolean({
              description:
                'Issue a dummy C-FIND command after the C-GET SCU, in order to check whether the remote modality knows about Orthanc. This field defaults to the value of the `DicomEchoChecksFind` configuration option. New in Orthanc 1.8.1.',
            }),
          ),
          Timeout: Type.Optional(
            Type.Number({ description: 'Timeout for the C-ECHO command, in seconds' }),
          ),
        },
        { description: '' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/modalities/:id/find',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.Any({
        description: 'Associative array containing the query on the values of the DICOM tags',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/modalities/:id/find-instance',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.Any({
        description: 'Associative array containing the query on the values of the DICOM tags',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/modalities/:id/find-patient',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.Any({
        description: 'Associative array containing the query on the values of the DICOM tags',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/modalities/:id/find-series',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.Any({
        description: 'Associative array containing the query on the values of the DICOM tags',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/modalities/:id/find-study',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.Any({
        description: 'Associative array containing the query on the values of the DICOM tags',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/modalities/:id/find-worklist',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          Full: Type.Optional(
            Type.Boolean({
              description:
                'If set to `true`, report the DICOM tags in full format (tags indexed by their hexadecimal format, associated with their symbolic name and their value)',
            }),
          ),
          Query: Type.Optional(
            Type.Object(
              {},
              {
                description:
                  'Associative array containing the filter on the values of the DICOM tags',
              },
            ),
          ),
          Short: Type.Optional(
            Type.Boolean({
              description: 'If set to `true`, report the DICOM tags in hexadecimal format',
            }),
          ),
        },
        { description: '' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/modalities/:id/move',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          Asynchronous: Type.Optional(
            Type.Boolean({
              description:
                'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
            }),
          ),
          Level: Type.Optional(
            Type.String({
              description: 'Level of the query (`Patient`, `Study`, `Series` or `Instance`)',
            }),
          ),
          LocalAet: Type.Optional(
            Type.String({
              description:
                'Local AET that is used for this commands, defaults to `DicomAet` configuration option. Ignored if `DicomModalities` already sets `LocalAet` for this modality.',
            }),
          ),
          Permissive: Type.Optional(
            Type.Boolean({
              description: 'If `true`, ignore errors during the individual steps of the job.',
            }),
          ),
          Priority: Type.Optional(
            Type.Number({
              description:
                'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
            }),
          ),
          Resources: Type.Optional(
            Type.Array(Type.Object({}), {
              description: 'List of queries identifying all the DICOM resources to be sent',
            }),
          ),
          Synchronous: Type.Optional(
            Type.Boolean({
              description:
                'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
            }),
          ),
          TargetAet: Type.Optional(
            Type.String({
              description:
                'Target AET that will be used by the remote DICOM modality as a target for its C-STORE SCU commands, defaults to `DicomAet` configuration option in order to do a simple query/retrieve',
            }),
          ),
          Timeout: Type.Optional(
            Type.Number({ description: 'Timeout for the C-MOVE command, in seconds' }),
          ),
        },
        { description: '' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/modalities/:id/query',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          Level: Type.Optional(
            Type.String({
              description: 'Level of the query (`Patient`, `Study`, `Series` or `Instance`)',
            }),
          ),
          LocalAet: Type.Optional(
            Type.String({
              description:
                'Local AET that is used for this commands, defaults to `DicomAet` configuration option. Ignored if `DicomModalities` already sets `LocalAet` for this modality.',
            }),
          ),
          Normalize: Type.Optional(
            Type.Boolean({
              description:
                'Whether to normalize the query, i.e. whether to wipe out from the query, the DICOM tags that are not applicable for the query-retrieve level of interest',
            }),
          ),
          Query: Type.Optional(
            Type.Object(
              {},
              {
                description:
                  'Associative array containing the filter on the values of the DICOM tags',
              },
            ),
          ),
          Timeout: Type.Optional(
            Type.Number({
              description:
                'Timeout for the C-FIND command and subsequent C-MOVE retrievals, in seconds (new in Orthanc 1.9.1)',
            }),
          ),
        },
        { description: '' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/modalities/:id/storage-commitment',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          DicomInstances: Type.Optional(
            Type.Array(Type.Object({}), {
              description:
                'List of DICOM resources that are not necessarily stored within Orthanc, but that must be checked by storage commitment. This is a list of JSON objects that must contain the `SOPClassUID` and `SOPInstanceUID` fields.',
            }),
          ),
          Resources: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'List of the Orthanc identifiers of the DICOM resources to be checked by storage commitment',
            }),
          ),
          Timeout: Type.Optional(
            Type.Number({
              description: 'Timeout for the storage commitment command (new in Orthanc 1.9.1)',
            }),
          ),
        },
        { description: '' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/modalities/:id/store',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          Asynchronous: Type.Optional(
            Type.Boolean({
              description:
                'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
            }),
          ),
          CalledAet: Type.Optional(
            Type.String({
              description:
                'Called AET that is used for this commands, defaults to `AET` configuration option. Allows you to overwrite the destination AET for a specific operation.',
            }),
          ),
          Host: Type.Optional(
            Type.String({
              description:
                'Host that is used for this commands, defaults to `Host` configuration option. Allows you to overwrite the destination host for a specific operation.',
            }),
          ),
          LocalAet: Type.Optional(
            Type.String({
              description:
                'Local AET that is used for this commands, defaults to `DicomAet` configuration option. Ignored if `DicomModalities` already sets `LocalAet` for this modality.',
            }),
          ),
          MoveOriginatorAet: Type.Optional(
            Type.String({
              description:
                'Move originator AET that is used for this commands, in order to fake a C-MOVE SCU',
            }),
          ),
          MoveOriginatorID: Type.Optional(
            Type.Number({
              description:
                'Move originator ID that is used for this commands, in order to fake a C-MOVE SCU',
            }),
          ),
          Permissive: Type.Optional(
            Type.Boolean({
              description: 'If `true`, ignore errors during the individual steps of the job.',
            }),
          ),
          Port: Type.Optional(
            Type.Number({
              description:
                'Port that is used for this commands, defaults to `Port` configuration option. Allows you to overwrite the destination port for a specific operation.',
            }),
          ),
          Priority: Type.Optional(
            Type.Number({
              description:
                'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
            }),
          ),
          Resources: Type.Optional(
            Type.Array(Type.String(), {
              description: 'List of the Orthanc identifiers of all the DICOM resources to be sent',
            }),
          ),
          StorageCommitment: Type.Optional(
            Type.Boolean({
              description:
                'Whether to chain C-STORE with DICOM storage commitment to validate the success of the transmission: https://book.orthanc-server.com/users/storage-commitment.html#chaining-c-store-with-storage-commitment',
            }),
          ),
          Synchronous: Type.Optional(
            Type.Boolean({
              description:
                'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
            }),
          ),
          Timeout: Type.Optional(
            Type.Number({ description: 'Timeout for the C-STORE command, in seconds' }),
          ),
        },
        { description: '' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/modalities/:id/store-straight',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
