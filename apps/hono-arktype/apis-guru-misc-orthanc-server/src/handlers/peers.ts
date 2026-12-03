import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const peersHandler = new Hono()
  .get('/peers', sValidator('query', type({ 'expand?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/peers/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/peers/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'json',
      type({
        'CertificateFile?': type('string').describe('SSL certificate for the HTTPS connections'),
        'CertificateKeyFile?': type('string').describe(
          'Key file for the SSL certificate for the HTTPS connections',
        ),
        'CertificateKeyPassword?': type('string').describe(
          'Key password for the SSL certificate for the HTTPS connections',
        ),
        'HttpHeaders?': type({}).describe(
          'HTTP headers to be used for the connections to the remote peer',
        ),
        'Password?': type('string').describe('Password for the credentials'),
        'URL?': type('string').describe(
          'URL of the root of the REST API of the remote Orthanc peer, for instance `http://localhost:8042/`',
        ),
        'Username?': type('string').describe('Username for the credentials'),
      }).describe(''),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/peers/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/peers/:id/configuration', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/peers/:id/store',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'json',
      type({
        'Asynchronous?': type('boolean').describe(
          'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
        ),
        'Compress?': type('boolean').describe(
          'Whether to compress the DICOM instances using gzip before the actual sending',
        ),
        'Permissive?': type('boolean').describe(
          'If `true`, ignore errors during the individual steps of the job.',
        ),
        'Priority?': type('number').describe(
          'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
        ),
        'Resources?': type('string[]').describe(
          'List of the Orthanc identifiers of all the DICOM resources to be sent',
        ),
        'Synchronous?': type('boolean').describe(
          'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
        ),
        'Transcode?': type('string').describe(
          'Transcode to the provided DICOM transfer syntax before the actual sending',
        ),
      }).describe(''),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/peers/:id/store-straight', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/peers/:id/system', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
