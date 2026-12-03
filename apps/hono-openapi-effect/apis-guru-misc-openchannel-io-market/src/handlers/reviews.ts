import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { ReviewSchema, ReviewPagesSchema } from '../components'

export const reviewsHandler = new Hono()
  .get(
    '/reviews',
    describeRoute({
      description:
        '- Results are paginated and the default is value is 100 if no limit is provided\n',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        default: {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ReviewPagesSchema)) } },
          description: 'OK',
        },
      },
      summary:
        'Find reviews for a particular App and marketplace. Results are automatically paginated when limit is set',
      tags: ['reviews : Find and modify reviews '],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          pageNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reviews',
    describeRoute({
      description:
        '- Only authenticated users are able to post reviews\n- Returns the newly created review\n',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '403': {
          description:
            'Forbidden - Users must have owned the app before they can post a review; Anonymous users cannot post reviews',
        },
        '409': { description: 'Already Exists - The User has already reviewed this app' },
        default: {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ReviewSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Post a review from a User and returns the new post',
      tags: ['reviews : Find and modify reviews '],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String,
          userId: Schema.String,
          userAccountId: Schema.optionalKey(Schema.String),
          headline: Schema.String,
          rating: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(500),
            ),
          description: Schema.String,
          type: Schema.optionalKey(Schema.String),
          mustOwnApp: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          autoApprove: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          customData: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/reviews/:reviewId',
    describeRoute({
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '404': { description: 'Not Found - Review is not found' },
        default: {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ReviewSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Find a Review within a particular App and marketplace',
      tags: ['reviews : Find and modify reviews '],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ reviewId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reviews/:reviewId',
    describeRoute({
      description:
        '- Only the review author is able to update their review\n- Returns the newly updated review\n',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '403': { description: 'Forbidden - Anonymous users cannot update reviews' },
        '404': { description: 'Not Found - This review was not found' },
        default: {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ReviewSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Update a review from a User and returns the new post',
      tags: ['reviews : Find and modify reviews '],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ reviewId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          userAccountId: Schema.String,
          headline: Schema.String,
          rating: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(500),
            ),
          description: Schema.String,
          customData: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/reviews/:reviewId',
    describeRoute({
      description: '- Only the review author is able to remove their review\n',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
      },
      summary: 'Remove a review',
      tags: ['reviews : Find and modify reviews '],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ reviewId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String, userAccountId: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/reviews/:reviewId',
    describeRoute({
      description:
        '- Only the review author is able to update their review\n- Returns the newly updated review\n',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '403': { description: 'Forbidden - Anonymous users cannot update reviews' },
        '404': { description: 'Not Found - This review was not found' },
        default: {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ReviewSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Update a review fields',
      tags: ['reviews : Find and modify reviews '],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ reviewId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          userAccountId: Schema.optionalKey(Schema.String),
          headline: Schema.optionalKey(Schema.String),
          rating: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(500),
              ),
          ),
          description: Schema.optionalKey(Schema.String),
          customData: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
