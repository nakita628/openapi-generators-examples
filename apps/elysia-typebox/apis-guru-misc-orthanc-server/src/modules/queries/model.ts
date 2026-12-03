import { t, type UnwrapSchema } from 'elysia'

export const QueriesModel = {
  getQueriesResponse200: t.Unknown(),
  getQueriesByIdParams: t.Object({ id: t.String() }),
  getQueriesByIdResponse200: t.Unknown(),
  deleteQueriesByIdParams: t.Object({ id: t.String() }),
  getQueriesByIdAnswersParams: t.Object({ id: t.String() }),
  getQueriesByIdAnswersQuery: t.Object({
    expand: t.Optional(t.String()),
    short: t.Optional(t.Boolean()),
    simplify: t.Optional(t.Boolean()),
  }),
  getQueriesByIdAnswersResponse200: t.Unknown(),
  getQueriesByIdAnswersByIndexParams: t.Object({ id: t.String(), index: t.String() }),
  getQueriesByIdAnswersByIndexResponse200: t.Unknown(),
  getQueriesByIdAnswersByIndexContentParams: t.Object({ id: t.String(), index: t.String() }),
  getQueriesByIdAnswersByIndexContentQuery: t.Object({
    short: t.Optional(t.Boolean()),
    simplify: t.Optional(t.Boolean()),
  }),
  getQueriesByIdAnswersByIndexContentResponse200: t.Unknown(),
  postQueriesByIdAnswersByIndexQueryInstancesParams: t.Object({
    id: t.String(),
    index: t.String(),
  }),
  postQueriesByIdAnswersByIndexQueryInstancesBody: t.Object(
    {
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
          description: 'Timeout for the C-FIND command, in seconds (new in Orthanc 1.9.1)',
        }),
      ),
    },
    { description: '' },
  ),
  postQueriesByIdAnswersByIndexQueryInstancesResponse200: t.Object(
    {
      ID: t.Optional(
        t.Object({}, { description: 'Identifier of the query, to be used with `/queries/{id}`' }),
      ),
      Path: t.Optional(t.Object({}, { description: 'Root path to the query in the REST API' })),
    },
    { description: '' },
  ),
  postQueriesByIdAnswersByIndexQuerySeriesParams: t.Object({ id: t.String(), index: t.String() }),
  postQueriesByIdAnswersByIndexQuerySeriesBody: t.Object(
    {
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
          description: 'Timeout for the C-FIND command, in seconds (new in Orthanc 1.9.1)',
        }),
      ),
    },
    { description: '' },
  ),
  postQueriesByIdAnswersByIndexQuerySeriesResponse200: t.Object(
    {
      ID: t.Optional(
        t.Object({}, { description: 'Identifier of the query, to be used with `/queries/{id}`' }),
      ),
      Path: t.Optional(t.Object({}, { description: 'Root path to the query in the REST API' })),
    },
    { description: '' },
  ),
  postQueriesByIdAnswersByIndexQueryStudiesParams: t.Object({ id: t.String(), index: t.String() }),
  postQueriesByIdAnswersByIndexQueryStudiesBody: t.Object(
    {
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
          description: 'Timeout for the C-FIND command, in seconds (new in Orthanc 1.9.1)',
        }),
      ),
    },
    { description: '' },
  ),
  postQueriesByIdAnswersByIndexQueryStudiesResponse200: t.Object(
    {
      ID: t.Optional(
        t.Object({}, { description: 'Identifier of the query, to be used with `/queries/{id}`' }),
      ),
      Path: t.Optional(t.Object({}, { description: 'Root path to the query in the REST API' })),
    },
    { description: '' },
  ),
  postQueriesByIdAnswersByIndexRetrieveParams: t.Object({ id: t.String(), index: t.String() }),
  postQueriesByIdAnswersByIndexRetrieveBody: t.Object(
    {
      Asynchronous: t.Optional(
        t.Boolean({
          description:
            'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
        }),
      ),
      Full: t.Optional(
        t.Boolean({
          description:
            'If set to `true`, report the DICOM tags in full format (tags indexed by their hexadecimal format, associated with their symbolic name and their value)',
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
      Simplify: t.Optional(
        t.Boolean({
          description:
            'If set to `true`, report the DICOM tags in human-readable format (using the symbolic name of the tags)',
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
            'AET of the target modality. By default, the AET of Orthanc is used, as defined in the `DicomAet` configuration option.',
        }),
      ),
      Timeout: t.Optional(t.Number({ description: 'Timeout for the C-MOVE command, in seconds' })),
    },
    { description: '' },
  ),
  postQueriesByIdAnswersByIndexRetrieveResponse200: t.Object(
    {
      ID: t.Optional(t.String({ description: 'In asynchronous mode, identifier of the job' })),
      Path: t.Optional(
        t.String({ description: 'In asynchronous mode, path to access the job in the REST API' }),
      ),
    },
    { description: '' },
  ),
  getQueriesByIdLevelParams: t.Object({ id: t.String() }),
  getQueriesByIdModalityParams: t.Object({ id: t.String() }),
  getQueriesByIdQueryParams: t.Object({ id: t.String() }),
  getQueriesByIdQueryQuery: t.Object({
    short: t.Optional(t.Boolean()),
    simplify: t.Optional(t.Boolean()),
  }),
  getQueriesByIdQueryResponse200: t.Unknown(),
  postQueriesByIdRetrieveParams: t.Object({ id: t.String() }),
  postQueriesByIdRetrieveBody: t.Object(
    {
      Asynchronous: t.Optional(
        t.Boolean({
          description:
            'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
        }),
      ),
      Full: t.Optional(
        t.Boolean({
          description:
            'If set to `true`, report the DICOM tags in full format (tags indexed by their hexadecimal format, associated with their symbolic name and their value)',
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
      Simplify: t.Optional(
        t.Boolean({
          description:
            'If set to `true`, report the DICOM tags in human-readable format (using the symbolic name of the tags)',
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
            'AET of the target modality. By default, the AET of Orthanc is used, as defined in the `DicomAet` configuration option.',
        }),
      ),
      Timeout: t.Optional(t.Number({ description: 'Timeout for the C-MOVE command, in seconds' })),
    },
    { description: '' },
  ),
  postQueriesByIdRetrieveResponse200: t.Object(
    {
      ID: t.Optional(t.String({ description: 'In asynchronous mode, identifier of the job' })),
      Path: t.Optional(
        t.String({ description: 'In asynchronous mode, path to access the job in the REST API' }),
      ),
    },
    { description: '' },
  ),
} as const

export type QueriesModel = {
  [k in keyof typeof QueriesModel]: UnwrapSchema<(typeof QueriesModel)[k]>
}
