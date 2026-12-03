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
  .get(
    '/t/:id/posts.json',
    describeRoute({
      summary: 'Get specific posts from a topic',
      tags: ['Topics'],
      operationId: 'getSpecificPostsFromTopic',
      responses: {
        '200': {
          description: 'specific posts',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    post_stream: Type.Optional(
                      Type.Object({
                        posts: Type.Optional(
                          Type.Array(
                            Type.Object({
                              id: Type.Optional(Type.Integer()),
                              name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              username: Type.Optional(Type.String()),
                              avatar_template: Type.Optional(Type.String()),
                              created_at: Type.Optional(Type.String()),
                              cooked: Type.Optional(Type.String()),
                              post_number: Type.Optional(Type.Integer()),
                              post_type: Type.Optional(Type.Integer()),
                              updated_at: Type.Optional(Type.String()),
                              reply_count: Type.Optional(Type.Integer()),
                              reply_to_post_number: Type.Optional(
                                Type.Union([Type.String(), Type.Null()]),
                              ),
                              quote_count: Type.Optional(Type.Integer()),
                              incoming_link_count: Type.Optional(Type.Integer()),
                              reads: Type.Optional(Type.Integer()),
                              readers_count: Type.Optional(Type.Integer()),
                              score: Type.Optional(Type.Number()),
                              yours: Type.Optional(Type.Boolean()),
                              topic_id: Type.Optional(Type.Integer()),
                              topic_slug: Type.Optional(Type.String()),
                              display_username: Type.Optional(
                                Type.Union([Type.String(), Type.Null()]),
                              ),
                              primary_group_name: Type.Optional(
                                Type.Union([Type.String(), Type.Null()]),
                              ),
                              flair_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              flair_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              flair_bg_color: Type.Optional(
                                Type.Union([Type.String(), Type.Null()]),
                              ),
                              flair_color: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              version: Type.Optional(Type.Integer()),
                              can_edit: Type.Optional(Type.Boolean()),
                              can_delete: Type.Optional(Type.Boolean()),
                              can_recover: Type.Optional(Type.Boolean()),
                              can_wiki: Type.Optional(Type.Boolean()),
                              read: Type.Optional(Type.Boolean()),
                              user_title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              actions_summary: Type.Optional(
                                Type.Array(
                                  Type.Object({
                                    id: Type.Optional(Type.Integer()),
                                    can_act: Type.Optional(Type.Boolean()),
                                  }),
                                ),
                              ),
                              moderator: Type.Optional(Type.Boolean()),
                              admin: Type.Optional(Type.Boolean()),
                              staff: Type.Optional(Type.Boolean()),
                              user_id: Type.Optional(Type.Integer()),
                              hidden: Type.Optional(Type.Boolean()),
                              trust_level: Type.Optional(Type.Integer()),
                              deleted_at: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              user_deleted: Type.Optional(Type.Boolean()),
                              edit_reason: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              can_view_edit_history: Type.Optional(Type.Boolean()),
                              wiki: Type.Optional(Type.Boolean()),
                              reviewable_id: Type.Optional(Type.Integer()),
                              reviewable_score_count: Type.Optional(Type.Integer()),
                              reviewable_score_pending_count: Type.Optional(Type.Integer()),
                            }),
                          ),
                        ),
                      }),
                    ),
                    id: Type.Optional(Type.Integer()),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'api-key': Type.String(), 'api-username': Type.String() })),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ 'post_ids[]': Type.Integer() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/t/:id.json',
    describeRoute({
      summary: 'Get a single topic',
      tags: ['Topics'],
      operationId: 'getTopic',
      responses: {
        '200': {
          description: 'specific posts',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      post_stream: Type.Object(
                        {
                          posts: Type.Array(
                            Type.Object(
                              {
                                id: Type.Integer(),
                                name: Type.String(),
                                username: Type.String(),
                                avatar_template: Type.String(),
                                created_at: Type.String(),
                                cooked: Type.String(),
                                post_number: Type.Integer(),
                                post_type: Type.Integer(),
                                updated_at: Type.String(),
                                reply_count: Type.Integer(),
                                reply_to_post_number: Type.Union([Type.String(), Type.Null()]),
                                quote_count: Type.Integer(),
                                incoming_link_count: Type.Integer(),
                                reads: Type.Integer(),
                                readers_count: Type.Integer(),
                                score: Type.Number(),
                                yours: Type.Boolean(),
                                topic_id: Type.Integer(),
                                topic_slug: Type.String(),
                                display_username: Type.String(),
                                primary_group_name: Type.Union([Type.String(), Type.Null()]),
                                flair_name: Type.Union([Type.String(), Type.Null()]),
                                flair_url: Type.Union([Type.String(), Type.Null()]),
                                flair_bg_color: Type.Union([Type.String(), Type.Null()]),
                                flair_color: Type.Union([Type.String(), Type.Null()]),
                                version: Type.Integer(),
                                can_edit: Type.Boolean(),
                                can_delete: Type.Boolean(),
                                can_recover: Type.Boolean(),
                                can_see_hidden_post: Type.Optional(Type.Boolean()),
                                can_wiki: Type.Boolean(),
                                link_counts: Type.Array(
                                  Type.Object(
                                    {
                                      url: Type.String(),
                                      internal: Type.Boolean(),
                                      reflection: Type.Boolean(),
                                      title: Type.String(),
                                      clicks: Type.Integer(),
                                    },
                                    { additionalProperties: false },
                                  ),
                                ),
                                read: Type.Boolean(),
                                user_title: Type.Union([Type.String(), Type.Null()]),
                                bookmarked: Type.Boolean(),
                                actions_summary: Type.Array(
                                  Type.Object(
                                    { id: Type.Integer(), can_act: Type.Boolean() },
                                    { additionalProperties: false },
                                  ),
                                ),
                                moderator: Type.Boolean(),
                                admin: Type.Boolean(),
                                staff: Type.Boolean(),
                                user_id: Type.Integer(),
                                hidden: Type.Boolean(),
                                trust_level: Type.Integer(),
                                deleted_at: Type.Union([Type.String(), Type.Null()]),
                                user_deleted: Type.Boolean(),
                                edit_reason: Type.Union([Type.String(), Type.Null()]),
                                can_view_edit_history: Type.Boolean(),
                                wiki: Type.Boolean(),
                                reviewable_id: Type.Integer(),
                                reviewable_score_count: Type.Integer(),
                                reviewable_score_pending_count: Type.Integer(),
                              },
                              { additionalProperties: false },
                            ),
                          ),
                          stream: Type.Array(Type.Any()),
                        },
                        { additionalProperties: false },
                      ),
                      timeline_lookup: Type.Array(Type.Any()),
                      suggested_topics: Type.Array(
                        Type.Object(
                          {
                            id: Type.Integer(),
                            title: Type.String(),
                            fancy_title: Type.String(),
                            slug: Type.String(),
                            posts_count: Type.Integer(),
                            reply_count: Type.Integer(),
                            highest_post_number: Type.Integer(),
                            image_url: Type.Union([Type.String(), Type.Null()]),
                            created_at: Type.String(),
                            last_posted_at: Type.Union([Type.String(), Type.Null()]),
                            bumped: Type.Boolean(),
                            bumped_at: Type.String(),
                            archetype: Type.String(),
                            unseen: Type.Boolean(),
                            pinned: Type.Boolean(),
                            unpinned: Type.Union([Type.String(), Type.Null()]),
                            excerpt: Type.String(),
                            visible: Type.Boolean(),
                            closed: Type.Boolean(),
                            archived: Type.Boolean(),
                            bookmarked: Type.Union([Type.String(), Type.Null()]),
                            liked: Type.Union([Type.String(), Type.Null()]),
                            tags: Type.Array(
                              Type.Object({
                                id: Type.Integer(),
                                name: Type.String(),
                                slug: Type.String(),
                              }),
                            ),
                            tags_descriptions: Type.Object({}, { additionalProperties: false }),
                            like_count: Type.Integer(),
                            views: Type.Integer(),
                            category_id: Type.Integer(),
                            featured_link: Type.Union([Type.String(), Type.Null()]),
                            posters: Type.Array(
                              Type.Object(
                                {
                                  extras: Type.String(),
                                  description: Type.String(),
                                  user: Type.Object(
                                    {
                                      id: Type.Integer(),
                                      username: Type.String(),
                                      name: Type.String(),
                                      avatar_template: Type.String(),
                                    },
                                    { additionalProperties: false },
                                  ),
                                },
                                { additionalProperties: false },
                              ),
                            ),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                      tags: Type.Array(
                        Type.Object({
                          id: Type.Integer(),
                          name: Type.String(),
                          slug: Type.String(),
                        }),
                      ),
                      tags_descriptions: Type.Object({}, { additionalProperties: false }),
                      id: Type.Integer(),
                      title: Type.String(),
                      fancy_title: Type.String(),
                      posts_count: Type.Integer(),
                      created_at: Type.String(),
                      views: Type.Integer(),
                      reply_count: Type.Integer(),
                      like_count: Type.Integer(),
                      last_posted_at: Type.Union([Type.String(), Type.Null()]),
                      visible: Type.Boolean(),
                      closed: Type.Boolean(),
                      archived: Type.Boolean(),
                      has_summary: Type.Boolean(),
                      archetype: Type.String(),
                      slug: Type.String(),
                      category_id: Type.Integer(),
                      word_count: Type.Union([Type.Integer(), Type.Null()]),
                      deleted_at: Type.Union([Type.String(), Type.Null()]),
                      user_id: Type.Integer(),
                      featured_link: Type.Union([Type.String(), Type.Null()]),
                      pinned_globally: Type.Boolean(),
                      pinned_at: Type.Union([Type.String(), Type.Null()]),
                      pinned_until: Type.Union([Type.String(), Type.Null()]),
                      image_url: Type.Union([Type.String(), Type.Null()]),
                      slow_mode_seconds: Type.Integer(),
                      draft: Type.Union([Type.String(), Type.Null()]),
                      draft_key: Type.String(),
                      draft_sequence: Type.Integer(),
                      unpinned: Type.Union([Type.String(), Type.Null()]),
                      pinned: Type.Boolean(),
                      current_post_number: Type.Optional(Type.Integer()),
                      highest_post_number: Type.Union([Type.Integer(), Type.Null()]),
                      deleted_by: Type.Union([Type.String(), Type.Null()]),
                      has_deleted: Type.Boolean(),
                      actions_summary: Type.Array(
                        Type.Object(
                          {
                            id: Type.Integer(),
                            count: Type.Integer(),
                            hidden: Type.Boolean(),
                            can_act: Type.Boolean(),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                      chunk_size: Type.Integer(),
                      bookmarked: Type.Boolean(),
                      bookmarks: Type.Array(Type.Any()),
                      topic_timer: Type.Union([Type.String(), Type.Null()]),
                      message_bus_last_id: Type.Integer(),
                      participant_count: Type.Integer(),
                      show_read_indicator: Type.Boolean(),
                      thumbnails: Type.Union([Type.String(), Type.Null()]),
                      slow_mode_enabled_until: Type.Union([Type.String(), Type.Null()]),
                      details: Type.Object(
                        {
                          can_edit: Type.Boolean(),
                          notification_level: Type.Integer(),
                          can_move_posts: Type.Boolean(),
                          can_delete: Type.Boolean(),
                          can_remove_allowed_users: Type.Boolean(),
                          can_create_post: Type.Boolean(),
                          can_reply_as_new_topic: Type.Boolean(),
                          can_invite_to: Type.Optional(Type.Boolean()),
                          can_invite_via_email: Type.Optional(Type.Boolean()),
                          can_flag_topic: Type.Optional(Type.Boolean()),
                          can_convert_topic: Type.Boolean(),
                          can_review_topic: Type.Boolean(),
                          can_close_topic: Type.Boolean(),
                          can_archive_topic: Type.Boolean(),
                          can_split_merge_topic: Type.Boolean(),
                          can_edit_staff_notes: Type.Boolean(),
                          can_toggle_topic_visibility: Type.Boolean(),
                          can_pin_unpin_topic: Type.Boolean(),
                          can_banner_topic: Type.Optional(Type.Boolean()),
                          can_moderate_category: Type.Boolean(),
                          can_remove_self_id: Type.Integer(),
                          participants: Type.Optional(
                            Type.Array(
                              Type.Object(
                                {
                                  id: Type.Integer(),
                                  username: Type.String(),
                                  name: Type.String(),
                                  avatar_template: Type.String(),
                                  post_count: Type.Integer(),
                                  primary_group_name: Type.Union([Type.String(), Type.Null()]),
                                  flair_name: Type.Union([Type.String(), Type.Null()]),
                                  flair_url: Type.Union([Type.String(), Type.Null()]),
                                  flair_color: Type.Union([Type.String(), Type.Null()]),
                                  flair_bg_color: Type.Union([Type.String(), Type.Null()]),
                                  flair_group_id: Type.Optional(
                                    Type.Union([Type.Integer(), Type.Null()]),
                                  ),
                                  admin: Type.Boolean(),
                                  moderator: Type.Boolean(),
                                  trust_level: Type.Integer(),
                                },
                                { additionalProperties: false },
                              ),
                            ),
                          ),
                          created_by: Type.Object(
                            {
                              id: Type.Integer(),
                              username: Type.String(),
                              name: Type.String(),
                              avatar_template: Type.String(),
                            },
                            { additionalProperties: false },
                          ),
                          last_poster: Type.Object(
                            {
                              id: Type.Integer(),
                              username: Type.String(),
                              name: Type.String(),
                              avatar_template: Type.String(),
                            },
                            { additionalProperties: false },
                          ),
                        },
                        { additionalProperties: false },
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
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
      summary: 'Remove a topic',
      tags: ['Topics'],
      operationId: 'removeTopic',
      responses: { '200': { description: 'specific posts' } },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'api-key': Type.String(), 'api-username': Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/t/-/:id.json',
    describeRoute({
      summary: 'Update a topic',
      tags: ['Topics'],
      operationId: 'updateTopic',
      responses: {
        '200': {
          description: 'topic updated',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    basic_topic: Type.Optional(
                      Type.Object({
                        id: Type.Optional(Type.Integer()),
                        title: Type.Optional(Type.String()),
                        fancy_title: Type.Optional(Type.String()),
                        slug: Type.Optional(Type.String()),
                        posts_count: Type.Optional(Type.Integer()),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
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
              title: Type.Optional(Type.String()),
              category_id: Type.Optional(Type.Integer()),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/t/:id/invite.json',
    describeRoute({
      summary: 'Invite to topic',
      tags: ['Topics', 'Invites'],
      operationId: 'inviteToTopic',
      responses: {
        '200': {
          description: 'topic updated',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    user: Type.Optional(
                      Type.Object({
                        id: Type.Optional(Type.Integer()),
                        username: Type.Optional(Type.String()),
                        name: Type.Optional(Type.String()),
                        avatar_template: Type.Optional(Type.String()),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'api-key': Type.String(), 'api-username': Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ user: Type.Optional(Type.String()), email: Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/t/:id/invite-group.json',
    describeRoute({
      summary: 'Invite group to topic',
      tags: ['Topics', 'Invites'],
      operationId: 'inviteGroupToTopic',
      responses: {
        '200': {
          description: 'invites to a PM',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    group: Type.Optional(
                      Type.Object({
                        id: Type.Optional(Type.Integer()),
                        name: Type.Optional(Type.String()),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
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
          group: Type.Optional(Type.String({ description: 'The name of the group to invite' })),
          should_notify: Type.Optional(
            Type.Boolean({ description: 'Whether to notify the group, it defaults to true' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/t/:id/bookmark.json',
    describeRoute({
      summary: 'Bookmark topic',
      tags: ['Topics'],
      operationId: 'bookmarkTopic',
      responses: { '200': { description: 'topic updated' } },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'api-key': Type.String(), 'api-username': Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/t/:id/status.json',
    describeRoute({
      summary: 'Update the status of a topic',
      tags: ['Topics'],
      operationId: 'updateTopicStatus',
      responses: {
        '200': {
          description: 'topic updated',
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
        },
      },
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
          status: Type.Union([
            Type.Literal('closed'),
            Type.Literal('pinned'),
            Type.Literal('pinned_globally'),
            Type.Literal('archived'),
            Type.Literal('visible'),
          ]),
          enabled: Type.Union([Type.Literal('true'), Type.Literal('false')]),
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
    '/t/:id/notifications.json',
    describeRoute({
      summary: 'Set notification level',
      tags: ['Topics'],
      operationId: 'setNotificationLevel',
      responses: {
        '200': {
          description: 'topic updated',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ success: Type.Optional(Type.String({ examples: ['OK'] })) }),
                ),
              ),
            },
          },
        },
      },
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
  .put(
    '/t/:id/change-timestamp.json',
    describeRoute({
      summary: 'Update topic timestamp',
      tags: ['Topics'],
      operationId: 'updateTopicTimestamp',
      responses: {
        '200': {
          description: 'topic updated',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ success: Type.Optional(Type.String({ examples: ['OK'] })) }),
                ),
              ),
            },
          },
        },
      },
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
    '/t/:id/timer.json',
    describeRoute({
      summary: 'Create topic timer',
      tags: ['Topics'],
      operationId: 'createTopicTimer',
      responses: {
        '200': {
          description: 'topic updated',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.String({ examples: ['OK'] })),
                    execute_at: Type.Optional(Type.String()),
                    duration: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    based_on_last_post: Type.Optional(Type.Boolean()),
                    closed: Type.Optional(Type.Boolean()),
                    category_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                  }),
                ),
              ),
            },
          },
        },
      },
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
          time: Type.Optional(Type.String({ examples: [''] })),
          status_type: Type.Optional(Type.String()),
          based_on_last_post: Type.Optional(Type.Boolean()),
          category_id: Type.Optional(Type.Integer()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/t/external_id/:external_id.json',
    describeRoute({
      summary: 'Get topic by external_id',
      tags: ['Topics'],
      operationId: 'getTopicByExternalId',
      responses: { '301': { description: 'redirects to /t/{topic_id}.json' } },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ external_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
