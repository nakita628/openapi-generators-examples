import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const queriesHandler = new Hono()
  .get('/queries', (c) => { throw new Error('Not implemented') })
  .get('/queries/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/queries/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/queries/:id/answers',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        expand: z.string().exactOptional(),
        short: z.stringbool().exactOptional(),
        simplify: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/queries/:id/answers/:index',
    sValidator('param', z.object({ id: z.string(), index: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/queries/:id/answers/:index/content',
    sValidator('param', z.object({ id: z.string(), index: z.string() })),
    sValidator(
      'query',
      z.object({ short: z.stringbool().exactOptional(), simplify: z.stringbool().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/queries/:id/answers/:index/query-instances',
    sValidator('param', z.object({ id: z.string(), index: z.string() })),
    sValidator(
      'json',
      z
        .object({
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
              description: 'Timeout for the C-FIND command, in seconds (new in Orthanc 1.9.1)',
            })
            .exactOptional(),
        })
        .meta({ description: '' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/queries/:id/answers/:index/query-series',
    sValidator('param', z.object({ id: z.string(), index: z.string() })),
    sValidator(
      'json',
      z
        .object({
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
              description: 'Timeout for the C-FIND command, in seconds (new in Orthanc 1.9.1)',
            })
            .exactOptional(),
        })
        .meta({ description: '' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/queries/:id/answers/:index/query-studies',
    sValidator('param', z.object({ id: z.string(), index: z.string() })),
    sValidator(
      'json',
      z
        .object({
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
              description: 'Timeout for the C-FIND command, in seconds (new in Orthanc 1.9.1)',
            })
            .exactOptional(),
        })
        .meta({ description: '' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/queries/:id/answers/:index/retrieve',
    sValidator('param', z.object({ id: z.string(), index: z.string() })),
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
          Full: z
            .boolean()
            .meta({
              description:
                'If set to `true`, report the DICOM tags in full format (tags indexed by their hexadecimal format, associated with their symbolic name and their value)',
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
          Simplify: z
            .boolean()
            .meta({
              description:
                'If set to `true`, report the DICOM tags in human-readable format (using the symbolic name of the tags)',
            })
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
                'AET of the target modality. By default, the AET of Orthanc is used, as defined in the `DicomAet` configuration option.',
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
  .get('/queries/:id/level', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/queries/:id/modality', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/queries/:id/query',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({ short: z.stringbool().exactOptional(), simplify: z.stringbool().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/queries/:id/retrieve',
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
          Full: z
            .boolean()
            .meta({
              description:
                'If set to `true`, report the DICOM tags in full format (tags indexed by their hexadecimal format, associated with their symbolic name and their value)',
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
          Simplify: z
            .boolean()
            .meta({
              description:
                'If set to `true`, report the DICOM tags in human-readable format (using the symbolic name of the tags)',
            })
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
                'AET of the target modality. By default, the AET of Orthanc is used, as defined in the `DicomAet` configuration option.',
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
