import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const listingHandler = new Hono()
  .get(
    '/listing/car/auction/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'api_key?': 'string',
        'append_api_key?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_relevant_links?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/listing/car/auction/:id/extra',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'api_key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/listing/car/auction/:id/media',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'api_key?': 'string',
        'append_api_key?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/listing/car/fsbo/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'api_key?': 'string',
        'append_api_key?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_relevant_links?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/listing/car/fsbo/:id/extra',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'api_key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/listing/car/fsbo/:id/media',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'api_key?': 'string',
        'append_api_key?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/listing/car/uk/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'api_key?': 'string',
        'append_api_key?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/listing/car/uk/:id/extra',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'api_key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/listing/car/uk/:id/media',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'api_key?': 'string',
        'append_api_key?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/listing/car/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'api_key?': 'string',
        'append_api_key?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_relevant_links?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/listing/car/:id/extra',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'api_key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/listing/car/:id/media',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'api_key?': 'string',
        'append_api_key?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/listing/heavy-equipment/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'api_key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/listing/heavy-equipment/:id/extra',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'api_key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/listing/heavy-equipment/:id/media',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'api_key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/listing/motorcycle/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'api_key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/listing/motorcycle/:id/extra',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'api_key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/listing/motorcycle/:id/media',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'api_key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/listing/rv/uk/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'api_key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/listing/rv/uk/:id/extra',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'api_key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/listing/rv/uk/:id/media',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'api_key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/listing/rv/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'api_key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/listing/rv/:id/extra',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'api_key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/listing/rv/:id/media',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'api_key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
