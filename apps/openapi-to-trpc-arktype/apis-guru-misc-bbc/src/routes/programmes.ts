import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { NitroSchema } from '../components'

const t = initTRPC.create()

export const programmesRouter = t.router({
  getProgrammes: t.procedure
    .input(
      type({
        'sort?':
          "'group_position' | 'pid' | 'position' | 'promotion' | 'release_date' | 'relevance' | 'scheduled_start' | 'strict_title' | 'title' | 'tree'",
        'sort_direction?': "'ascending' | 'descending'",
        'mixin?': type(
          type.enumerated(
            'alternate_images',
            'ancestor_titles',
            'availability',
            'available_simulcasts',
            'available_versions',
            'available_webcasts',
            'contributions',
            'duration',
            'genre_groupings',
            'genre_groups',
            'images',
            'is_embeddable',
            'previous_next',
            'programme_type',
            'related_links',
            'titles',
            'versions_availability',
          ),
        ).array(),
        'audio_described?': type("'true' | 'false'").array(),
        'availability?': type("'available' | 'pending'").array(),
        'availability_entity_type?': type("'episode' | 'clip'").array(),
        'availability_from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'availability_type?': type("'ondemand' | 'webcast' | 'simulcast'").array(),
        'children_of?': type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
        'descendants_of?': type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
        'duration?': type("'short' | 'medium' | 'long'").array(),
        'entity_type?': type("'brand' | 'series' | 'episode' | 'clip'").array(),
        'format?': 'string[]',
        'genre?': 'string[]',
        'group?': type('string')
          .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        'initial_letter?': type('string').narrow(
          (data, ctx) => [...data].length === 1 || ctx.mustBe('exactly 1 character'),
        ),
        'initial_letter_end?': type('string').narrow(
          (data, ctx) => [...data].length === 1 || ctx.mustBe('exactly 1 character'),
        ),
        'initial_letter_start?': type('string').narrow(
          (data, ctx) => [...data].length === 1 || ctx.mustBe('exactly 1 character'),
        ),
        'initial_letter_strict?': type(
          type('string').narrow(
            (data, ctx) => [...data].length === 1 || ctx.mustBe('exactly 1 character'),
          ),
        ).array(),
        'item?': type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
        'master_brand?': 'string[]',
        'media_set?': 'string',
        'media_type?': type("'audio' | 'audio_video'").array(),
        'page?': 'number.integer >= 1',
        'page_size?': 'number.integer <= 300',
        'partner_id?': type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
        'partner_pid?': type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
        'payment_type?': type("'free' | 'bbcstore' | 'uscansvod'").array(),
        'people?': type('string')
          .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        'pid?': type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
        'promoted_for?': 'string',
        'q?': 'string',
        'signed?': type("'exclusive' | 'inclusive' | 'exclude'").array(),
        'tag_name?': 'string',
        'tag_scheme?': 'string',
        'tleo?': type("'true' | 'false'").array(),
        'version?': type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
        'embargoed?': "'include' | 'exclude' | 'only'",
      }),
    )
    .output(NitroSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
