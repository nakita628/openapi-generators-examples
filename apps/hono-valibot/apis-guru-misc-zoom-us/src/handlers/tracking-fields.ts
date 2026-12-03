import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const trackingFieldsHandler = new Hono()
  .get('/tracking_fields', (c) => { throw new Error('Not implemented') })
  .post(
    '/tracking_fields',
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            field: v.pipe(v.string(), v.description('Label/ Name for the tracking field.')),
            recommended_values: v.pipe(
              v.array(v.string()),
              v.description('Array of recommended values'),
            ),
            required: v.pipe(v.boolean(), v.description('Tracking Field Required')),
            visible: v.pipe(v.boolean(), v.description('Tracking Field Visible')),
          }),
        ),
        v.description('Tracking Field'),
      ),
    ),
    sValidator(
      'form',
      v.pipe(
        v.partial(
          v.object({
            field: v.pipe(v.string(), v.description('Label/ Name for the tracking field.')),
            recommended_values: v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
              v.description('Array of recommended values'),
            ),
            required: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Tracking Field Required'),
            ),
            visible: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Tracking Field Visible'),
            ),
          }),
        ),
        v.description('Tracking Field'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tracking_fields/:fieldId',
    sValidator('param', v.object({ fieldId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tracking_fields/:fieldId',
    sValidator('param', v.object({ fieldId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tracking_fields/:fieldId',
    sValidator('param', v.object({ fieldId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            field: v.pipe(v.string(), v.description('Label/ Name for the tracking field.')),
            recommended_values: v.pipe(
              v.array(v.string()),
              v.description('Array of recommended values'),
            ),
            required: v.pipe(v.boolean(), v.description('Tracking Field Required')),
            visible: v.pipe(v.boolean(), v.description('Tracking Field Visible')),
          }),
        ),
        v.description('Tracking Field'),
      ),
    ),
    sValidator(
      'form',
      v.pipe(
        v.partial(
          v.object({
            field: v.pipe(v.string(), v.description('Label/ Name for the tracking field.')),
            recommended_values: v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
              v.description('Array of recommended values'),
            ),
            required: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Tracking Field Required'),
            ),
            visible: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Tracking Field Visible'),
            ),
          }),
        ),
        v.description('Tracking Field'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
