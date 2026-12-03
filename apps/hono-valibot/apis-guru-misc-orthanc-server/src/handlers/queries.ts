import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const queriesHandler = new Hono()
  .get('/queries', (c) => { throw new Error('Not implemented') })
  .get('/queries/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/queries/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/queries/:id/answers',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          expand: v.string(),
          short: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          simplify: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/queries/:id/answers/:index',
    sValidator('param', v.object({ id: v.string(), index: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/queries/:id/answers/:index/content',
    sValidator('param', v.object({ id: v.string(), index: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          short: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          simplify: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/queries/:id/answers/:index/query-instances',
    sValidator('param', v.object({ id: v.string(), index: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            Query: v.pipe(
              v.object({}),
              v.description(
                'Associative array containing the filter on the values of the DICOM tags',
              ),
            ),
            Timeout: v.pipe(
              v.number(),
              v.description('Timeout for the C-FIND command, in seconds (new in Orthanc 1.9.1)'),
            ),
          }),
        ),
        v.description(''),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/queries/:id/answers/:index/query-series',
    sValidator('param', v.object({ id: v.string(), index: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            Query: v.pipe(
              v.object({}),
              v.description(
                'Associative array containing the filter on the values of the DICOM tags',
              ),
            ),
            Timeout: v.pipe(
              v.number(),
              v.description('Timeout for the C-FIND command, in seconds (new in Orthanc 1.9.1)'),
            ),
          }),
        ),
        v.description(''),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/queries/:id/answers/:index/query-studies',
    sValidator('param', v.object({ id: v.string(), index: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            Query: v.pipe(
              v.object({}),
              v.description(
                'Associative array containing the filter on the values of the DICOM tags',
              ),
            ),
            Timeout: v.pipe(
              v.number(),
              v.description('Timeout for the C-FIND command, in seconds (new in Orthanc 1.9.1)'),
            ),
          }),
        ),
        v.description(''),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/queries/:id/answers/:index/retrieve',
    sValidator('param', v.object({ id: v.string(), index: v.string() })),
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
            Full: v.pipe(
              v.boolean(),
              v.description(
                'If set to `true`, report the DICOM tags in full format (tags indexed by their hexadecimal format, associated with their symbolic name and their value)',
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
            Simplify: v.pipe(
              v.boolean(),
              v.description(
                'If set to `true`, report the DICOM tags in human-readable format (using the symbolic name of the tags)',
              ),
            ),
            Synchronous: v.pipe(
              v.boolean(),
              v.description(
                'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
              ),
            ),
            TargetAet: v.pipe(
              v.string(),
              v.description(
                'AET of the target modality. By default, the AET of Orthanc is used, as defined in the `DicomAet` configuration option.',
              ),
            ),
            Timeout: v.pipe(
              v.number(),
              v.description('Timeout for the C-MOVE command, in seconds'),
            ),
          }),
        ),
        v.description(''),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/queries/:id/level', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/queries/:id/modality', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/queries/:id/query',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          short: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          simplify: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/queries/:id/retrieve',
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
            Full: v.pipe(
              v.boolean(),
              v.description(
                'If set to `true`, report the DICOM tags in full format (tags indexed by their hexadecimal format, associated with their symbolic name and their value)',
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
            Simplify: v.pipe(
              v.boolean(),
              v.description(
                'If set to `true`, report the DICOM tags in human-readable format (using the symbolic name of the tags)',
              ),
            ),
            Synchronous: v.pipe(
              v.boolean(),
              v.description(
                'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
              ),
            ),
            TargetAet: v.pipe(
              v.string(),
              v.description(
                'AET of the target modality. By default, the AET of Orthanc is used, as defined in the `DicomAet` configuration option.',
              ),
            ),
            Timeout: v.pipe(
              v.number(),
              v.description('Timeout for the C-MOVE command, in seconds'),
            ),
          }),
        ),
        v.description(''),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
