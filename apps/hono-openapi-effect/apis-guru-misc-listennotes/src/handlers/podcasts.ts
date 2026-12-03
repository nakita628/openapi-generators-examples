import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  DeletePodcastResponseSchema,
  GetPodcastRecommendationsResponseSchema,
  GetPodcastsInBatchResponseSchema,
  PodcastAudienceResponseSchema,
  PodcastFullSchema,
  SubmitPodcastFormSchema,
  SubmitPodcastResponseSchema,
  BadRequestResponse,
  NotFoundResponse,
  ServerErrorResponse,
  TooManyRequestsResponse,
  UnauthorizedResponse,
} from '../components'

export const podcastsHandler = new Hono()
  .post(
    '/podcasts',
    describeRoute({
      description:
        'Batch fetch basic meta data for up to 10 podcasts.\nThis endpoint could be used to build something like OPML import,\nallowing users to import a bunch of podcasts via rss urls.\nFor detailed meta data (including episodes) of an individual podcast, you need to use `GET /podcasts/{id}`. This endpoint is available only in the PRO/ENTERPRISE plan.\n',
      operationId: 'getPodcastsInBatch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetPodcastsInBatchResponseSchema)),
            },
          },
          description: 'OK',
          headers: {
            'X-ListenAPI-FreeQuota': { $ref: '#/components/headers/X-ListenAPI-FreeQuota' },
            'X-ListenAPI-NextBillingDate': {
              $ref: '#/components/headers/X-ListenAPI-NextBillingDate',
            },
            'X-ListenAPI-Usage': { $ref: '#/components/headers/X-ListenAPI-Usage' },
            'X-listenAPI-Latency-Seconds': {
              $ref: '#/components/headers/X-listenAPI-Latency-Seconds',
            },
          },
          links: {
            paginate: {
              description: 'Pagination through latest episodes.',
              operationId: 'getPodcastsInBatch',
              parameters: { next_episode_pub_date: '$response.body#/next_episode_pub_date' },
            },
          },
        },
        '401': UnauthorizedResponse,
        '429': TooManyRequestsResponse,
        '5XX': ServerErrorResponse,
      },
      summary: 'Batch fetch basic meta data for podcasts',
      tags: ['Directory API'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-listenapi-key': Schema.String })),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Comma-separated list of podcast ids.',
              jsonSchemaExamples: [
                '3302bc71139541baa46ecb27dbf6071a,68faf62be97149c280ebcc25178aa731,37589a3e121e40debe4cef3d9638932a,9cf19c590ff0484d97b18b329fed0c6a',
              ],
            }),
          ),
          itunes_ids: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Comma-separated Apple Podcasts (iTunes) ids, e.g., 659155419',
              jsonSchemaExamples: ['1457514703,1386234384,659155419'],
            }),
          ),
          next_episode_pub_date: Schema.optionalKey(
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
              .check(Schema.isInt())
              .annotate({
                description:
                  "For latest episodes pagination. It's the value of **next_episode_pub_date** from the response of last request. If not specified, just return latest 15 episodes.\n",
                jsonSchemaExamples: [1557394247000],
              }),
          ),
          rsses: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Comma-separated rss urls.',
              jsonSchemaExamples: [
                'https://rss.art19.com/recode-decode,https://rss.art19.com/the-daily,https://www.npr.org/rss/podcast.php?id=510331,https://www.npr.org/rss/podcast.php?id=510331',
              ],
            }),
          ),
          show_latest_episodes: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0, 1])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
            .annotate({
              description:
                'Whether or not to fetch up to 15 latest episodes from these podcasts, sorted by pub_date. 1 is yes, and 0 is no.\n',
              jsonSchemaExamples: [1],
            }),
          spotify_ids: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Comma-separated Spotify ids, e.g., 3DDfEsKDIDrTlnPOiG4ZF4',
              jsonSchemaExamples: [
                '3DDfEsKDIDrTlnPOiG4ZF4,4qDNe5Gvl1XxdLinUGEXrC,23NZCM4ik6o3UYkM473Itz',
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/podcasts/submit',
    describeRoute({
      description:
        'Podcast hosting services can use this endpoint to help your users directly submit a new podcast to Listen Notes database. If the podcast doesn\'t exist in the database, "status" in the response will be "in review", and we\'ll review it within 12 hours. If the podcast exists, "status" in the response will be "found". If this submission is rejected, "status" in the response will be "rejected". You can use `POST /podcasts` to check if multiple podcasts exist in the database. If you want to get a notification once the podcast is accepted, you can either specify the "email" parameter or configure a webhook url in the dashboard: listennotes.com/api/dashboard/#webhooks\n',
      operationId: 'submitPodcast',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubmitPodcastResponseSchema)),
            },
          },
          description: 'OK',
          headers: {
            'X-ListenAPI-FreeQuota': { $ref: '#/components/headers/X-ListenAPI-FreeQuota' },
            'X-ListenAPI-NextBillingDate': {
              $ref: '#/components/headers/X-ListenAPI-NextBillingDate',
            },
            'X-ListenAPI-Usage': { $ref: '#/components/headers/X-ListenAPI-Usage' },
            'X-listenAPI-Latency-Seconds': {
              $ref: '#/components/headers/X-listenAPI-Latency-Seconds',
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '429': TooManyRequestsResponse,
        '5XX': ServerErrorResponse,
      },
      summary: 'Submit a podcast to Listen Notes database',
      tags: ['Podcaster API'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-listenapi-key': Schema.String })),
    ),
    validator('form', Schema.toStandardSchemaV1(SubmitPodcastFormSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/podcasts/:id',
    describeRoute({
      description:
        'Fetch detailed meta data and episodes for a specific podcast (up to 10 episodes each time).\nYou can use the **next_episode_pub_date** parameter to do pagination and fetch more episodes.\n',
      operationId: 'getPodcastById',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PodcastFullSchema)) },
          },
          description: 'OK',
          headers: {
            'X-ListenAPI-FreeQuota': { $ref: '#/components/headers/X-ListenAPI-FreeQuota' },
            'X-ListenAPI-NextBillingDate': {
              $ref: '#/components/headers/X-ListenAPI-NextBillingDate',
            },
            'X-ListenAPI-Usage': { $ref: '#/components/headers/X-ListenAPI-Usage' },
            'X-listenAPI-Latency-Seconds': {
              $ref: '#/components/headers/X-listenAPI-Latency-Seconds',
            },
          },
          links: {
            paginate: {
              description: 'Pagination through episodes.',
              operationId: 'getPodcastById',
              parameters: { next_episode_pub_date: '$response.body#/next_episode_pub_date' },
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
        '5XX': ServerErrorResponse,
      },
      summary: 'Fetch detailed meta data and episodes for a podcast by id',
      tags: ['Directory API'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next_episode_pub_date: Schema.optionalKey(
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
          sort: Schema.Literals(['recent_first', 'oldest_first']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('recent_first')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-listenapi-key': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/podcasts/:id',
    describeRoute({
      description:
        'Podcast hosting services can use this endpoint to streamline the process of podcast deletion on behave of their users (podcasters). We will review the deletion request within 12 hours. If the podcast is already deleted, the "status" field in the response will be "deleted". Otherwise, the status field will be "in review". If you want to get a notification once the podcast is deleted, you can configure a webhook url in the dashboard: listennotes.com/api/dashboard/#webhooks\n',
      operationId: 'deletePodcastById',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeletePodcastResponseSchema)),
            },
          },
          description: 'OK',
          headers: {
            'X-ListenAPI-FreeQuota': { $ref: '#/components/headers/X-ListenAPI-FreeQuota' },
            'X-ListenAPI-NextBillingDate': {
              $ref: '#/components/headers/X-ListenAPI-NextBillingDate',
            },
            'X-ListenAPI-Usage': { $ref: '#/components/headers/X-ListenAPI-Usage' },
            'X-listenAPI-Latency-Seconds': {
              $ref: '#/components/headers/X-listenAPI-Latency-Seconds',
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
        '5XX': ServerErrorResponse,
      },
      summary: 'Request to delete a podcast',
      tags: ['Podcaster API'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ reason: Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-listenapi-key': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/podcasts/:id/audience',
    describeRoute({
      description:
        'Fetch audience demographics for a podcast - 1) directly measured on the Listen Notes platform; 2) only supports audience breakdown by regions for now; 3) not every podcast has data.',
      operationId: 'getPodcastAudience',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PodcastAudienceResponseSchema)),
            },
          },
          description: 'OK',
          headers: {
            'X-ListenAPI-FreeQuota': { $ref: '#/components/headers/X-ListenAPI-FreeQuota' },
            'X-ListenAPI-NextBillingDate': {
              $ref: '#/components/headers/X-ListenAPI-NextBillingDate',
            },
            'X-ListenAPI-Usage': { $ref: '#/components/headers/X-ListenAPI-Usage' },
            'X-listenAPI-Latency-Seconds': {
              $ref: '#/components/headers/X-listenAPI-Latency-Seconds',
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
        '5XX': ServerErrorResponse,
      },
      summary: 'Fetch audience demographics for a podcast',
      tags: ['Insights API'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-listenapi-key': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/podcasts/:id/recommendations',
    describeRoute({
      description: 'Fetch up to 8 podcast recommendations based on the given podcast id.',
      operationId: 'getPodcastRecommendations',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetPodcastRecommendationsResponseSchema)),
            },
          },
          description: 'OK',
          headers: {
            'X-ListenAPI-FreeQuota': { $ref: '#/components/headers/X-ListenAPI-FreeQuota' },
            'X-ListenAPI-NextBillingDate': {
              $ref: '#/components/headers/X-ListenAPI-NextBillingDate',
            },
            'X-ListenAPI-Usage': { $ref: '#/components/headers/X-ListenAPI-Usage' },
            'X-listenAPI-Latency-Seconds': {
              $ref: '#/components/headers/X-listenAPI-Latency-Seconds',
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
        '5XX': ServerErrorResponse,
      },
      summary: 'Fetch recommendations for a podcast',
      tags: ['Directory API'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          safe_mode: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0, 1])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [0] }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-listenapi-key': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
