import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const tHandler = new Hono()
  .put(
    '/t/-/:id.json',
    describeRoute({
      operationId: 'updateTopic',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    basic_topic: Type.Optional(
                      Type.Object({
                        fancy_title: Type.Optional(Type.String()),
                        id: Type.Optional(Type.Integer()),
                        posts_count: Type.Optional(Type.Integer()),
                        slug: Type.Optional(Type.String()),
                        title: Type.Optional(Type.String()),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'topic updated',
        },
      },
      summary: 'Update a topic',
      tags: ['Topics'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'api-key': Type.String(), 'api-username': Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          topic: Type.Optional(
            Type.Object({
              category_id: Type.Optional(Type.Integer()),
              title: Type.Optional(Type.String()),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/t/external_id/:external_id.json',
    describeRoute({
      operationId: 'getTopicByExternalId',
      responses: { '301': { description: 'redirects to /t/{topic_id}.json' } },
      summary: 'Get topic by external_id',
      tags: ['Topics'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ external_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/t/:id.json',
    describeRoute({
      operationId: 'getTopic',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      actions_summary: Type.Array(
                        Type.Object(
                          {
                            can_act: Type.Boolean(),
                            count: Type.Integer(),
                            hidden: Type.Boolean(),
                            id: Type.Integer(),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                      archetype: Type.String(),
                      archived: Type.Boolean(),
                      bookmarked: Type.Boolean(),
                      bookmarks: Type.Array(Type.Any()),
                      category_id: Type.Integer(),
                      chunk_size: Type.Integer(),
                      closed: Type.Boolean(),
                      created_at: Type.String(),
                      current_post_number: Type.Optional(Type.Integer()),
                      deleted_at: Type.Union([Type.String(), Type.Null()]),
                      deleted_by: Type.Union([Type.String(), Type.Null()]),
                      details: Type.Object(
                        {
                          can_archive_topic: Type.Boolean(),
                          can_close_topic: Type.Boolean(),
                          can_convert_topic: Type.Boolean(),
                          can_create_post: Type.Boolean(),
                          can_delete: Type.Boolean(),
                          can_edit: Type.Boolean(),
                          can_edit_staff_notes: Type.Boolean(),
                          can_flag_topic: Type.Optional(Type.Boolean()),
                          can_invite_to: Type.Optional(Type.Boolean()),
                          can_invite_via_email: Type.Optional(Type.Boolean()),
                          can_moderate_category: Type.Boolean(),
                          can_move_posts: Type.Boolean(),
                          can_pin_unpin_topic: Type.Boolean(),
                          can_remove_allowed_users: Type.Boolean(),
                          can_remove_self_id: Type.Integer(),
                          can_reply_as_new_topic: Type.Boolean(),
                          can_review_topic: Type.Boolean(),
                          can_split_merge_topic: Type.Boolean(),
                          can_toggle_topic_visibility: Type.Boolean(),
                          created_by: Type.Object(
                            {
                              avatar_template: Type.String(),
                              id: Type.Integer(),
                              name: Type.String(),
                              username: Type.String(),
                            },
                            { additionalProperties: false },
                          ),
                          last_poster: Type.Object(
                            {
                              avatar_template: Type.String(),
                              id: Type.Integer(),
                              name: Type.String(),
                              username: Type.String(),
                            },
                            { additionalProperties: false },
                          ),
                          notification_level: Type.Integer(),
                          participants: Type.Optional(
                            Type.Array(
                              Type.Object(
                                {
                                  admin: Type.Boolean(),
                                  avatar_template: Type.String(),
                                  flair_bg_color: Type.Union([Type.String(), Type.Null()]),
                                  flair_color: Type.Union([Type.String(), Type.Null()]),
                                  flair_name: Type.Union([Type.String(), Type.Null()]),
                                  flair_url: Type.Union([Type.String(), Type.Null()]),
                                  id: Type.Integer(),
                                  moderator: Type.Boolean(),
                                  name: Type.String(),
                                  post_count: Type.Integer(),
                                  primary_group_name: Type.Union([Type.String(), Type.Null()]),
                                  trust_level: Type.Integer(),
                                  username: Type.String(),
                                },
                                { additionalProperties: false },
                              ),
                            ),
                          ),
                        },
                        { additionalProperties: false },
                      ),
                      draft: Type.Union([Type.String(), Type.Null()]),
                      draft_key: Type.String(),
                      draft_sequence: Type.Integer(),
                      fancy_title: Type.String(),
                      featured_link: Type.Union([Type.String(), Type.Null()]),
                      has_deleted: Type.Boolean(),
                      has_summary: Type.Boolean(),
                      highest_post_number: Type.Union([Type.Integer(), Type.Null()]),
                      id: Type.Integer(),
                      image_url: Type.Union([Type.String(), Type.Null()]),
                      last_posted_at: Type.Union([Type.String(), Type.Null()]),
                      like_count: Type.Integer(),
                      message_bus_last_id: Type.Integer(),
                      participant_count: Type.Integer(),
                      pinned: Type.Boolean(),
                      pinned_at: Type.Union([Type.String(), Type.Null()]),
                      pinned_globally: Type.Boolean(),
                      pinned_until: Type.Union([Type.String(), Type.Null()]),
                      post_stream: Type.Object(
                        {
                          posts: Type.Array(
                            Type.Object(
                              {
                                actions_summary: Type.Array(
                                  Type.Object(
                                    { can_act: Type.Boolean(), id: Type.Integer() },
                                    { additionalProperties: false },
                                  ),
                                ),
                                admin: Type.Boolean(),
                                avatar_template: Type.String(),
                                bookmarked: Type.Boolean(),
                                can_delete: Type.Boolean(),
                                can_edit: Type.Boolean(),
                                can_recover: Type.Boolean(),
                                can_view_edit_history: Type.Boolean(),
                                can_wiki: Type.Boolean(),
                                cooked: Type.String(),
                                created_at: Type.String(),
                                deleted_at: Type.Union([Type.String(), Type.Null()]),
                                display_username: Type.String(),
                                edit_reason: Type.Union([Type.String(), Type.Null()]),
                                flair_bg_color: Type.Union([Type.String(), Type.Null()]),
                                flair_color: Type.Union([Type.String(), Type.Null()]),
                                flair_name: Type.Union([Type.String(), Type.Null()]),
                                flair_url: Type.Union([Type.String(), Type.Null()]),
                                hidden: Type.Boolean(),
                                id: Type.Integer(),
                                incoming_link_count: Type.Integer(),
                                link_counts: Type.Array(
                                  Type.Object(
                                    {
                                      clicks: Type.Integer(),
                                      internal: Type.Boolean(),
                                      reflection: Type.Boolean(),
                                      title: Type.String(),
                                      url: Type.String(),
                                    },
                                    { additionalProperties: false },
                                  ),
                                ),
                                moderator: Type.Boolean(),
                                name: Type.String(),
                                post_number: Type.Integer(),
                                post_type: Type.Integer(),
                                primary_group_name: Type.Union([Type.String(), Type.Null()]),
                                quote_count: Type.Integer(),
                                read: Type.Boolean(),
                                readers_count: Type.Integer(),
                                reads: Type.Integer(),
                                reply_count: Type.Integer(),
                                reply_to_post_number: Type.Union([Type.String(), Type.Null()]),
                                reviewable_id: Type.Integer(),
                                reviewable_score_count: Type.Integer(),
                                reviewable_score_pending_count: Type.Integer(),
                                score: Type.Integer(),
                                staff: Type.Boolean(),
                                topic_id: Type.Integer(),
                                topic_slug: Type.String(),
                                trust_level: Type.Integer(),
                                updated_at: Type.String(),
                                user_deleted: Type.Boolean(),
                                user_id: Type.Integer(),
                                user_title: Type.Union([Type.String(), Type.Null()]),
                                username: Type.String(),
                                version: Type.Integer(),
                                wiki: Type.Boolean(),
                                yours: Type.Boolean(),
                              },
                              { additionalProperties: false },
                            ),
                          ),
                          stream: Type.Array(Type.Any()),
                        },
                        { additionalProperties: false },
                      ),
                      posts_count: Type.Integer(),
                      reply_count: Type.Integer(),
                      show_read_indicator: Type.Boolean(),
                      slow_mode_enabled_until: Type.Union([Type.String(), Type.Null()]),
                      slow_mode_seconds: Type.Integer(),
                      slug: Type.String(),
                      suggested_topics: Type.Array(
                        Type.Object(
                          {
                            archetype: Type.String(),
                            archived: Type.Boolean(),
                            bookmarked: Type.Union([Type.String(), Type.Null()]),
                            bumped: Type.Boolean(),
                            bumped_at: Type.String(),
                            category_id: Type.Integer(),
                            closed: Type.Boolean(),
                            created_at: Type.String(),
                            excerpt: Type.String(),
                            fancy_title: Type.String(),
                            featured_link: Type.Union([Type.String(), Type.Null()]),
                            highest_post_number: Type.Integer(),
                            id: Type.Integer(),
                            image_url: Type.Union([Type.String(), Type.Null()]),
                            last_posted_at: Type.Union([Type.String(), Type.Null()]),
                            like_count: Type.Integer(),
                            liked: Type.Union([Type.String(), Type.Null()]),
                            pinned: Type.Boolean(),
                            posters: Type.Array(
                              Type.Object(
                                {
                                  description: Type.String(),
                                  extras: Type.String(),
                                  user: Type.Object(
                                    {
                                      avatar_template: Type.String(),
                                      id: Type.Integer(),
                                      name: Type.String(),
                                      username: Type.String(),
                                    },
                                    { additionalProperties: false },
                                  ),
                                },
                                { additionalProperties: false },
                              ),
                            ),
                            posts_count: Type.Integer(),
                            reply_count: Type.Integer(),
                            slug: Type.String(),
                            tags: Type.Array(Type.Any()),
                            tags_descriptions: Type.Object({}, { additionalProperties: false }),
                            title: Type.String(),
                            unpinned: Type.Union([Type.String(), Type.Null()]),
                            unseen: Type.Boolean(),
                            views: Type.Integer(),
                            visible: Type.Boolean(),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                      tags: Type.Array(Type.Any()),
                      tags_descriptions: Type.Object({}, { additionalProperties: false }),
                      thumbnails: Type.Union([Type.String(), Type.Null()]),
                      timeline_lookup: Type.Array(Type.Any()),
                      title: Type.String(),
                      topic_timer: Type.Union([Type.String(), Type.Null()]),
                      unpinned: Type.Union([Type.String(), Type.Null()]),
                      user_id: Type.Integer(),
                      views: Type.Integer(),
                      visible: Type.Boolean(),
                      word_count: Type.Union([Type.Integer(), Type.Null()]),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
          description: 'specific posts',
        },
      },
      summary: 'Get a single topic',
      tags: ['Topics'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'api-key': Type.String(), 'api-username': Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/t/:id.json',
    describeRoute({
      operationId: 'removeTopic',
      responses: { '200': { description: 'specific posts' } },
      summary: 'Remove a topic',
      tags: ['Topics'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'api-key': Type.String(), 'api-username': Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/t/:id/bookmark.json',
    describeRoute({
      operationId: 'bookmarkTopic',
      responses: { '200': { description: 'topic updated' } },
      summary: 'Bookmark topic',
      tags: ['Topics'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'api-key': Type.String(), 'api-username': Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/t/:id/change-timestamp.json',
    describeRoute({
      operationId: 'updateTopicTimestamp',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ success: Type.Optional(Type.String({ examples: ['OK'] })) }),
                ),
              ),
            },
          },
          description: 'topic updated',
        },
      },
      summary: 'Update topic timestamp',
      tags: ['Topics'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'api-key': Type.String(), 'api-username': Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ timestamp: Type.String({ examples: ['1594291380'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/t/:id/invite.json',
    describeRoute({
      operationId: 'inviteToTopic',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    user: Type.Optional(
                      Type.Object({
                        avatar_template: Type.Optional(Type.String()),
                        id: Type.Optional(Type.Integer()),
                        name: Type.Optional(Type.String()),
                        username: Type.Optional(Type.String()),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'topic updated',
        },
      },
      summary: 'Invite to topic',
      tags: ['Topics', 'Invites'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'api-key': Type.String(), 'api-username': Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ email: Type.Optional(Type.String()), user: Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/t/:id/notifications.json',
    describeRoute({
      operationId: 'setNotificationLevel',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ success: Type.Optional(Type.String({ examples: ['OK'] })) }),
                ),
              ),
            },
          },
          description: 'topic updated',
        },
      },
      summary: 'Set notification level',
      tags: ['Topics'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'api-key': Type.String(), 'api-username': Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          notification_level: Type.Union([
            Type.Literal('0'),
            Type.Literal('1'),
            Type.Literal('2'),
            Type.Literal('3'),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/t/:id/posts.json',
    describeRoute({
      operationId: 'getSpecificPostsFromTopic',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(Type.Integer()),
                    post_stream: Type.Optional(
                      Type.Object({
                        posts: Type.Optional(
                          Type.Array(
                            Type.Object({
                              actions_summary: Type.Optional(
                                Type.Array(
                                  Type.Object({
                                    can_act: Type.Optional(Type.Boolean()),
                                    id: Type.Optional(Type.Integer()),
                                  }),
                                ),
                              ),
                              admin: Type.Optional(Type.Boolean()),
                              avatar_template: Type.Optional(Type.String()),
                              can_delete: Type.Optional(Type.Boolean()),
                              can_edit: Type.Optional(Type.Boolean()),
                              can_recover: Type.Optional(Type.Boolean()),
                              can_view_edit_history: Type.Optional(Type.Boolean()),
                              can_wiki: Type.Optional(Type.Boolean()),
                              cooked: Type.Optional(Type.String()),
                              created_at: Type.Optional(Type.String()),
                              deleted_at: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              display_username: Type.Optional(
                                Type.Union([Type.String(), Type.Null()]),
                              ),
                              edit_reason: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              flair_bg_color: Type.Optional(
                                Type.Union([Type.String(), Type.Null()]),
                              ),
                              flair_color: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              flair_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              flair_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              hidden: Type.Optional(Type.Boolean()),
                              id: Type.Optional(Type.Integer()),
                              incoming_link_count: Type.Optional(Type.Integer()),
                              moderator: Type.Optional(Type.Boolean()),
                              name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              post_number: Type.Optional(Type.Integer()),
                              post_type: Type.Optional(Type.Integer()),
                              primary_group_name: Type.Optional(
                                Type.Union([Type.String(), Type.Null()]),
                              ),
                              quote_count: Type.Optional(Type.Integer()),
                              read: Type.Optional(Type.Boolean()),
                              readers_count: Type.Optional(Type.Integer()),
                              reads: Type.Optional(Type.Integer()),
                              reply_count: Type.Optional(Type.Integer()),
                              reply_to_post_number: Type.Optional(
                                Type.Union([Type.String(), Type.Null()]),
                              ),
                              reviewable_id: Type.Optional(Type.Integer()),
                              reviewable_score_count: Type.Optional(Type.Integer()),
                              reviewable_score_pending_count: Type.Optional(Type.Integer()),
                              score: Type.Optional(Type.Integer()),
                              staff: Type.Optional(Type.Boolean()),
                              topic_id: Type.Optional(Type.Integer()),
                              topic_slug: Type.Optional(Type.String()),
                              trust_level: Type.Optional(Type.Integer()),
                              updated_at: Type.Optional(Type.String()),
                              user_deleted: Type.Optional(Type.Boolean()),
                              user_id: Type.Optional(Type.Integer()),
                              user_title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              username: Type.Optional(Type.String()),
                              version: Type.Optional(Type.Integer()),
                              wiki: Type.Optional(Type.Boolean()),
                              yours: Type.Optional(Type.Boolean()),
                            }),
                          ),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'specific posts',
        },
      },
      summary: 'Get specific posts from a topic',
      tags: ['Topics'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'api-key': Type.String(), 'api-username': Type.String() })),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ 'post_ids[]': Type.Integer() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/t/:id/status.json',
    describeRoute({
      operationId: 'updateTopicStatus',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.String({ examples: ['OK'] })),
                    topic_status_update: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  }),
                ),
              ),
            },
          },
          description: 'topic updated',
        },
      },
      summary: 'Update the status of a topic',
      tags: ['Topics'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'api-key': Type.String(), 'api-username': Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          enabled: Type.Union([Type.Literal('true'), Type.Literal('false')]),
          status: Type.Union([
            Type.Literal('closed'),
            Type.Literal('pinned'),
            Type.Literal('pinned_globally'),
            Type.Literal('archived'),
            Type.Literal('visible'),
          ]),
          until: Type.Optional(
            Type.String({
              description: 'Only required for `pinned` and `pinned_globally`',
              examples: ['2030-12-31'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/t/:id/timer.json',
    describeRoute({
      operationId: 'createTopicTimer',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    based_on_last_post: Type.Optional(Type.Boolean()),
                    category_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    closed: Type.Optional(Type.Boolean()),
                    duration: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    execute_at: Type.Optional(Type.String()),
                    success: Type.Optional(Type.String({ examples: ['OK'] })),
                  }),
                ),
              ),
            },
          },
          description: 'topic updated',
        },
      },
      summary: 'Create topic timer',
      tags: ['Topics'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'api-key': Type.String(), 'api-username': Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          based_on_last_post: Type.Optional(Type.Boolean()),
          category_id: Type.Optional(Type.Integer()),
          status_type: Type.Optional(Type.String()),
          time: Type.Optional(Type.String({ examples: [''] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
