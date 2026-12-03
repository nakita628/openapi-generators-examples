import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ImageAnalysisRequestSchema } from '../components'

export const imagesHandler = new Hono()
  .get(
    '/images',
    sValidator(
      'query',
      type({
        'history?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'fulltag?': 'string',
        'image_status?': "'all' | 'active' | 'deleting'",
        'analysis_status?': "'not_analyzed' | 'analyzed' | 'analyzing' | 'analysis_failed'",
      }),
    ),
    sValidator('header', type({ 'x-anchore-account?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/images',
    sValidator(
      'query',
      type({
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'autosubscribe?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'x-anchore-account?': 'string' })),
    sValidator('json', ImageAnalysisRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/images',
    sValidator(
      'query',
      type({
        imageDigests: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'x-anchore-account?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/by_id/:imageId',
    sValidator('param', type({ imageId: 'string' })),
    sValidator('header', type({ 'x-anchore-account?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/images/by_id/:imageId',
    sValidator('param', type({ imageId: 'string' })),
    sValidator(
      'query',
      type({
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'x-anchore-account?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/by_id/:imageId/check',
    sValidator('param', type({ imageId: 'string' })),
    sValidator(
      'query',
      type({
        'policyId?': 'string',
        tag: 'string',
        'detail?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'history?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'x-anchore-account?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/by_id/:imageId/content',
    sValidator('param', type({ imageId: 'string' })),
    sValidator('header', type({ 'x-anchore-account?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/by_id/:imageId/content/files',
    sValidator('param', type({ imageId: 'string' })),
    sValidator('header', type({ 'x-anchore-account?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/by_id/:imageId/content/java',
    sValidator('param', type({ imageId: 'string' })),
    sValidator('header', type({ 'x-anchore-account?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/by_id/:imageId/content/:ctype',
    sValidator('param', type({ imageId: 'string', ctype: 'string' })),
    sValidator('header', type({ 'x-anchore-account?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/by_id/:imageId/vuln',
    sValidator('param', type({ imageId: 'string' })),
    sValidator('header', type({ 'x-anchore-account?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/by_id/:imageId/vuln/:vtype',
    sValidator('param', type({ imageId: 'string', vtype: 'string' })),
    sValidator('header', type({ 'x-anchore-account?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/:imageDigest',
    sValidator('param', type({ imageDigest: 'string' })),
    sValidator('header', type({ 'x-anchore-account?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/images/:imageDigest',
    sValidator('param', type({ imageDigest: 'string' })),
    sValidator(
      'query',
      type({
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'x-anchore-account?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/:imageDigest/artifacts/file_content_search',
    sValidator('param', type({ imageDigest: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/:imageDigest/artifacts/retrieved_files',
    sValidator('param', type({ imageDigest: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/:imageDigest/artifacts/secret_search',
    sValidator('param', type({ imageDigest: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/:imageDigest/check',
    sValidator('param', type({ imageDigest: 'string' })),
    sValidator(
      'query',
      type({
        'policyId?': 'string',
        tag: 'string',
        'detail?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'history?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'interactive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'x-anchore-account?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/:imageDigest/content',
    sValidator('param', type({ imageDigest: 'string' })),
    sValidator('header', type({ 'x-anchore-account?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/:imageDigest/content/files',
    sValidator('param', type({ imageDigest: 'string' })),
    sValidator('header', type({ 'x-anchore-account?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/:imageDigest/content/java',
    sValidator('param', type({ imageDigest: 'string' })),
    sValidator('header', type({ 'x-anchore-account?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/:imageDigest/content/malware',
    sValidator('param', type({ imageDigest: 'string' })),
    sValidator('header', type({ 'x-anchore-account?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/:imageDigest/content/:ctype',
    sValidator('param', type({ imageDigest: 'string', ctype: 'string' })),
    sValidator('header', type({ 'x-anchore-account?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/:imageDigest/metadata',
    sValidator('param', type({ imageDigest: 'string' })),
    sValidator('header', type({ 'x-anchore-account?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/:imageDigest/metadata/:mtype',
    sValidator('param', type({ imageDigest: 'string', mtype: 'string' })),
    sValidator('header', type({ 'x-anchore-account?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/:imageDigest/sboms/native',
    sValidator('param', type({ imageDigest: 'string' })),
    sValidator('header', type({ 'x-anchore-account?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/:imageDigest/vuln',
    sValidator('param', type({ imageDigest: 'string' })),
    sValidator('header', type({ 'x-anchore-account?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/:imageDigest/vuln/:vtype',
    sValidator('param', type({ imageDigest: 'string', vtype: 'string' })),
    sValidator(
      'query',
      type({
        'force_refresh?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'vendor_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'x-anchore-account?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
