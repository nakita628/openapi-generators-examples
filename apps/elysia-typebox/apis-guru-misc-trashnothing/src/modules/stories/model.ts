import { t, type UnwrapSchema } from 'elysia'
import { StorySchema } from '../../components/schemas'

export const StoriesModel = {
  get_storiesQuery: t.Object({
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 50, default: 20 })),
    sort_by: t.Optional(t.String({ default: 'date' })),
    latitude: t.Optional(t.Number()),
    longitude: t.Optional(t.Number()),
    device_pixel_ratio: t.Optional(t.Number({ default: 1 })),
  }),
  get_storiesResponse200: t.Object({ stories: t.Optional(t.Array(StorySchema)) }),
  submit_storyBody: t.Form({
    content: t.String({ description: 'The content of the story.' }),
    device_pixel_ratio: t.Optional(
      t.Numeric({
        description: 'Client device pixel ratio used to determine thumbnail size (default 1.0).',
        default: 1,
      }),
    ),
    photo_ids: t.Optional(
      t.String({
        description:
          'A comma separated list of the IDs of the photos that should be attached to this story.',
      }),
    ),
    sharing: t.String({
      description:
        'Must be set to one of the following two options: public, members <br /><br /> When sharing is set to public, anyone will be able to view the story. When sharing is set to members, only other members will be able to view the story.\n',
    }),
    title: t.String({ maxLength: 80, description: 'The title of the story.' }),
  }),
  get_storyParams: t.Object({ story_id: t.String() }),
  get_storyQuery: t.Object({ device_pixel_ratio: t.Optional(t.Number({ default: 1 })) }),
  like_storyParams: t.Object({ story_id: t.String() }),
  like_storyQuery: t.Object({ device_pixel_ratio: t.Optional(t.Number({ default: 1 })) }),
  unlike_storyParams: t.Object({ story_id: t.String() }),
  unlike_storyQuery: t.Object({ device_pixel_ratio: t.Optional(t.Number({ default: 1 })) }),
  viewed_storyParams: t.Object({ story_id: t.String() }),
} as const

export type StoriesModel = {
  [k in keyof typeof StoriesModel]: UnwrapSchema<(typeof StoriesModel)[k]>
}
