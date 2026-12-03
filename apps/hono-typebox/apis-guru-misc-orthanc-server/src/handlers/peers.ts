import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const peersHandler = new Hono()
  .get(
    '/peers',
    tbValidator('query', Type.Object({ expand: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/peers/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/peers/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          CertificateFile: Type.Optional(
            Type.String({ description: 'SSL certificate for the HTTPS connections' }),
          ),
          CertificateKeyFile: Type.Optional(
            Type.String({
              description: 'Key file for the SSL certificate for the HTTPS connections',
            }),
          ),
          CertificateKeyPassword: Type.Optional(
            Type.String({
              description: 'Key password for the SSL certificate for the HTTPS connections',
            }),
          ),
          HttpHeaders: Type.Optional(
            Type.Object(
              {},
              { description: 'HTTP headers to be used for the connections to the remote peer' },
            ),
          ),
          Password: Type.Optional(Type.String({ description: 'Password for the credentials' })),
          URL: Type.Optional(
            Type.String({
              description:
                'URL of the root of the REST API of the remote Orthanc peer, for instance `http://localhost:8042/`',
            }),
          ),
          Username: Type.Optional(Type.String({ description: 'Username for the credentials' })),
        },
        { description: '' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/peers/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/peers/:id/configuration',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/peers/:id/store',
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
          Compress: Type.Optional(
            Type.Boolean({
              description:
                'Whether to compress the DICOM instances using gzip before the actual sending',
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
            Type.Array(Type.String(), {
              description: 'List of the Orthanc identifiers of all the DICOM resources to be sent',
            }),
          ),
          Synchronous: Type.Optional(
            Type.Boolean({
              description:
                'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
            }),
          ),
          Transcode: Type.Optional(
            Type.String({
              description:
                'Transcode to the provided DICOM transfer syntax before the actual sending',
            }),
          ),
        },
        { description: '' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/peers/:id/store-straight',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/peers/:id/system', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
