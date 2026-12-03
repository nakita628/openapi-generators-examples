import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  TagSchema,
  AddGwMetadataSchema,
  DrMinBoxSchema,
  DrMaxBoxSchema,
  PrAllowedSchema,
  RaAllowedSchema,
} from '../components'

export const serviceProfilesHandler = new Hono()
  .get(
    '/service-profiles',
    sValidator(
      'query',
      v.partial(
        v.object({
          nextToken: v.pipe(v.string(), v.maxCodePoints(4096)),
          maxResults: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(250),
            ),
            v.description('The maximum number of results to return in this operation.'),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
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
    '/service-profiles',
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
      v.partial(
        v.object({
          Name: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description('The name of the new resource.'),
          ),
          LoRaWAN: v.pipe(
            v.partial(
              v.object({
                AddGwMetadata: v.intersect([
                  AddGwMetadataSchema,
                  v.pipe(v.any(), v.description('The AddGWMetaData value.')),
                ]),
                DrMin: v.intersect([
                  DrMinBoxSchema,
                  v.pipe(v.any(), v.description('The DrMin value.')),
                ]),
                DrMax: v.intersect([
                  DrMaxBoxSchema,
                  v.pipe(v.any(), v.description('The DrMax value.')),
                ]),
                PrAllowed: v.intersect([
                  PrAllowedSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The PRAllowed value that describes whether passive roaming is allowed.',
                    ),
                  ),
                ]),
                RaAllowed: v.intersect([
                  RaAllowedSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The RAAllowed value that describes whether roaming activation is allowed.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('LoRaWANServiceProfile object.'),
          ),
          Tags: v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
            v.description(
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
            ),
          ),
          ClientRequestToken: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9-_]+$/),
              v.minCodePoints(1),
              v.maxCodePoints(64),
            ),
            v.description(
              'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/service-profiles/:Id',
    sValidator('param', v.object({ Id: v.pipe(v.string(), v.maxCodePoints(256)) })),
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
  .delete(
    '/service-profiles/:Id',
    sValidator('param', v.object({ Id: v.pipe(v.string(), v.maxCodePoints(256)) })),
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
