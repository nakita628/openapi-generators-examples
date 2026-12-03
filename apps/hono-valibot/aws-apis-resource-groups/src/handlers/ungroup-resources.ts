import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ResourceArnSchema } from '../components'

export const ungroupResourcesHandler = new Hono().post(
  '/ungroup-resources',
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
      Group: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(1600),
        ),
        v.description(
          'The name or the ARN of the resource group from which to remove the resources.',
        ),
      ),
      ResourceArns: v.pipe(
        v.pipe(v.array(ResourceArnSchema), v.minLength(1), v.maxLength(10)),
        v.description('The ARNs of the resources to be removed from the group.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
