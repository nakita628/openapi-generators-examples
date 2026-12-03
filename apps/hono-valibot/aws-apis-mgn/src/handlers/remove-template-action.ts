import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const removeTemplateActionHandler = new Hono().post(
  '/RemoveTemplateAction',
  sValidator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  sValidator(
    'json',
    v.object({
      actionID: v.pipe(
        v.pipe(v.string(), v.regex(/[0-9a-zA-Z]$/), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('Template post migration custom action ID to remove.'),
      ),
      launchConfigurationTemplateID: v.pipe(
        v.pipe(v.string(), v.regex(/^lct-[0-9a-zA-Z]{17}$/), v.codePoints(21)),
        v.description(
          'Launch configuration template ID of the post migration custom action to remove.',
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
