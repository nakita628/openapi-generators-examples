import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  TagValueSchema,
  CreateAssessmentFrameworkControlSetSchema,
  UpdateAssessmentFrameworkControlSetSchema,
} from '../components'

export const assessmentFrameworksHandler = new Hono()
  .post(
    '/assessmentFrameworks',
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
          v.description(' The name of the new custom framework. '),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.minCodePoints(1), v.maxCodePoints(1000)),
            v.description(' An optional description for the new custom framework. '),
          ),
        ),
        complianceType: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.maxCodePoints(100)),
            v.description(
              ' The compliance type that the new custom framework supports, such as CIS or HIPAA. ',
            ),
          ),
        ),
        controlSets: v.pipe(
          v.pipe(v.array(CreateAssessmentFrameworkControlSetSchema), v.minLength(1)),
          v.description(' The control sets that are associated with the framework. '),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(' The tags that are associated with the framework. '),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/assessmentFrameworks/:frameworkId',
    sValidator(
      'param',
      v.object({
        frameworkId: v.pipe(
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
    '/assessmentFrameworks/:frameworkId',
    sValidator(
      'param',
      v.object({
        frameworkId: v.pipe(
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
          v.description(' The name of the framework to be updated. '),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.minCodePoints(1), v.maxCodePoints(1000)),
            v.description(' The description of the updated framework. '),
          ),
        ),
        complianceType: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.maxCodePoints(100)),
            v.description(
              ' The compliance type that the new custom framework supports, such as CIS or HIPAA. ',
            ),
          ),
        ),
        controlSets: v.pipe(
          v.pipe(v.array(UpdateAssessmentFrameworkControlSetSchema), v.minLength(1)),
          v.description(' The control sets that are associated with the framework. '),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/assessmentFrameworks/:frameworkId',
    sValidator(
      'param',
      v.object({
        frameworkId: v.pipe(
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
  .post(
    '/assessmentFrameworks/:frameworkId/shareRequests',
    sValidator(
      'param',
      v.object({
        frameworkId: v.pipe(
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
        destinationAccount: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
          v.description(' The Amazon Web Services account of the recipient. '),
        ),
        destinationRegion: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]{2}-[a-z]+-[0-9]{1}$/)),
          v.description(' The Amazon Web Services Region of the recipient. '),
        ),
        comment: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.maxCodePoints(500)),
            v.description(' An optional comment from the sender about the share request. '),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
