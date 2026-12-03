import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const queriesRouter = t.router({
  getQueries: t.procedure
    .output(type('unknown').describe('JSON array containing the identifiers'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueriesId: t.procedure
    .input(type({ id: 'string' }))
    .output(type('unknown').describe('JSON array containing the list of operations'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQueriesId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getQueriesIdAnswers: t.procedure
    .input(type({ 'expand?': 'string', 'short?': 'boolean', 'simplify?': 'boolean', id: 'string' }))
    .output(
      type('unknown').describe(
        'JSON array containing the indices of the answers, or detailed information about the reported answers (if `expand` argument is provided)',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueriesIdAnswersIndex: t.procedure
    .input(type({ id: 'string', index: 'string' }))
    .output(type('unknown').describe('JSON array containing the list of operations'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueriesIdAnswersIndexContent: t.procedure
    .input(type({ 'short?': 'boolean', 'simplify?': 'boolean', id: 'string', index: 'string' }))
    .output(type('unknown').describe('JSON object containing the DICOM tags of the answer'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueriesIdAnswersIndexQueryInstances: t.procedure
    .input(
      type({
        id: 'string',
        index: 'string',
        'Query?': type({}).describe(
          'Associative array containing the filter on the values of the DICOM tags',
        ),
        'Timeout?': type('number').describe(
          'Timeout for the C-FIND command, in seconds (new in Orthanc 1.9.1)',
        ),
      }),
    )
    .output(
      type({
        'ID?': type({}).describe('Identifier of the query, to be used with `/queries/{id}`'),
        'Path?': type({}).describe('Root path to the query in the REST API'),
      }).describe(''),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueriesIdAnswersIndexQuerySeries: t.procedure
    .input(
      type({
        id: 'string',
        index: 'string',
        'Query?': type({}).describe(
          'Associative array containing the filter on the values of the DICOM tags',
        ),
        'Timeout?': type('number').describe(
          'Timeout for the C-FIND command, in seconds (new in Orthanc 1.9.1)',
        ),
      }),
    )
    .output(
      type({
        'ID?': type({}).describe('Identifier of the query, to be used with `/queries/{id}`'),
        'Path?': type({}).describe('Root path to the query in the REST API'),
      }).describe(''),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueriesIdAnswersIndexQueryStudies: t.procedure
    .input(
      type({
        id: 'string',
        index: 'string',
        'Query?': type({}).describe(
          'Associative array containing the filter on the values of the DICOM tags',
        ),
        'Timeout?': type('number').describe(
          'Timeout for the C-FIND command, in seconds (new in Orthanc 1.9.1)',
        ),
      }),
    )
    .output(
      type({
        'ID?': type({}).describe('Identifier of the query, to be used with `/queries/{id}`'),
        'Path?': type({}).describe('Root path to the query in the REST API'),
      }).describe(''),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueriesIdAnswersIndexRetrieve: t.procedure
    .input(
      type({
        id: 'string',
        index: 'string',
        'Asynchronous?': type('boolean').describe(
          'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
        ),
        'Full?': type('boolean').describe(
          'If set to `true`, report the DICOM tags in full format (tags indexed by their hexadecimal format, associated with their symbolic name and their value)',
        ),
        'Permissive?': type('boolean').describe(
          'If `true`, ignore errors during the individual steps of the job.',
        ),
        'Priority?': type('number').describe(
          'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
        ),
        'Simplify?': type('boolean').describe(
          'If set to `true`, report the DICOM tags in human-readable format (using the symbolic name of the tags)',
        ),
        'Synchronous?': type('boolean').describe(
          'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
        ),
        'TargetAet?': type('string').describe(
          'AET of the target modality. By default, the AET of Orthanc is used, as defined in the `DicomAet` configuration option.',
        ),
        'Timeout?': type('number').describe('Timeout for the C-MOVE command, in seconds'),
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
  getQueriesIdLevel: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getQueriesIdModality: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getQueriesIdQuery: t.procedure
    .input(type({ 'short?': 'boolean', 'simplify?': 'boolean', id: 'string' }))
    .output(type('unknown').describe('Content of the original query'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueriesIdRetrieve: t.procedure
    .input(
      type({
        id: 'string',
        'Asynchronous?': type('boolean').describe(
          'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
        ),
        'Full?': type('boolean').describe(
          'If set to `true`, report the DICOM tags in full format (tags indexed by their hexadecimal format, associated with their symbolic name and their value)',
        ),
        'Permissive?': type('boolean').describe(
          'If `true`, ignore errors during the individual steps of the job.',
        ),
        'Priority?': type('number').describe(
          'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
        ),
        'Simplify?': type('boolean').describe(
          'If set to `true`, report the DICOM tags in human-readable format (using the symbolic name of the tags)',
        ),
        'Synchronous?': type('boolean').describe(
          'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
        ),
        'TargetAet?': type('string').describe(
          'AET of the target modality. By default, the AET of Orthanc is used, as defined in the `DicomAet` configuration option.',
        ),
        'Timeout?': type('number').describe('Timeout for the C-MOVE command, in seconds'),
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
})
