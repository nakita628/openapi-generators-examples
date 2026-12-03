import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const modalitiesHandler = new Hono()
  .get(
    '/modalities',
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/modalities/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/modalities/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z
        .object({
          AET: z.string().meta({ description: 'AET of the remote DICOM modality' }).exactOptional(),
          AllowEcho: z
            .boolean()
            .meta({
              description: 'Whether to accept C-ECHO SCU commands issued by the remote modality',
            })
            .exactOptional(),
          AllowFind: z
            .boolean()
            .meta({
              description: 'Whether to accept C-FIND SCU commands issued by the remote modality',
            })
            .exactOptional(),
          AllowFindWorklist: z
            .boolean()
            .meta({
              description:
                'Whether to accept C-FIND SCU commands for worklists issued by the remote modality',
            })
            .exactOptional(),
          AllowGet: z
            .boolean()
            .meta({
              description: 'Whether to accept C-GET SCU commands issued by the remote modality',
            })
            .exactOptional(),
          AllowMove: z
            .boolean()
            .meta({
              description: 'Whether to accept C-MOVE SCU commands issued by the remote modality',
            })
            .exactOptional(),
          AllowStorageCommitment: z
            .boolean()
            .meta({
              description:
                'Whether to accept storage commitment requests issued by the remote modality',
            })
            .exactOptional(),
          AllowStore: z
            .boolean()
            .meta({
              description: 'Whether to accept C-STORE SCU commands issued by the remote modality',
            })
            .exactOptional(),
          AllowTranscoding: z
            .boolean()
            .meta({
              description:
                'Whether to allow transcoding for operations initiated by this modality. This option applies to Orthanc C-GET SCP and to Orthanc C-STORE SCU. It only has an effect if the global option `EnableTranscoding` is set to `true`.',
            })
            .exactOptional(),
          Host: z
            .string()
            .meta({
              description: 'Host address of the remote DICOM modality (typically, an IP address)',
            })
            .exactOptional(),
          Manufacturer: z
            .string()
            .meta({
              description:
                'Manufacturer of the remote DICOM modality (check configuration option `DicomModalities` for possible values',
            })
            .exactOptional(),
          Port: z
            .number()
            .meta({ description: 'TCP port of the remote DICOM modality' })
            .exactOptional(),
          UseDicomTls: z
            .boolean()
            .meta({
              description:
                'Whether to use DICOM TLS in the SCU connection initiated by Orthanc (new in Orthanc 1.9.0)',
            })
            .exactOptional(),
        })
        .meta({ description: '' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/modalities/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/modalities/:id/configuration',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/modalities/:id/echo',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z
        .object({
          CheckFind: z
            .boolean()
            .meta({
              description:
                'Issue a dummy C-FIND command after the C-GET SCU, in order to check whether the remote modality knows about Orthanc. This field defaults to the value of the `DicomEchoChecksFind` configuration option. New in Orthanc 1.8.1.',
            })
            .exactOptional(),
          Timeout: z
            .number()
            .meta({ description: 'Timeout for the C-ECHO command, in seconds' })
            .exactOptional(),
        })
        .meta({ description: '' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/modalities/:id/find',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z
        .any()
        .meta({
          description: 'Associative array containing the query on the values of the DICOM tags',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/modalities/:id/find-instance',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z
        .any()
        .meta({
          description: 'Associative array containing the query on the values of the DICOM tags',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/modalities/:id/find-patient',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z
        .any()
        .meta({
          description: 'Associative array containing the query on the values of the DICOM tags',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/modalities/:id/find-series',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z
        .any()
        .meta({
          description: 'Associative array containing the query on the values of the DICOM tags',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/modalities/:id/find-study',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z
        .any()
        .meta({
          description: 'Associative array containing the query on the values of the DICOM tags',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/modalities/:id/find-worklist',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z
        .object({
          Full: z
            .boolean()
            .meta({
              description:
                'If set to `true`, report the DICOM tags in full format (tags indexed by their hexadecimal format, associated with their symbolic name and their value)',
            })
            .exactOptional(),
          Query: z
            .object({})
            .meta({
              description:
                'Associative array containing the filter on the values of the DICOM tags',
            })
            .exactOptional(),
          Short: z
            .boolean()
            .meta({ description: 'If set to `true`, report the DICOM tags in hexadecimal format' })
            .exactOptional(),
        })
        .meta({ description: '' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/modalities/:id/move',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z
        .object({
          Asynchronous: z
            .boolean()
            .meta({
              description:
                'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
            })
            .exactOptional(),
          Level: z
            .string()
            .meta({
              description: 'Level of the query (`Patient`, `Study`, `Series` or `Instance`)',
            })
            .exactOptional(),
          LocalAet: z
            .string()
            .meta({
              description:
                'Local AET that is used for this commands, defaults to `DicomAet` configuration option. Ignored if `DicomModalities` already sets `LocalAet` for this modality.',
            })
            .exactOptional(),
          Permissive: z
            .boolean()
            .meta({
              description: 'If `true`, ignore errors during the individual steps of the job.',
            })
            .exactOptional(),
          Priority: z
            .number()
            .meta({
              description:
                'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
            })
            .exactOptional(),
          Resources: z
            .array(z.object({}))
            .meta({ description: 'List of queries identifying all the DICOM resources to be sent' })
            .exactOptional(),
          Synchronous: z
            .boolean()
            .meta({
              description:
                'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
            })
            .exactOptional(),
          TargetAet: z
            .string()
            .meta({
              description:
                'Target AET that will be used by the remote DICOM modality as a target for its C-STORE SCU commands, defaults to `DicomAet` configuration option in order to do a simple query/retrieve',
            })
            .exactOptional(),
          Timeout: z
            .number()
            .meta({ description: 'Timeout for the C-MOVE command, in seconds' })
            .exactOptional(),
        })
        .meta({ description: '' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/modalities/:id/query',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z
        .object({
          Level: z
            .string()
            .meta({
              description: 'Level of the query (`Patient`, `Study`, `Series` or `Instance`)',
            })
            .exactOptional(),
          LocalAet: z
            .string()
            .meta({
              description:
                'Local AET that is used for this commands, defaults to `DicomAet` configuration option. Ignored if `DicomModalities` already sets `LocalAet` for this modality.',
            })
            .exactOptional(),
          Normalize: z
            .boolean()
            .meta({
              description:
                'Whether to normalize the query, i.e. whether to wipe out from the query, the DICOM tags that are not applicable for the query-retrieve level of interest',
            })
            .exactOptional(),
          Query: z
            .object({})
            .meta({
              description:
                'Associative array containing the filter on the values of the DICOM tags',
            })
            .exactOptional(),
          Timeout: z
            .number()
            .meta({
              description:
                'Timeout for the C-FIND command and subsequent C-MOVE retrievals, in seconds (new in Orthanc 1.9.1)',
            })
            .exactOptional(),
        })
        .meta({ description: '' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/modalities/:id/storage-commitment',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z
        .object({
          DicomInstances: z
            .array(z.object({}))
            .meta({
              description:
                'List of DICOM resources that are not necessarily stored within Orthanc, but that must be checked by storage commitment. This is a list of JSON objects that must contain the `SOPClassUID` and `SOPInstanceUID` fields.',
            })
            .exactOptional(),
          Resources: z
            .array(z.string())
            .meta({
              description:
                'List of the Orthanc identifiers of the DICOM resources to be checked by storage commitment',
            })
            .exactOptional(),
          Timeout: z
            .number()
            .meta({
              description: 'Timeout for the storage commitment command (new in Orthanc 1.9.1)',
            })
            .exactOptional(),
        })
        .meta({ description: '' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/modalities/:id/store',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z
        .object({
          Asynchronous: z
            .boolean()
            .meta({
              description:
                'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
            })
            .exactOptional(),
          CalledAet: z
            .string()
            .meta({
              description:
                'Called AET that is used for this commands, defaults to `AET` configuration option. Allows you to overwrite the destination AET for a specific operation.',
            })
            .exactOptional(),
          Host: z
            .string()
            .meta({
              description:
                'Host that is used for this commands, defaults to `Host` configuration option. Allows you to overwrite the destination host for a specific operation.',
            })
            .exactOptional(),
          LocalAet: z
            .string()
            .meta({
              description:
                'Local AET that is used for this commands, defaults to `DicomAet` configuration option. Ignored if `DicomModalities` already sets `LocalAet` for this modality.',
            })
            .exactOptional(),
          MoveOriginatorAet: z
            .string()
            .meta({
              description:
                'Move originator AET that is used for this commands, in order to fake a C-MOVE SCU',
            })
            .exactOptional(),
          MoveOriginatorID: z
            .number()
            .meta({
              description:
                'Move originator ID that is used for this commands, in order to fake a C-MOVE SCU',
            })
            .exactOptional(),
          Permissive: z
            .boolean()
            .meta({
              description: 'If `true`, ignore errors during the individual steps of the job.',
            })
            .exactOptional(),
          Port: z
            .number()
            .meta({
              description:
                'Port that is used for this commands, defaults to `Port` configuration option. Allows you to overwrite the destination port for a specific operation.',
            })
            .exactOptional(),
          Priority: z
            .number()
            .meta({
              description:
                'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
            })
            .exactOptional(),
          Resources: z
            .array(z.string())
            .meta({
              description: 'List of the Orthanc identifiers of all the DICOM resources to be sent',
            })
            .exactOptional(),
          StorageCommitment: z
            .boolean()
            .meta({
              description:
                'Whether to chain C-STORE with DICOM storage commitment to validate the success of the transmission: https://book.orthanc-server.com/users/storage-commitment.html#chaining-c-store-with-storage-commitment',
            })
            .exactOptional(),
          Synchronous: z
            .boolean()
            .meta({
              description:
                'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
            })
            .exactOptional(),
          Timeout: z
            .number()
            .meta({ description: 'Timeout for the C-STORE command, in seconds' })
            .exactOptional(),
        })
        .meta({ description: '' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/modalities/:id/store-straight',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
