import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  TagValueSchema,
  CreateControlMappingSourceSchema,
  ControlMappingSourceSchema,
} from '../components'

export const controlsHandler = new Hono()
  .post(
    '/controls',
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
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[^\\]*$/), v.minCodePoints(1), v.maxCodePoints(300)),
          v.description(' The name of the control. '),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.maxCodePoints(1000)),
            v.description(' The description of the control. '),
          ),
        ),
        testingInformation: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.maxCodePoints(1000)),
            v.description(' The steps to follow to determine if the control is satisfied. '),
          ),
        ),
        actionPlanTitle: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.maxCodePoints(300)),
            v.description(' The title of the action plan for remediating the control. '),
          ),
        ),
        actionPlanInstructions: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.maxCodePoints(1000)),
            v.description(" The recommended actions to carry out if the control isn't fulfilled. "),
          ),
        ),
        controlMappingSources: v.pipe(
          v.pipe(v.array(CreateControlMappingSourceSchema), v.minLength(1)),
          v.description(' The data mapping sources for the control. '),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(' The tags that are associated with the control. '),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/controls/:controlId',
    sValidator(
      'param',
      v.object({
        controlId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.codePoints(36),
        ),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/controls/:controlId',
    sValidator(
      'param',
      v.object({
        controlId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.codePoints(36),
        ),
      }),
    ),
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
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[^\\]*$/), v.minCodePoints(1), v.maxCodePoints(300)),
          v.description(' The name of the updated control. '),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.maxCodePoints(1000)),
            v.description(' The optional description of the control. '),
          ),
        ),
        testingInformation: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.maxCodePoints(1000)),
            v.description(' The steps that you should follow to determine if the control is met. '),
          ),
        ),
        actionPlanTitle: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.maxCodePoints(300)),
            v.description(' The title of the action plan for remediating the control. '),
          ),
        ),
        actionPlanInstructions: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.maxCodePoints(1000)),
            v.description(" The recommended actions to carry out if the control isn't fulfilled. "),
          ),
        ),
        controlMappingSources: v.pipe(
          v.pipe(v.array(ControlMappingSourceSchema), v.minLength(1)),
          v.description(' The data mapping sources for the control. '),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/controls/:controlId',
    sValidator(
      'param',
      v.object({
        controlId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.codePoints(36),
        ),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
