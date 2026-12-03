import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  FeedbackSchema,
  GroupSchema,
  PostSchema,
  PostSearchResultSchema,
  UserSchema,
} from '../components'

export const postsHandler = new Hono()
  .get(
    '/posts',
    describeRoute({
      description:
        "NOTE: When paging through the posts returned by this endpoint, there will be at most 1,000 posts that can be returned (eg. 50 pages worth of posts with the default per_page value of 20).  In areas where there are more than 1,000 posts, clients can use more specific query parameters to adjust which posts are returned.\nNOTE: Passing the latitude, longitude and radius parameters filters all posts by their location and so these parameters will temporarily override the current users' location preferences. When latitude, longitude and radius are not specified, public posts will be filtered by the current users' location preferences.\n",
      operationId: 'get_posts',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    end_index: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'The index of the last post being returned (an integer between start_index and num_posts).',
                      }),
                    ),
                    group_ids: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description:
                          "The IDs of the groups that the posts were retrieved from (will be null when no group IDs were used). These IDs may be a subset of the requested group IDs when a request includes group IDs for groups that are not open archives and that the current user is not a member of.  If the open_archive_groups source is used, these IDs may include the IDs of open archive groups that weren't present in the group_ids parameter of the request.\n",
                      }),
                    ),
                    last_listings_view: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description:
                          'The UTC date and time when the current user last viewed the newest posts on the All Posts page (may be null). <br /><br /> NOTE: For this to be accurate, clients must update the last_listings_view property of the current user every time the user is shown the newest posts on the All Posts page. <br /><br /> NOTE: For requests using an api key instead of oauth, this field is always null.\n',
                      }),
                    ),
                    num_pages: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The total number of pages available.',
                      }),
                    ),
                    num_posts: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The total number of posts available.',
                      }),
                    ),
                    page: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The page number of the posts being returned.',
                      }),
                    ),
                    per_page: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The number of posts being returned per page.',
                      }),
                    ),
                    posts: Schema.optionalKey(Schema.Array(PostSchema)),
                    start_index: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'The index of the first post being returned (an integer between 1 and num_posts).',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'The posts and paging data.',
        },
        '400': { description: 'Missing or invalid parameters.' },
      },
      security: [{ oauth2_implicit: ['basic'] }, { oauth2_code: ['basic'] }, { api_key: [] }],
      summary: 'List posts',
      tags: ['posts'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('date'))),
          types: Schema.String,
          sources: Schema.String,
          group_ids: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('The group IDs of every group the current user is a member of.'),
            ),
          ),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          device_pixel_ratio: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          latitude: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          longitude: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          radius: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(257500)),
          ),
          date_min: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          date_max: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          outcomes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          user_state: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          include_reposts: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/posts',
    describeRoute({
      description: 'Submits a new post.\n',
      operationId: 'submit_post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    identifier: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'When an error or warning is returned, this will contain a short string representing the type of error or warning that occurred.  Is null on success.\n',
                      }),
                    ),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Contains text describing the reason a post  was not successful.  Is null on success.\n',
                      }),
                    ),
                    preference_key: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          "Certain types of warnings can be opted out of.  These warnings will set preference_key to a string that can be  set in the preferences object by the client to opt out of that type of warning in the future (see the description of the preferences parameter for more details).  Is null for errors, success and warnings that can't be opted out of.\n",
                      }),
                    ),
                    result: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          "One of: success, error, warning. <br /><br /> A success result indicates that the post  was submitted successfully. Note that posts may not appear instantly after submission because the volunteer moderators of many groups may have additional automatic or manual review processes in place that can cause delays. <br /><br /> An error result indicates that there is an error with the post that should be shown to the user and the message property will contain text describing the error. <br /><br /> A warning result indicates that there is a warning about the post  to show the user and the message property will contain a string describing the warning.   A warning result doesn't prevent a post  from being submitted, to continue the submission process after a warning result, just re-submit (with the updated session object) to temporarily override that specific warning.\n",
                      }),
                    ),
                    session: Schema.optionalKey(
                      Schema.Record(Schema.String, Schema.String).annotate({
                        description:
                          "The updated session object that should override the client's copy of the session that was passed in the session parameter. Is null on success.\n",
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Post submission result.',
        },
        '400': { description: 'Missing or invalid parameters.' },
      },
      summary: 'Submit a post',
      tags: ['posts'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          content: Schema.optionalKey(
            Schema.String.annotate({ description: 'A longer description of the item(s).' }),
          ),
          expires_in: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "When the post should expire.  Defaults to 90 days. Any amount of time from 1 hour to 90 days can be provided.  To pass a number of hours, provide the number of hours prefixed by 'h' (eg. 1hr 24hr). To pass a number of days, provide the number of days prefixed by 'd' (eg. 1d 90d). <br /><br /> Note that posts may not appear instantly after submission because the volunteer moderators of many groups may have additional automatic or manual review processes in place that can cause delays.  So with short expirations (eg. < 8 hours), there is a chance that the post may expire before it's approved and so it will never be published.\n",
            }),
          ),
          fair_offer: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
            .annotate({
              description:
                'If set to 1, the post will be posted with the Fair Offer Policy (only valid for offer posts - see https://trashnothing.com/fair_offer_policy ).',
            }),
          group_ids: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A comma separated list of group IDs to submit the post to (if any).',
            }),
          ),
          latitude: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description:
                  "The latitude corresponding to the location description provided. <br /><br /> If latitude and longitude are not provided, an attempt will be made to automatically geocode the location.  If the location is unable to be geocoded, the post will be rejected* and will have to be resubmitted with a latitude and longitude corresponding to the location or resubmitted with a different location that can be automatically geocoded. <br /><br /> NOTE: The latitude and longitude should NOT be the users' exact location because we don't want to publicize their exact location unless their location description is their full address (which is not recommended). <br /><br /> *When a post is rejected because it can't be geocoded, the returned error will have its identifier property set to 'unknown-location'.\n",
              }),
          ),
          location: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 30, {
              expected: 'a string of at most 30 characters',
            }),
          ).annotate({ description: 'A short location description.' }),
          longitude: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description:
                  'The longitude corresponding to the location description provided. (see the NOTE in latitude description)',
              }),
          ),
          photo_ids: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma separated list of the IDs of the photos that should be attached to this post.',
            }),
          ),
          preferences: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A JSON string representing a permanent object that the client persists and modifies based on warnings returned by the post submission process and user input.  Some warnings returned after submitting  a post have a preference_key string property so that users can opt out of those warnings in the future.  To save this opt-out preference, set the property indicated by the preference_key in the preferences object (eg. preferences[preference_key] = 1).  The preferences object is never modified by the server - it is up to the client to initialize, modify and persist the preferences object.\n',
            }),
          ),
          repost: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If the post is a repost of an existing post, this should be set to the post_id of the post that is being reposted.\n',
            }),
          ),
          reselling: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'For wanted posts only. If set to 1, the wanted post will show that the poster intends to resell any items that they receive in response to this post.  Posters must declare if they intend to resell items.\n',
            }),
          ),
          session: Schema.String.annotate({
            description:
              "A JSON string representing a temporary object that is used to store data about the submission process for a single post.  The first time a post is submitted, session should be a new empty object (eg. '{}').  The session object should be persisted by the client until that post is successfully submitted and then it  can be discarded so that the next post will start over with a new empty session object.  Every time a post is submitted and the response indicates that the submission was not successful, the session object returned in the response should override the clients copy of the session.\n",
          }),
          title: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 35, {
              expected: 'a string of at most 35 characters',
            }),
          ).annotate({ description: 'A short description of the item(s).' }),
          type: Schema.String.annotate({
            description: 'The type of post.  One of: offer, wanted\n',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/posts/all',
    describeRoute({
      description:
        'This endpoint provides an easy way to get a feed of all the publicly published posts on trash nothing. It provides access to all publicly published offer and wanted posts from the last 30 days. The posts are sorted by date (newest first). <br /><br /> There are fewer options for filtering, sorting and searching posts with this endpoint but there is no 1,000 post limit and posts that are crossposted to multiple groups are not merged together in the response.  In most cases, crossposted posts are easy to detect because they have the same user_id, title and content.\n',
      operationId: 'get_all_posts',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ posts: Schema.optionalKey(Schema.Array(PostSchema)) }),
                ),
              ),
            },
          },
          description: 'The posts.',
        },
        '400': { description: 'Missing or invalid parameters.' },
      },
      security: [{ oauth2_implicit: ['basic'] }, { oauth2_code: ['basic'] }, { api_key: [] }],
      summary: 'List all posts',
      tags: ['posts'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          types: Schema.String,
          date_min: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          date_max: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          device_pixel_ratio: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/posts/all/changes',
    describeRoute({
      description:
        'This endpoint provides an easy way to get a feed of all the changes that have been made to publicly published posts on trash nothing.  Similar to the /posts/all endpoint, only data from the last 30 days is available and the changes are sorted by date (newest first).  Every change includes the date of the change, the post_id of the post that was changed and the type of change. <br /><br /> The different types of changes that are returned are listed below. <br /><br /> - deleted<br /> - undeleted<br /> - satisfied<br /> - promised<br /> - unpromised<br /> - withdrawn<br /> - edited<br /> <br /> For edited changes, clients can use the retrieve post API endpoint to get the edits that have been made to the post.\n',
      operationId: 'get_all_posts_changes',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    changes: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          date: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description: 'The UTC date and time when the post was changed.',
                            }),
                          ),
                          post_id: Schema.optionalKey(Schema.String),
                          type: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The type of change.  One of: deleted, undeleted, satisfied, promised, unpromised, withdrawn, edited, expired\n',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'The changes.',
        },
        '400': { description: 'Missing or invalid parameters.' },
      },
      security: [{ oauth2_implicit: ['basic'] }, { oauth2_code: ['basic'] }, { api_key: [] }],
      summary: 'List all post changes',
      tags: ['posts'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date_min: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          date_max: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/posts/multiple',
    describeRoute({
      operationId: 'get_posts_by_ids',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    forbidden: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'The IDs of posts that are forbidden for the current user.',
                      }),
                    ),
                    not_found: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description:
                          "The IDs of posts that weren't found (may have been deleted or never existed).",
                      }),
                    ),
                    posts: Schema.optionalKey(Schema.Array(PostSchema)),
                  }),
                ),
              ),
            },
          },
          description: 'The posts.',
        },
      },
      security: [{ oauth2_implicit: ['basic'] }, { oauth2_code: ['basic'] }, { api_key: [] }],
      summary: 'Retrieve multiple posts',
      tags: ['posts'],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ post_ids: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/posts/search',
    describeRoute({
      description:
        'Searching posts takes the same arguments as listing posts except for the addition of the search and sort_by parameters.\nNOTE: When paging through the posts returned by this endpoint, there will be at most 1,000 posts that can be returned (eg. 50 pages worth of posts with the default per_page value of 20).  In areas where there are more than 1,000 posts, clients can use more specific query parameters to adjust which posts are returned.\n',
      operationId: 'search_posts',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    end_index: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'The index of the last post being returned (an integer between start_index and num_posts).',
                      }),
                    ),
                    group_ids: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description:
                          "The IDs of the groups that the posts were retrieved from (will be null when no group IDs were used). These IDs may be a subset of the requested group IDs when a request includes group IDs for groups that are not open archives and that the current user is not a member of.  If the open_archive_groups source is used, these IDs may include the IDs of open archive groups that weren't present in the group_ids parameter of the request.\n",
                      }),
                    ),
                    num_pages: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The total number of pages available.',
                      }),
                    ),
                    num_posts: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The total number of posts available.',
                      }),
                    ),
                    page: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The page number of the posts being returned.',
                      }),
                    ),
                    per_page: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The number of posts being returned per page.',
                      }),
                    ),
                    posts: Schema.optionalKey(Schema.Array(PostSearchResultSchema)),
                    start_index: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'The index of the first post being returned (an integer between 1 and num_posts).',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'The posts and paging data.',
        },
        '400': { description: 'Missing or invalid parameters.' },
      },
      security: [{ oauth2_implicit: ['basic'] }, { oauth2_code: ['basic'] }, { api_key: [] }],
      summary: 'Search posts',
      tags: ['posts'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.String,
          sort_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('relevance'))),
          types: Schema.String,
          sources: Schema.String,
          group_ids: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('The group IDs of every group the current user is a member of.'),
            ),
          ),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          device_pixel_ratio: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          latitude: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          longitude: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          radius: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(257500)),
          ),
          date_min: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          date_max: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          outcomes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          user_state: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          include_reposts: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/posts/:post_id',
    describeRoute({
      operationId: 'get_post',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PostSchema)) },
          },
          description: 'The post.',
        },
        '403': { description: "The user doesn't have permission to access the post." },
        '404': { description: 'Post not found.' },
      },
      security: [{ oauth2_implicit: ['basic'] }, { oauth2_code: ['basic'] }, { api_key: [] }],
      summary: 'Retrieve a post',
      tags: ['posts'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ post_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/posts/:post_id',
    describeRoute({
      description:
        'Users can update posts to fix mistakes with their post, add photos, or add more details about the items. Updates should not be used to say that items in a post have been taken or received since the post satisfy endpoint is designed to do that.\n',
      operationId: 'update_post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    identifier: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'When an error or warning is returned, this will contain a short string representing the type of error or warning that occurred.  Is null on success.\n',
                      }),
                    ),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Contains text describing the reason a post update was not successful.  Is null on success.\n',
                      }),
                    ),
                    preference_key: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          "Certain types of warnings can be opted out of.  These warnings will set preference_key to a string that can be  set in the preferences object by the client to opt out of that type of warning in the future (see the description of the preferences parameter for more details).  Is null for errors, success and warnings that can't be opted out of.\n",
                      }),
                    ),
                    result: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          "One of: success, error, warning. <br /><br /> A success result indicates that the post update was submitted successfully. Note that post updates may not appear instantly after submission because the volunteer moderators of many groups may have additional automatic or manual review processes in place that can cause delays. <br /><br /> An error result indicates that there is an error with the post that should be shown to the user and the message property will contain text describing the error. <br /><br /> A warning result indicates that there is a warning about the post update to show the user and the message property will contain a string describing the warning.   A warning result doesn't prevent a post update from being submitted, to continue the submission process after a warning result, just re-submit (with the updated session object) to temporarily override that specific warning.\n",
                      }),
                    ),
                    session: Schema.optionalKey(
                      Schema.Record(Schema.String, Schema.String).annotate({
                        description:
                          "The updated session object that should override the client's copy of the session that was passed in the session parameter. Is null on success.\n",
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Post update result.',
        },
        '400': { description: 'Missing or invalid parameters.' },
        '403': { description: "The user doesn't have permission to edit the post." },
        '404': { description: 'Post not found.' },
      },
      summary: 'Update a post',
      tags: ['posts'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ post_id: Schema.String }))),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          content: Schema.optionalKey(
            Schema.String.annotate({ description: 'A longer description of the item(s).' }),
          ),
          expires_in: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "When the post should expire.   Any amount of time from 1 hour to 90 days can be provided.  To pass a number of hours, provide the number of hours prefixed by 'h' (eg. 1hr 24hr). To pass a number of days, provide the number of days prefixed by 'd' (eg. 1d 90d). <br /><br /> Note that updates may not appear instantly after submission because the volunteer moderators of many groups may have additional automatic or manual review processes in place that can cause delays.  So with short expirations (eg. < 8 hours), there is a chance that the post may expire before the update is approved and so it will never be published.\n<br><br> NOTE: The max expiration for a post is 90 days after the post is published.  So updates to posts that try to set an longer expiration will be silently changed to just apply the max expiration.\n",
            }),
          ),
          fair_offer: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
            .annotate({
              description:
                'If set to 1, the post will be posted with the Fair Offer Policy (only valid for offer posts - see https://trashnothing.com/fair_offer_policy ).',
            }),
          latitude: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description:
                  "The latitude corresponding to the location description provided. <br /><br /> If latitude and longitude are not provided, an attempt will be made to automatically geocode the location.  If the location is unable to be geocoded, the post will be rejected* and will have to be resubmitted with a latitude and longitude corresponding to the location or resubmitted with a different location that can be automatically geocoded. <br /><br /> NOTE: The latitude and longitude should NOT be the users' exact location because we don't want to publicize their exact location unless their location description is their full address (which is not recommended). <br /><br /> *When a post is rejected because it can't be geocoded, the returned error will have its identifier property set to 'unknown-location'.\n",
              }),
          ),
          location: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 30, {
              expected: 'a string of at most 30 characters',
            }),
          ).annotate({ description: 'A short location description.' }),
          longitude: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description:
                  'The longitude corresponding to the location description provided. (see the NOTE in latitude description)',
              }),
          ),
          photo_ids: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma separated list of the IDs of the photos that should be attached to this post.',
            }),
          ),
          preferences: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A JSON string representing a permanent object that the client persists and modifies based on warnings returned by the update submission process and user input.  Some warnings returned after submitting  an update have a preference_key string property so that users can opt out of those warnings in the future.  To save this opt-out preference, set the property indicated by the preference_key in the preferences object (eg. preferences[preference_key] = 1).  The preferences object is never modified by the server - it is up to the client to initialize, modify and persist the preferences object.\n',
            }),
          ),
          reselling: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'For wanted posts only. If set to 1, the wanted post will show that the poster intends to resell any items that they receive in response to this post.  Posters must declare if they intend to resell items.\n',
            }),
          ),
          session: Schema.String.annotate({
            description:
              "A JSON string representing a temporary object that is used to store data about the update process for a single post.  The first time a post update is submitted, session should be a new empty object (eg. '{}').  The session object should be persisted by the client until that update is successfully submitted and then it  can be discarded so that the next update will start over with a new empty session object.  Every time an update is submitted and the response indicates that the submission was not successful, the session object returned in the response should override the clients copy of the session.\n",
          }),
          title: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 35, {
              expected: 'a string of at most 35 characters',
            }),
          ).annotate({ description: 'A short description of the item(s).' }),
          type: Schema.String.annotate({
            description: 'The type of post.  One of: offer, wanted\n',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/posts/:post_id',
    describeRoute({
      description:
        "Users can delete posts they have made that have been satisfied or withdrawn or that have expired. Deleting posts isn't intended to be a normal part of the posting process since it makes reposting and viewing old posts harder.\n",
      operationId: 'delete_post',
      responses: {
        '200': { description: 'Post deleted.' },
        '400': {
          description: 'Post cannot be deleted until it is satisfied, withdrawn or expired.',
        },
        '403': { description: "The user doesn't have permission to delete the post." },
        '404': { description: 'Post not found.' },
      },
      summary: 'Delete a post',
      tags: ['posts'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ post_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/posts/:post_id/bookmark',
    describeRoute({
      operationId: 'bookmark_post',
      responses: {
        '200': { description: 'The post has been bookmarked.' },
        '403': { description: "The user doesn't have permission to view the post." },
        '404': { description: 'Post not found.' },
      },
      summary: 'Bookmark a post',
      tags: ['posts'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ post_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/posts/:post_id/bookmark',
    describeRoute({
      operationId: 'delete_bookmark',
      responses: {
        '200': { description: 'Bookmark deleted.' },
        '404': { description: 'Post not found.' },
      },
      summary: 'Delete a post bookmark',
      tags: ['posts'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ post_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/posts/:post_id/display',
    describeRoute({
      description:
        'Retrieve a post and other data related to the post that is useful for displaying the post such as data about the user who posted the post and the groups the post was posted on.\n',
      operationId: 'get_post_and_related_data',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    author: Schema.optionalKey(UserSchema),
                    author_offer_count: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'Count of offer posts made by the post author in the last 90 days.',
                      }),
                    ),
                    author_posts: Schema.optionalKey(
                      Schema.Array(PostSchema).annotate({
                        description:
                          'Other active posts from the post author in the last 90 days. A maximum of 30 posts will be returned.\n',
                      }),
                    ),
                    author_wanted_count: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'Count of wanted posts made by the post author in the last 90 days.',
                      }),
                    ),
                    bookmarked: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          "Whether or not the current user has bookmarked this post.  Will be null for api key requests and for the current users' posts.",
                      }),
                    ),
                    feedback: Schema.optionalKey(
                      Schema.Array(FeedbackSchema).annotate({
                        description: 'Feedback the current user has left on the post author.',
                      }),
                    ),
                    groups: Schema.optionalKey(
                      Schema.Array(GroupSchema).annotate({
                        description: 'The groups the post is published on.',
                      }),
                    ),
                    post: Schema.optionalKey(PostSchema),
                    replied: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          "Whether or not the current user has replied to this post.  Will be null for api key requests and for the current users' posts.",
                      }),
                    ),
                    user_can_reply: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Whether or not the current user (if any) can reply to this post. Unverified users cannot reply to posts until they verify their account.\n',
                      }),
                    ),
                    viewed: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          "Whether or not the current user has previously viewed this post.  Will be null for api key requests and for the current users' posts.",
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'The post and related data.',
        },
        '403': { description: "The user doesn't have permission to access the post." },
        '404': { description: 'Post not found.' },
      },
      security: [{ oauth2_implicit: ['basic'] }, { oauth2_code: ['basic'] }, { api_key: [] }],
      summary: 'Retrieve post display data',
      tags: ['posts'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ post_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/posts/:post_id/promise',
    describeRoute({
      description:
        'Mark an offer by the current user as promised to someone. This helps people viewing the post know that the items being offered may soon be given away as long as the person who was promised the items picks them up.\n',
      operationId: 'promise_post',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PostSchema)) },
          },
          description: 'The updated post.',
        },
        '400': {
          description:
            'The post is not an offer post or the post has already been satisfied or withdrawn or expired.',
        },
        '403': { description: "The user doesn't have permission to access the post." },
        '404': { description: 'Post not found.' },
      },
      summary: 'Promise an offer post',
      tags: ['posts'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ post_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/posts/:post_id/reply',
    describeRoute({
      description: 'Send a reply to a post from the current user to the post author.',
      operationId: 'reply_to_post',
      responses: {
        '200': { description: 'The reply has been sent.' },
        '400': {
          description:
            'Missing message parameter or post has been satisfied or withdrawn or expired or the post author is blocked.',
        },
        '403': { description: "The user doesn't have permission to reply to the post." },
        '404': { description: 'Post not found.' },
      },
      summary: 'Reply to a post',
      tags: ['posts'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ post_id: Schema.String }))),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.String.annotate({
            description: 'The message to send to the post author.',
          }),
          photo_ids: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma separated list of the IDs of the photos that should be attached to this reply.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/posts/:post_id/report',
    describeRoute({
      description: 'Reports a post to be reviewed by the moderators.',
      operationId: 'report_post',
      responses: {
        '200': { description: 'The post has been reported.' },
        '400': { description: 'Invalid reason parameter or missing details.' },
        '404': { description: 'Post not found.' },
      },
      summary: 'Report a post',
      tags: ['posts'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ post_id: Schema.String }))),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          details: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "An explanation from the current user for why they are reporting this post.   This is useful for users to provide evidence or explain why there is a problem with the post. <br /><br /> NOTE: If reason is set to 'other', details are required.\n",
            }),
          ),
          reason: Schema.String.annotate({
            description:
              "The reason that this post is being reported.  Must be one of: 'spam', 'not free (for sale/trade/borrow)', 'illegal item', 'not family-friendly', 'other', 'mislabeled: is a Want', 'mislabeled: is an Offer'. <br /><br /> NOTE: If reason is set to 'other', the details parameter is required to be set.\n",
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/posts/:post_id/satisfy',
    describeRoute({
      description:
        'Mark an offer or wanted post by the current user as satisfied (eg. an offer has been taken or a wanted has been received).',
      operationId: 'satisfy_post',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PostSchema)) },
          },
          description: 'The updated post.',
        },
        '400': {
          description:
            'Invalid summary or the post is not an offer or wanted post or the post has been withdrawn or has expired.',
        },
        '403': { description: "The user doesn't have permission to access the post." },
        '404': { description: 'Post not found.' },
      },
      summary: 'Satisfy a post',
      tags: ['posts'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ post_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/posts/:post_id/share',
    describeRoute({
      description:
        'Forwards a copy of the post to the current user so that they can forward it to friends.',
      operationId: 'share_post',
      responses: {
        '200': { description: 'Post shared.' },
        '403': { description: "The user doesn't have permission to access the post." },
        '404': { description: 'Post not found.' },
      },
      summary: 'Share a post',
      tags: ['posts'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ post_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/posts/:post_id/unpromise',
    describeRoute({
      description: 'Mark an offer by the current user as unpromised.',
      operationId: 'unpromise_post',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PostSchema)) },
          },
          description: 'The updated post.',
        },
        '400': {
          description:
            'The post is not an offer post or the post has already been satisfied or withdrawn.',
        },
        '403': { description: "The user doesn't have permission to access the post." },
        '404': { description: 'Post not found.' },
      },
      summary: 'Unpromise an offer post',
      tags: ['posts'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ post_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/posts/:post_id/withdraw',
    describeRoute({
      description: 'Mark an offer or wanted post by the current user as withdrawn.',
      operationId: 'withdraw_post',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PostSchema)) },
          },
          description: 'The updated post.',
        },
        '400': {
          description:
            'The post is not an offer or wanted post or the post has already been satisfied or expired.',
        },
        '403': { description: "The user doesn't have permission to access the post." },
        '404': { description: 'Post not found.' },
      },
      summary: 'Withdraw a post',
      tags: ['posts'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ post_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
