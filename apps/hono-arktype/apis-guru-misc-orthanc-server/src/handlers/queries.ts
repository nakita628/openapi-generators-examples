import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const queriesHandler = new Hono()
  .get('/queries', (c) => { throw new Error('Not implemented') })
  .get('/queries/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/queries/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/queries/:id/answers',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'expand?': 'string',
        'short?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'simplify?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/queries/:id/answers/:index',
    sValidator('param', type({ id: 'string', index: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/queries/:id/answers/:index/content',
    sValidator('param', type({ id: 'string', index: 'string' })),
    sValidator(
      'query',
      type({
        'short?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'simplify?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/queries/:id/answers/:index/query-instances',
    sValidator('param', type({ id: 'string', index: 'string' })),
    sValidator(
      'json',
      type({
        'Query?': type({}).describe(
          'Associative array containing the filter on the values of the DICOM tags',
        ),
        'Timeout?': type('number').describe(
          'Timeout for the C-FIND command, in seconds (new in Orthanc 1.9.1)',
        ),
      }).describe(''),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/queries/:id/answers/:index/query-series',
    sValidator('param', type({ id: 'string', index: 'string' })),
    sValidator(
      'json',
      type({
        'Query?': type({}).describe(
          'Associative array containing the filter on the values of the DICOM tags',
        ),
        'Timeout?': type('number').describe(
          'Timeout for the C-FIND command, in seconds (new in Orthanc 1.9.1)',
        ),
      }).describe(''),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/queries/:id/answers/:index/query-studies',
    sValidator('param', type({ id: 'string', index: 'string' })),
    sValidator(
      'json',
      type({
        'Query?': type({}).describe(
          'Associative array containing the filter on the values of the DICOM tags',
        ),
        'Timeout?': type('number').describe(
          'Timeout for the C-FIND command, in seconds (new in Orthanc 1.9.1)',
        ),
      }).describe(''),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/queries/:id/answers/:index/retrieve',
    sValidator('param', type({ id: 'string', index: 'string' })),
    sValidator(
      'json',
      type({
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
      }).describe(''),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/queries/:id/level', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/queries/:id/modality', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/queries/:id/query',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'short?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'simplify?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/queries/:id/retrieve',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'json',
      type({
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
      }).describe(''),
    ),
    (c) => { throw new Error('Not implemented') },
  )
