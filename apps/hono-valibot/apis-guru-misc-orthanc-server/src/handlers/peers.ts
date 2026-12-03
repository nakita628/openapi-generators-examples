import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const peersHandler = new Hono()
  .get('/peers', sValidator('query', v.partial(v.object({ expand: v.string() }))), (c) => { throw new Error('Not implemented') })
  .get('/peers/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/peers/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            CertificateFile: v.pipe(
              v.string(),
              v.description('SSL certificate for the HTTPS connections'),
            ),
            CertificateKeyFile: v.pipe(
              v.string(),
              v.description('Key file for the SSL certificate for the HTTPS connections'),
            ),
            CertificateKeyPassword: v.pipe(
              v.string(),
              v.description('Key password for the SSL certificate for the HTTPS connections'),
            ),
            HttpHeaders: v.pipe(
              v.object({}),
              v.description('HTTP headers to be used for the connections to the remote peer'),
            ),
            Password: v.pipe(v.string(), v.description('Password for the credentials')),
            URL: v.pipe(
              v.string(),
              v.description(
                'URL of the root of the REST API of the remote Orthanc peer, for instance `http://localhost:8042/`',
              ),
            ),
            Username: v.pipe(v.string(), v.description('Username for the credentials')),
          }),
        ),
        v.description(''),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/peers/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/peers/:id/configuration', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/peers/:id/store',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            Asynchronous: v.pipe(
              v.boolean(),
              v.description(
                'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
              ),
            ),
            Compress: v.pipe(
              v.boolean(),
              v.description(
                'Whether to compress the DICOM instances using gzip before the actual sending',
              ),
            ),
            Permissive: v.pipe(
              v.boolean(),
              v.description('If `true`, ignore errors during the individual steps of the job.'),
            ),
            Priority: v.pipe(
              v.number(),
              v.description(
                'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
              ),
            ),
            Resources: v.pipe(
              v.array(v.string()),
              v.description(
                'List of the Orthanc identifiers of all the DICOM resources to be sent',
              ),
            ),
            Synchronous: v.pipe(
              v.boolean(),
              v.description(
                'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
              ),
            ),
            Transcode: v.pipe(
              v.string(),
              v.description(
                'Transcode to the provided DICOM transfer syntax before the actual sending',
              ),
            ),
          }),
        ),
        v.description(''),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/peers/:id/store-straight', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/peers/:id/system', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
