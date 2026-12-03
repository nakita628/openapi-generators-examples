import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const peersRouter = t.router({
  getPeers: t.procedure
    .input(type({ 'expand?': 'string' }))
    .output(
      type('unknown').describe(
        'JSON array containing either the identifiers of the peers, or detailed information about the peers (if `expand` argument is provided)',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPeersId: t.procedure
    .input(type({ id: 'string' }))
    .output(type('unknown').describe('List of the available operations'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPeersId: t.procedure
    .input(
      type({
        id: 'string',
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePeersId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPeersIdConfiguration: t.procedure
    .input(type({ id: 'string' }))
    .output(type('unknown').describe('Configuration of the peer'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPeersIdStore: t.procedure
    .input(
      type({
        id: 'string',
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
      }),
    )
    .output(
      type({
        'ID?': type('string').describe('In asynchronous mode, identifier of the job'),
        'Path?': type('string').describe(
          'In asynchronous mode, path to access the job in the REST API',
        ),
      }).describe(''),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPeersIdStoreStraight: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type({
        'ID?': type('string').describe(
          'Orthanc identifier of the DICOM instance in the remote Orthanc peer',
        ),
        'ParentPatient?': type('string').describe(
          'Orthanc identifier of the parent patient in the remote Orthanc peer',
        ),
        'ParentSeries?': type('string').describe(
          'Orthanc identifier of the parent series in the remote Orthanc peer',
        ),
        'ParentStudy?': type('string').describe(
          'Orthanc identifier of the parent study in the remote Orthanc peer',
        ),
        'Path?': type('string').describe('Path to the DICOM instance in the remote Orthanc server'),
        'Status?': type('string').describe('Status of the store operation'),
      }).describe(''),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPeersIdSystem: t.procedure
    .input(type({ id: 'string' }))
    .output(type('unknown').describe('System information about the peer'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
