import { t, type UnwrapSchema } from 'elysia'

export const PeersModel = {
  getPeersQuery: t.Object({ expand: t.Optional(t.String()) }),
  getPeersResponse200: t.Unknown(),
  getPeersByIdParams: t.Object({ id: t.String() }),
  getPeersByIdResponse200: t.Unknown(),
  putPeersByIdParams: t.Object({ id: t.String() }),
  putPeersByIdBody: t.Object(
    {
      CertificateFile: t.Optional(
        t.String({ description: 'SSL certificate for the HTTPS connections' }),
      ),
      CertificateKeyFile: t.Optional(
        t.String({ description: 'Key file for the SSL certificate for the HTTPS connections' }),
      ),
      CertificateKeyPassword: t.Optional(
        t.String({ description: 'Key password for the SSL certificate for the HTTPS connections' }),
      ),
      HttpHeaders: t.Optional(
        t.Object(
          {},
          { description: 'HTTP headers to be used for the connections to the remote peer' },
        ),
      ),
      Password: t.Optional(t.String({ description: 'Password for the credentials' })),
      URL: t.Optional(
        t.String({
          description:
            'URL of the root of the REST API of the remote Orthanc peer, for instance `http://localhost:8042/`',
        }),
      ),
      Username: t.Optional(t.String({ description: 'Username for the credentials' })),
    },
    { description: '' },
  ),
  deletePeersByIdParams: t.Object({ id: t.String() }),
  getPeersByIdConfigurationParams: t.Object({ id: t.String() }),
  getPeersByIdConfigurationResponse200: t.Unknown(),
  postPeersByIdStoreParams: t.Object({ id: t.String() }),
  postPeersByIdStoreBody: t.Object(
    {
      Asynchronous: t.Optional(
        t.Boolean({
          description:
            'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
        }),
      ),
      Compress: t.Optional(
        t.Boolean({
          description:
            'Whether to compress the DICOM instances using gzip before the actual sending',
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
        t.Array(t.String(), {
          description: 'List of the Orthanc identifiers of all the DICOM resources to be sent',
        }),
      ),
      Synchronous: t.Optional(
        t.Boolean({
          description:
            'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
        }),
      ),
      Transcode: t.Optional(
        t.String({
          description: 'Transcode to the provided DICOM transfer syntax before the actual sending',
        }),
      ),
    },
    { description: '' },
  ),
  postPeersByIdStoreResponse200: t.Object(
    {
      ID: t.Optional(t.String({ description: 'In asynchronous mode, identifier of the job' })),
      Path: t.Optional(
        t.String({ description: 'In asynchronous mode, path to access the job in the REST API' }),
      ),
    },
    { description: '' },
  ),
  postPeersByIdStoreStraightParams: t.Object({ id: t.String() }),
  postPeersByIdStoreStraightResponse200: t.Object(
    {
      ID: t.Optional(
        t.String({
          description: 'Orthanc identifier of the DICOM instance in the remote Orthanc peer',
        }),
      ),
      ParentPatient: t.Optional(
        t.String({
          description: 'Orthanc identifier of the parent patient in the remote Orthanc peer',
        }),
      ),
      ParentSeries: t.Optional(
        t.String({
          description: 'Orthanc identifier of the parent series in the remote Orthanc peer',
        }),
      ),
      ParentStudy: t.Optional(
        t.String({
          description: 'Orthanc identifier of the parent study in the remote Orthanc peer',
        }),
      ),
      Path: t.Optional(
        t.String({ description: 'Path to the DICOM instance in the remote Orthanc server' }),
      ),
      Status: t.Optional(t.String({ description: 'Status of the store operation' })),
    },
    { description: '' },
  ),
  getPeersByIdSystemParams: t.Object({ id: t.String() }),
  getPeersByIdSystemResponse200: t.Unknown(),
} as const

export type PeersModel = { [k in keyof typeof PeersModel]: UnwrapSchema<(typeof PeersModel)[k]> }
