import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const trackingFieldsHandler = new Hono()
  .get('/tracking_fields', (c) => { throw new Error('Not implemented') })
  .post(
    '/tracking_fields',
    sValidator(
      'json',
      type({
        'field?': type('string').describe('Label/ Name for the tracking field.'),
        'recommended_values?': type('string[]').describe('Array of recommended values'),
        'required?': type('boolean').describe('Tracking Field Required'),
        'visible?': type('boolean').describe('Tracking Field Visible'),
      }).describe('Tracking Field'),
    ),
    sValidator(
      'form',
      type({
        'field?': type('string').describe('Label/ Name for the tracking field.'),
        'recommended_values?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe('Array of recommended values'),
        'required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Tracking Field Required'),
        'visible?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Tracking Field Visible'),
      }).describe('Tracking Field'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/tracking_fields/:fieldId', sValidator('param', type({ fieldId: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/tracking_fields/:fieldId', sValidator('param', type({ fieldId: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/tracking_fields/:fieldId',
    sValidator('param', type({ fieldId: 'string' })),
    sValidator(
      'json',
      type({
        'field?': type('string').describe('Label/ Name for the tracking field.'),
        'recommended_values?': type('string[]').describe('Array of recommended values'),
        'required?': type('boolean').describe('Tracking Field Required'),
        'visible?': type('boolean').describe('Tracking Field Visible'),
      }).describe('Tracking Field'),
    ),
    sValidator(
      'form',
      type({
        'field?': type('string').describe('Label/ Name for the tracking field.'),
        'recommended_values?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe('Array of recommended values'),
        'required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Tracking Field Required'),
        'visible?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Tracking Field Visible'),
      }).describe('Tracking Field'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
