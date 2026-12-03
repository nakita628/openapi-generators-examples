import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const videosHandler = new Hono()
  .get(
    '/videos',
    tbValidator(
      'query',
      Type.Object({
        direction: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['asc'] }),
        ),
        filter: Type.Optional(
          Type.Union([
            Type.Literal('CC'),
            Type.Literal('CC-BY'),
            Type.Literal('CC-BY-NC'),
            Type.Literal('CC-BY-NC-ND'),
            Type.Literal('CC-BY-NC-SA'),
            Type.Literal('CC-BY-ND'),
            Type.Literal('CC-BY-SA'),
            Type.Literal('CC0'),
            Type.Literal('categories'),
            Type.Literal('duration'),
            Type.Literal('in-progress'),
            Type.Literal('minimum_likes'),
            Type.Literal('trending'),
            Type.Literal('upload_date'),
          ]),
        ),
        links: Type.Optional(
          Type.String({ examples: ['https://vimeo.com/122375452,https://vimeo.com/273576296'] }),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        query: Type.String({ examples: ['staff picks'] }),
        sort: Type.Optional(
          Type.Union([
            Type.Literal('alphabetical'),
            Type.Literal('comments'),
            Type.Literal('date'),
            Type.Literal('duration'),
            Type.Literal('likes'),
            Type.Literal('plays'),
            Type.Literal('relevant'),
          ]),
        ),
        uris: Type.Optional(Type.String({ examples: ['/videos/122375452,/videos/273576296'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id',
    tbValidator(
      'param',
      Type.Object({
        video_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/videos/:video_id',
    tbValidator(
      'param',
      Type.Object({
        video_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/videos/:video_id',
    tbValidator(
      'param',
      Type.Object({
        video_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        content_rating: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'A list of values describing the content in this video. You can find the full list in the [`/contentratings`](https://developer.vimeo.com/api/endpoints/videos#GET/contentratings) endpoint.',
          }),
        ),
        description: Type.Optional(
          Type.String({
            description: 'The new description of the video.',
            examples: ['A celebration of 10 years of Staff Picks.'],
          }),
        ),
        embed: Type.Optional(
          Type.Object({
            buttons: Type.Optional(
              Type.Object({
                embed: Type.Optional(
                  Type.Boolean({
                    description: 'Show or hide the Embed button.',
                    examples: ['true'],
                  }),
                ),
                fullscreen: Type.Optional(
                  Type.Boolean({
                    description: 'Show or hide the Fullscreen button.',
                    examples: ['true'],
                  }),
                ),
                hd: Type.Optional(
                  Type.Boolean({ description: 'Show or hide the HD button.', examples: ['true'] }),
                ),
                like: Type.Optional(
                  Type.Boolean({
                    description: 'Show or hide the Like button.',
                    examples: ['true'],
                  }),
                ),
                scaling: Type.Optional(
                  Type.Boolean({
                    description: 'Show or hide the Scaling button (shown only in Fullscreen mode).',
                    examples: ['true'],
                  }),
                ),
                share: Type.Optional(
                  Type.Boolean({
                    description: 'Show or hide the Share button.',
                    examples: ['true'],
                  }),
                ),
                watchlater: Type.Optional(
                  Type.Boolean({
                    description: 'Show or hide the Watch Later button.',
                    examples: ['true'],
                  }),
                ),
              }),
            ),
            color: Type.Optional(
              Type.String({
                description: 'The main color of the embed player.',
                examples: ['#1ab7ea'],
              }),
            ),
            logos: Type.Optional(
              Type.Object({
                custom: Type.Optional(
                  Type.Object({
                    active: Type.Optional(
                      Type.Boolean({
                        description: 'Show or hide your custom logo.',
                        examples: ['true'],
                      }),
                    ),
                    link: Type.Optional(
                      Type.String({
                        description: 'The URL that loads when the user clicks your custom logo.',
                        examples: ['https://example.com'],
                      }),
                    ),
                    sticky: Type.Optional(
                      Type.Boolean({
                        description:
                          'Whether always to show the custom logo or to hide it after time with the rest of the UI.',
                        examples: ['true'],
                      }),
                    ),
                  }),
                ),
                vimeo: Type.Optional(
                  Type.Boolean({ description: 'Show or hide the Vimeo logo.', examples: ['true'] }),
                ),
              }),
            ),
            playbar: Type.Optional(
              Type.Boolean({ description: 'Show or hide the playbar.', examples: ['true'] }),
            ),
            title: Type.Optional(
              Type.Object({
                name: Type.Optional(
                  Type.Union([Type.Literal('hide'), Type.Literal('show'), Type.Literal('user')], {
                    description:
                      'Show or hide the video title, or enable the user to determine whether the video title appears.',
                  }),
                ),
                owner: Type.Optional(
                  Type.Union([Type.Literal('hide'), Type.Literal('show'), Type.Literal('user')], {
                    description:
                      'Show or hide the owner information, or enable the user to determine whether the owner information appears.',
                  }),
                ),
                portrait: Type.Optional(
                  Type.Union([Type.Literal('hide'), Type.Literal('show'), Type.Literal('user')], {
                    description:
                      'Show or hide the owner portrait, or enable the user to determine whether the owner portrait appears.',
                  }),
                ),
              }),
            ),
            volume: Type.Optional(
              Type.Boolean({
                description: 'Show or hide the volume selector.',
                examples: ['true'],
              }),
            ),
          }),
        ),
        license: Type.Optional(
          Type.Union(
            [
              Type.Literal('by'),
              Type.Literal('by-nc'),
              Type.Literal('by-nc-nd'),
              Type.Literal('by-nc-sa'),
              Type.Literal('by-nd'),
              Type.Literal('by-sa'),
              Type.Literal('cc0'),
            ],
            { description: 'The Creative Commons license.' },
          ),
        ),
        locale: Type.Optional(
          Type.String({
            description:
              "The video's default language. For a full list of valid languages, use the [/languages?filter=texttracks](https://developer.vimeo.com/api/endpoints/videos#GET/languages) endpoint.",
            examples: ['en-US'],
          }),
        ),
        name: Type.Optional(
          Type.String({
            description: 'The new title for the video.',
            examples: ['Celebrating 10 Years of Staff Picks'],
          }),
        ),
        password: Type.Optional(
          Type.String({
            description:
              'The password. When you set `privacy.view` to `password`, you must provide the password as an additional parameter.',
            examples: ['hunter1'],
          }),
        ),
        privacy: Type.Optional(
          Type.Object({
            add: Type.Optional(
              Type.Boolean({
                description: 'Whether a user can add the video to an album, channel, or group.',
                examples: ['true'],
              }),
            ),
            comments: Type.Optional(
              Type.Union(
                [Type.Literal('anybody'), Type.Literal('contacts'), Type.Literal('nobody')],
                { description: 'The privacy level required to comment on the video.' },
              ),
            ),
            download: Type.Optional(
              Type.Boolean({
                description:
                  'Whether a user can download the video. Not available to users with a Basic membership.',
                examples: ['true'],
              }),
            ),
            embed: Type.Optional(
              Type.Union(
                [Type.Literal('private'), Type.Literal('public'), Type.Literal('whitelist')],
                {
                  description:
                    "The video's new embed settings. The `whitelist` value enables you to define all valid embed domains. See our [documentation](https://developer.vimeo.com/api/endpoints/videos#/{video_id}/privacy/domains) for details on adding and removing domains.",
                },
              ),
            ),
            view: Type.Optional(
              Type.Union(
                [
                  Type.Literal('anybody'),
                  Type.Literal('contacts'),
                  Type.Literal('disable'),
                  Type.Literal('nobody'),
                  Type.Literal('password'),
                  Type.Literal('unlisted'),
                  Type.Literal('users'),
                ],
                {
                  description:
                    "The video's new privacy setting. When privacy is `users`, `application/json` is the only valid content type. Basic users can't set privacy to `unlisted`.",
                },
              ),
            ),
          }),
        ),
        ratings: Type.Optional(
          Type.Object({
            mpaa: Type.Optional(
              Type.Object({
                reason: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('at'),
                      Type.Literal('bn'),
                      Type.Literal('n'),
                      Type.Literal('sl'),
                      Type.Literal('ss'),
                      Type.Literal('v'),
                    ],
                    {
                      description:
                        "The reason for the video's MPAA rating.\n\nOption descriptions:\n * `at` - Adult themes\n * `bn` - Brief nudity\n * `n` - Nudity\n * `sl` - Strong language\n * `ss` - Sexual situations\n * `v` - Violence\n",
                    },
                  ),
                ),
              }),
            ),
            tv: Type.Optional(
              Type.Object({
                reason: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('d'),
                      Type.Literal('fv'),
                      Type.Literal('l'),
                      Type.Literal('ss'),
                      Type.Literal('v'),
                    ],
                    {
                      description:
                        "The reason for the video's TV rating.\n\nOption descriptions:\n * `d` - Suggestive dialogue\n * `fv` - Fantasy violence\n * `l` - Language\n * `ss` - Sexual situations\n * `v` - Violence\n",
                    },
                  ),
                ),
              }),
            ),
          }),
        ),
        review_page: Type.Optional(
          Type.Object({
            active: Type.Optional(
              Type.Boolean({ description: 'Enable or disable video review.', examples: ['true'] }),
            ),
          }),
        ),
        spatial: Type.Optional(
          Type.Object({
            director_timeline: Type.Optional(
              Type.Array(
                Type.Object({
                  pitch: Type.Number({
                    description: 'The timeline pitch. This value must be between -90 and 90.',
                    examples: [70],
                  }),
                  roll: Type.Optional(Type.Number({ description: 'The timeline roll.' })),
                  time_code: Type.Number({
                    description: 'The 360 director timeline time code.',
                    examples: [5],
                  }),
                  yaw: Type.Number({
                    description: 'The timeline yaw. This value must be between 0 and 360.',
                    examples: [125],
                  }),
                }),
                { description: 'The 360 director timeline.' },
              ),
            ),
            field_of_view: Type.Optional(
              Type.Number({
                description: 'The 360 field of view: default 50, minimum 30, maximum 90.',
                examples: [50],
              }),
            ),
            projection: Type.Optional(
              Type.Union(
                [
                  Type.Literal('cubical'),
                  Type.Literal('cylindrical'),
                  Type.Literal('dome'),
                  Type.Literal('equirectangular'),
                  Type.Literal('pyramid'),
                ],
                { description: 'The 360 spatial projection.' },
              ),
            ),
            stereo_format: Type.Optional(
              Type.Union(
                [Type.Literal('left-right'), Type.Literal('mono'), Type.Literal('top-bottom')],
                { description: 'The 360 spatial stereo format.' },
              ),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/available_channels',
    tbValidator(
      'param',
      Type.Object({
        video_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/categories',
    tbValidator(
      'param',
      Type.Object({
        video_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/videos/:video_id/categories',
    tbValidator(
      'param',
      Type.Object({
        video_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        category: Type.Array(Type.String(), {
          description: "The array of the names of the categories that you're suggesting.",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/comments',
    tbValidator(
      'param',
      Type.Object({
        video_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        direction: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['asc'] }),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/videos/:video_id/comments',
    tbValidator(
      'param',
      Type.Object({
        video_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        text: Type.String({ description: 'The text of the comment.', examples: ['I love this!'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/comments/:comment_id',
    tbValidator(
      'param',
      Type.Object({
        comment_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        video_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/videos/:video_id/comments/:comment_id',
    tbValidator(
      'param',
      Type.Object({
        comment_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        video_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/videos/:video_id/comments/:comment_id',
    tbValidator(
      'param',
      Type.Object({
        comment_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        video_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        text: Type.String({
          description: 'The next text of the comment.',
          examples: ['I love this!'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/comments/:comment_id/replies',
    tbValidator(
      'param',
      Type.Object({
        comment_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        video_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/videos/:video_id/comments/:comment_id/replies',
    tbValidator(
      'param',
      Type.Object({
        comment_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        video_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        text: Type.String({ description: 'The reply to the comment.', examples: ['I love this!'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/credits',
    tbValidator(
      'param',
      Type.Object({
        video_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        direction: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['asc'] }),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        query: Type.Optional(Type.String({ examples: ['Stop motion'] })),
        sort: Type.Optional(Type.Union([Type.Literal('alphabetical'), Type.Literal('date')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/videos/:video_id/credits',
    tbValidator(
      'param',
      Type.Object({
        video_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        email: Type.String({
          description: 'The email address of the credited person.',
          examples: ['user@example.com'],
        }),
        name: Type.String({
          description: 'The name of the credited person.',
          examples: ['Sam Doe'],
        }),
        role: Type.String({
          description: 'The role of the credited person.',
          examples: ['Producer'],
        }),
        user_uri: Type.String({
          description: 'The URI of the Vimeo user who should be given credit in this video.',
          examples: ['/users/152184'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/credits/:credit_id',
    tbValidator(
      'param',
      Type.Object({
        credit_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        video_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/videos/:video_id/credits/:credit_id',
    tbValidator(
      'param',
      Type.Object({
        credit_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        video_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/videos/:video_id/credits/:credit_id',
    tbValidator(
      'param',
      Type.Object({
        credit_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        video_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(
          Type.String({
            description: 'The name of the person being credited.',
            examples: ['Sam Doe'],
          }),
        ),
        role: Type.Optional(
          Type.String({
            description: 'The role of the person being credited.',
            examples: ['Producer'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/likes',
    tbValidator(
      'param',
      Type.Object({
        video_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        direction: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['asc'] }),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Union([Type.Literal('alphabetical'), Type.Literal('date')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/pictures',
    tbValidator(
      'param',
      Type.Object({
        video_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/videos/:video_id/pictures',
    tbValidator(
      'param',
      Type.Object({
        video_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        active: Type.Optional(
          Type.Boolean({
            description:
              'Whether the image created by the `time` field should be the default thumbnail for the video.',
            examples: ['true'],
          }),
        ),
        time: Type.Optional(
          Type.Number({
            description: 'Creates an image of the video from the given time offset.',
            examples: [300],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/pictures/:picture_id',
    tbValidator(
      'param',
      Type.Object({
        picture_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        video_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/videos/:video_id/pictures/:picture_id',
    tbValidator(
      'param',
      Type.Object({
        picture_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        video_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/videos/:video_id/pictures/:picture_id',
    tbValidator(
      'param',
      Type.Object({
        picture_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        video_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        active: Type.Optional(
          Type.Boolean({
            description: 'Whether this thumbnail is the default.',
            examples: ['true'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/presets/:preset_id',
    tbValidator(
      'param',
      Type.Object({
        preset_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        video_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/videos/:video_id/presets/:preset_id',
    tbValidator(
      'param',
      Type.Object({
        preset_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        video_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/videos/:video_id/presets/:preset_id',
    tbValidator(
      'param',
      Type.Object({
        preset_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        video_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/privacy/domains',
    tbValidator(
      'param',
      Type.Object({
        video_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/videos/:video_id/privacy/domains/:domain',
    tbValidator(
      'param',
      Type.Object({
        domain: Type.String({ examples: ['example.com'] }),
        video_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/videos/:video_id/privacy/domains/:domain',
    tbValidator(
      'param',
      Type.Object({
        domain: Type.String({ examples: ['example.com'] }),
        video_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/privacy/users',
    tbValidator(
      'param',
      Type.Object({
        video_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/videos/:video_id/privacy/users',
    tbValidator(
      'param',
      Type.Object({
        video_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/videos/:video_id/privacy/users/:user_id',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        video_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/videos/:video_id/privacy/users/:user_id',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        video_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/tags',
    tbValidator(
      'param',
      Type.Object({
        video_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/videos/:video_id/tags',
    tbValidator(
      'param',
      Type.Object({
        video_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({
          description:
            'The name of the tag to apply. See our documentation on [batch requests](https://developer.vimeo.com/api/common-formats#batch-requests) for more information.',
          examples: ['awesome'],
        }),
        page: Type.Optional(
          Type.Number({ description: 'The page number of the results to show.', examples: [1] }),
        ),
        per_page: Type.Optional(
          Type.Number({
            description:
              'The number of items to show on each page of results, up to a maximum of 100.',
            examples: [10],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/tags/:word',
    tbValidator(
      'param',
      Type.Object({
        video_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        word: Type.String({ examples: ['awesome'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/videos/:video_id/tags/:word',
    tbValidator(
      'param',
      Type.Object({
        video_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        word: Type.String({ examples: ['awesome'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/videos/:video_id/tags/:word',
    tbValidator(
      'param',
      Type.Object({
        video_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        word: Type.String({ examples: ['awesome'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/texttracks',
    tbValidator(
      'param',
      Type.Object({
        video_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/videos/:video_id/texttracks',
    tbValidator(
      'param',
      Type.Object({
        video_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        active: Type.Optional(
          Type.Boolean({
            description:
              'Active text tracks appear in the player and are visible to other users. Only one text track per language can be active.',
            examples: ['true'],
          }),
        ),
        language: Type.String({
          description:
            'The language of the text track. For a complete list of valid languages, use the [/languages?filter=texttracks](https://developer.vimeo.com/api/endpoints/videos#GET/languages) endpoint.',
          examples: ['en-US'],
        }),
        name: Type.String({ description: 'The name of the text track.', examples: ['Commentary'] }),
        type: Type.Union(
          [
            Type.Literal('captions'),
            Type.Literal('chapters'),
            Type.Literal('descriptions'),
            Type.Literal('metadata'),
            Type.Literal('subtitles'),
          ],
          { description: 'The type of the text track.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/texttracks/:texttrack_id',
    tbValidator(
      'param',
      Type.Object({
        texttrack_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        video_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/videos/:video_id/texttracks/:texttrack_id',
    tbValidator(
      'param',
      Type.Object({
        texttrack_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        video_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/videos/:video_id/texttracks/:texttrack_id',
    tbValidator(
      'param',
      Type.Object({
        texttrack_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        video_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        active: Type.Optional(
          Type.Boolean({
            description:
              'Whether the text track is active, meaning that it appears in the player. Only one text track per language, and type, can be active.',
            examples: ['true'],
          }),
        ),
        language: Type.Optional(
          Type.String({
            description:
              'The language of the text track. For a full list of valid languages, use the [/languages?filter=texttracks](https://developer.vimeo.com/api/endpoints/videos#GET/languages) endpoint.',
            examples: ['en-US'],
          }),
        ),
        name: Type.Optional(
          Type.String({ description: 'The name of the text track.', examples: ['Commentary'] }),
        ),
        type: Type.Optional(
          Type.Union(
            [
              Type.Literal('captions'),
              Type.Literal('chapters'),
              Type.Literal('descriptions'),
              Type.Literal('metadata'),
              Type.Literal('subtitles'),
            ],
            { description: 'The text track type.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/videos/:video_id/timelinethumbnails',
    tbValidator(
      'param',
      Type.Object({
        video_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/timelinethumbnails/:thumbnail_id',
    tbValidator(
      'param',
      Type.Object({
        thumbnail_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        video_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/videos/:video_id/versions',
    tbValidator(
      'param',
      Type.Object({
        video_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        file_name: Type.String({
          description: 'The name of the version',
          examples: ['untitled.mp4'],
        }),
        upload: Type.Object({
          approach: Type.Union(
            [
              Type.Literal('post'),
              Type.Literal('pull'),
              Type.Literal('streaming'),
              Type.Literal('tus'),
            ],
            { description: 'Upload approach' },
          ),
          link: Type.Optional(
            Type.String({
              description:
                'If your upload approach is pull, Vimeo will download the video hosted at this public URL. This URL must be valid for at least 24 hours.',
              examples: ['https://example.com'],
            }),
          ),
          redirect_url: Type.Optional(
            Type.String({
              description: "The app's redirect URL. Use this parameter when `approach` is `post`.",
              examples: ['https://example.com'],
            }),
          ),
          size: Type.Optional(Type.String({ description: 'Upload size', examples: ['13623861'] })),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/videos',
    tbValidator(
      'param',
      Type.Object({
        video_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.Literal('related')),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
