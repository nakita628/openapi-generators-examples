import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TagValueSchema } from '../components'

export const importComponentHandler = new Hono().put(
  '/ImportComponent',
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
        v.pipe(v.string(), v.regex(/^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$/)),
        v.description('The name of the component.'),
      ),
      semanticVersion: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]+\.[0-9]+\.[0-9]+$/)),
        v.description(
          '<p>The semantic version of the component. This version follows the semantic version syntax.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Filtering:</b> With semantic versioning, you have the flexibility to use wildcards (x) to specify the most recent versions or nodes when selecting the base image or components for your recipe. When you use a wildcard in any node, all nodes to the right of the first wildcard must also be wildcards.</p> </note>',
        ),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
          v.description(
            'The description of the component. Describes the contents of the component.',
          ),
        ),
      ),
      changeDescription: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
          v.description(
            'The change description of the component. This description indicates the change that has been made in this version, or what makes this version different from other versions of this component.',
          ),
        ),
      ),
      type: v.pipe(
        v.picklist(['BUILD', 'TEST']),
        v.description(
          'The type of the component denotes whether the component is used to build the image, or only to test it.',
        ),
      ),
      format: v.pipe(
        v.literal('SHELL'),
        v.description('The format of the resource that you want to import as a component.'),
      ),
      platform: v.pipe(
        v.picklist(['Windows', 'Linux']),
        v.description('The platform of the component.'),
      ),
      data: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
          v.description(
            'The data of the component. Used to specify the data inline. Either <code>data</code> or <code>uri</code> can be used to specify the data within the component.',
          ),
        ),
      ),
      uri: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The uri of the component. Must be an Amazon S3 URL and the requester must have permission to access the Amazon S3 bucket. If you use Amazon S3, you can specify component content up to your service quota. Either <code>data</code> or <code>uri</code> can be used to specify the data within the component.',
          ),
        ),
      ),
      kmsKeyId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
          v.description('The ID of the KMS key that should be used to encrypt this component.'),
        ),
      ),
      tags: v.optional(
        v.pipe(v.record(v.string(), TagValueSchema), v.description('The tags of the component.')),
      ),
      clientToken: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
        v.description('The idempotency token of the component.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
