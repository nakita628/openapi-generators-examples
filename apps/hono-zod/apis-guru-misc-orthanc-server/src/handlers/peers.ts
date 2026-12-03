import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const peersHandler = new Hono()
  .get('/peers', sValidator('query', z.object({ expand: z.string().exactOptional() })), (c) => { throw new Error('Not implemented') })
  .get('/peers/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/peers/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z
        .object({
          CertificateFile: z
            .string()
            .meta({ description: 'SSL certificate for the HTTPS connections' })
            .exactOptional(),
          CertificateKeyFile: z
            .string()
            .meta({ description: 'Key file for the SSL certificate for the HTTPS connections' })
            .exactOptional(),
          CertificateKeyPassword: z
            .string()
            .meta({ description: 'Key password for the SSL certificate for the HTTPS connections' })
            .exactOptional(),
          HttpHeaders: z
            .object({})
            .meta({ description: 'HTTP headers to be used for the connections to the remote peer' })
            .exactOptional(),
          Password: z
            .string()
            .meta({ description: 'Password for the credentials' })
            .exactOptional(),
          URL: z
            .string()
            .meta({
              description:
                'URL of the root of the REST API of the remote Orthanc peer, for instance `http://localhost:8042/`',
            })
            .exactOptional(),
          Username: z
            .string()
            .meta({ description: 'Username for the credentials' })
            .exactOptional(),
        })
        .meta({ description: '' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/peers/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/peers/:id/configuration', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/peers/:id/store',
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
          Compress: z
            .boolean()
            .meta({
              description:
                'Whether to compress the DICOM instances using gzip before the actual sending',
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
            .array(z.string())
            .meta({
              description: 'List of the Orthanc identifiers of all the DICOM resources to be sent',
            })
            .exactOptional(),
          Synchronous: z
            .boolean()
            .meta({
              description:
                'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
            })
            .exactOptional(),
          Transcode: z
            .string()
            .meta({
              description:
                'Transcode to the provided DICOM transfer syntax before the actual sending',
            })
            .exactOptional(),
        })
        .meta({ description: '' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/peers/:id/store-straight', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/peers/:id/system', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
