import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ClassificationSchema = v.pipe(
  v.partial(
    v.object({
      attributes: v.partial(
        v.object({
          created_at: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          display_name: v.pipe(
            v.string(),
            v.description('Human readable representation of the classification'),
          ),
          metadata: v.pipe(
            v.object({}),
            v.description(
              'An object with more detailed information about the classification.\nThe possible members are different per type of classification.\n',
            ),
          ),
          parent_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'This will be replaced by the relationship `parent` in a future update.<br/>\nFor hierarchical classifications, this is the ID of the parent classification\n',
            ),
            v.metadata({ deprecated: true }),
          ),
          tree_path: v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'For hierarchical classifications this is the list of IDs reflecting the hierarchy starting\nwith the root level node.\n',
            ),
            v.metadata({
              examples: [
                ['cf6cfcd6-6221-4b63-b068-14d885193a8e', '6172c736-8d9e-4d40-8c43-8bf7070c0c94'],
              ],
            }),
          ),
          type: v.pipe(
            v.picklist(['AlternateFeedType', 'Genre', 'Industry', 'Language', 'MediaRating']),
            v.description(
              'The type of classification. The type of retrievable classifications depends on the privileges\nof the credential being used.\n',
            ),
            v.metadata({ examples: ['Genre'] }),
          ),
          updated_at: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          value: v.pipe(
            v.string(),
            v.description(
              'The value the classification represents. The meaning of this attribute depends on the type of classification.\n',
            ),
          ),
          value_path: v.pipe(
            v.string(),
            v.description(
              'For hierarchical classifications this is a concatenated string of all the classification\nvalues from the root to this classification using a `: ` as separator.\n',
            ),
            v.metadata({ examples: ['Comedy: Standup'] }),
          ),
        }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['c1fbb1bf-45b1-4803-986e-123166f7f427'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description('The type of resource. This is always `classifications`'),
        v.metadata({ examples: ['classifications'] }),
      ),
    }),
  ),
  v.description(
    "A classification, in general, is something that can describe other resources, such as countries, genres or\nlanguages. How they're described (included or excluded, and whether they're the primary classification\nof this type) is handled using other resources. Different functions of ART19 rely on classifications differently,\nand could have an effect only on directory information, or may have an effect on ad decisioning.\n",
  ),
)

export type Classification = v.InferOutput<typeof ClassificationSchema>

export const ResourceIdentifierSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the resource'),
      v.metadata({ examples: ['2d7e9be5-0b5a-43d3-9b75-04ec0c0edae8'] }),
    ),
    type: v.pipe(v.string(), v.description('The type of the resource')),
  }),
)

export type ResourceIdentifier = v.InferOutput<typeof ResourceIdentifierSchema>

export const ClassificationInclusionSchema = v.pipe(
  v.partial(
    v.object({
      attributes: v.partial(
        v.object({
          classification_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'This will be replaced by the relationship `classification` in a future update.<br/>\nThe ID of the classification linked to the entity\n',
            ),
            v.metadata({ examples: ['497aad13-1c96-41d8-80e2-9a5aa7bc96fa'], deprecated: true }),
          ),
          classification_type: v.pipe(
            v.picklist(['AlternateFeedType', 'Genre', 'Industry', 'Language', 'MediaRating']),
            v.description(
              'This will be replaced by the relationship `classification` in a future update.<br/>',
            ),
            v.metadata({ deprecated: true }),
          ),
          classified_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'This will be replaced by the relationship `classified` in a future update.<br/>\nThe ID of the entity linked to the classification\n',
            ),
            v.metadata({ examples: ['8e9dc5d8-8a16-424e-ba96-6a7261a9a23b'], deprecated: true }),
          ),
          classified_type: v.pipe(
            v.picklist(['Series', 'Season', 'Episode']),
            v.description(
              'This will be replaced by the relationship `classified` in a future update.<br/>',
            ),
            v.metadata({ deprecated: true }),
          ),
          created_at: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          position: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The position or order of the linked classification within the classified resource',
            ),
          ),
          primary: v.pipe(
            v.boolean(),
            v.description(
              'When `true` it describes the best classification of a specific type for a given\nclassified item\n',
            ),
          ),
          updated_at: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['c1fbb1bf-45b1-4803-986e-123166f7f427'] }),
      ),
      relationships: v.partial(
        v.object({ classification: v.partial(v.object({ data: ResourceIdentifierSchema })) }),
      ),
      type: v.pipe(
        v.string(),
        v.description('The type of resource. This is always `classification_inclusion`'),
        v.metadata({ examples: ['classification_inclusion'] }),
      ),
    }),
  ),
  v.description(
    'Connects a Classification with a classified item like a Series, Season or Episode.\n',
  ),
)

export type ClassificationInclusion = v.InferOutput<typeof ClassificationInclusionSchema>

export const CreditSchema = v.pipe(
  v.partial(
    v.object({
      attributes: v.partial(
        v.object({
          created_at: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          position: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The order of this credit within all credits of the referenced creditable entity',
            ),
          ),
          type: v.pipe(
            v.picklist([
              'AnchorCredit',
              'AssociateProducerCredit',
              'AuthorCredit',
              'CastCredit',
              'CoHostCredit',
              'ComposerCredit',
              'CreatorCredit',
              'Credit',
              'DirectorCredit',
              'EditorCredit',
              'EngineerCredit',
              'ExecutiveProducerCredit',
              'GuestCoHostCredit',
              'GuestCredit',
              'GuestHostCredit',
              'HeadWriterCredit',
              'HostCredit',
              'ProducerCredit',
              'ReporterCredit',
              'SeniorProducerCredit',
              'SidekickCredit',
              'VideoProducerCredit',
              'WriterCredit',
            ]),
            v.description('The type of credit the linked person has on the referenced entity'),
          ),
          updated_at: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['c1fbb1bf-45b1-4803-986e-123166f7f427'] }),
      ),
      relationships: v.partial(
        v.object({
          creditable: v.partial(v.object({ data: ResourceIdentifierSchema })),
          person: v.partial(v.object({ data: ResourceIdentifierSchema })),
        }),
      ),
      type: v.pipe(
        v.string(),
        v.description('The type of resource. This is always `credits`'),
        v.metadata({ examples: ['credits'] }),
      ),
    }),
  ),
  v.description(
    'A credit links a specific person to a series, season, or episode in a specific role.\n',
  ),
)

export type Credit = v.InferOutput<typeof CreditSchema>

export const EpisodeSchema = v.partial(
  v.object({
    attributes: v.partial(
      v.object({
        allow_user_comments: v.pipe(
          v.boolean(),
          v.description('Only visible to credentials having write privileges for the series.\n'),
        ),
        cascaded_cover_image_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'This will be replaced by the relationship `cascaded_cover_image` in a future update.<br/>\nThe image ID of the cover art for this episode. This is the preferred image ID to use.\nIf there is no specific cover for the episode, the image ID of the season or the\nseries will be returned, whichever has one defined.\nThe `/images` endpoint provides details to the image.\n',
          ),
          v.metadata({ examples: ['ec8f13bf-77c0-40fe-933a-8c088c16bc17'], deprecated: true }),
        ),
        cover_image_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'This will be replaced by the relationship `cover_image` in a future update.<br/>\nThe image ID of the cover art for this episode, if an episode-specific image has been provided.\nThe `/images` endpoint provideds details to the image.\n',
          ),
          v.metadata({ examples: ['ec8f13bf-77c0-40fe-933a-8c088c16bc17'], deprecated: true }),
        ),
        created_at: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        description: v.pipe(
          v.string(),
          v.description('The description of the episode, possibly in HTML format'),
          v.metadata({ examples: ['<p><strong>Some</strong> funny example.</p>'] }),
        ),
        description_is_html: v.pipe(
          v.boolean(),
          v.description('Determines whether `description` is in HTML format or plain.'),
        ),
        description_plain: v.pipe(
          v.string(),
          v.description(
            'The description with all HTML markup removed. If the description does not contain markup,\nthis is identical to `description`.\n',
          ),
          v.metadata({ examples: ['Some funny example.'] }),
        ),
        file_name: v.pipe(
          v.string(),
          v.description(
            'The file name, without extension, to present users when downloading the episode',
          ),
        ),
        itunes_type: v.pipe(
          v.picklist(['full', 'bonus', 'trailer']),
          v.description("The type of the episode according to Apple's type categorization"),
        ),
        listen_count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The number of total downloads all time for this episode.\nOnly visible if the credential has the right privilege on the series.\n',
          ),
        ),
        premium_status: v.pipe(
          v.picklist(['active', 'inactive', 'force-active', 'force-inactive']),
          v.description('The current premium status of the episode'),
        ),
        published: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, the episode will be available for download and included in the feed as soon as its\nrelease time is reached, provided it has a valid media file, and `release_end_at` is in the future (if applicable).\n',
          ),
        ),
        release_end_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The date and time when an episode will no longer be included in the feed, or available for download.\n`Published` will remain `true` unless the episode is manually unpublished.\n',
          ),
        ),
        release_immediately: v.pipe(
          v.boolean(),
          v.description(
            "If `true`, the episode's release time is set in a way it is considered released right away.\nOnly visible if the credential has write privileges on the series.\n",
          ),
          v.metadata({ deprecated: true }),
        ),
        released_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The date and time when an episode will be released. It will be available for download and included\nin the feed if this time is reached, `published` is set to `true`, and the episode has a media file.\n',
          ),
        ),
        rss_guid: v.pipe(
          v.string(),
          v.description(
            'A globally unique identifier describing the episode. This ID is commonly used by podcast applications\nto determine whether an episode has already been downloaded or not.\n',
          ),
        ),
        season_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'Use the relationship `season` instead.<br />\nThe ID of the season an episode belongs to. This can be `null`. A series can have episodes with and\nwithout seasons at the same time.\n',
          ),
          v.metadata({ examples: ['eba5523d-e73a-43ec-bfd9-140ce9db76ac'], deprecated: true }),
        ),
        series_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'Use the relationship `series` instead.<br />\nThe ID of the series an episode belongs to.\n',
          ),
          v.metadata({ examples: ['9897f8cb-ffa7-4674-9529-c6037826c738'], deprecated: true }),
        ),
        sort_title: v.pipe(
          v.string(),
          v.description(
            'The title of the episode modified for sorting. This converts all characters to\nlower case, removes an eventually leading `The` as well as leading and trailling whitespace characters.\n',
          ),
          v.metadata({ examples: ['big hit'] }),
        ),
        status: v.pipe(
          v.picklist(['active', 'inactive']),
          v.description('The status of an episode'),
        ),
        title: v.pipe(
          v.string(),
          v.description('The title of the episode'),
          v.metadata({ examples: ['The Big Hit'] }),
        ),
        updated_at: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['c1fbb1bf-45b1-4803-986e-123166f7f427'] }),
    ),
    relationships: v.partial(
      v.object({
        cascaded_cover_image: v.pipe(
          v.partial(v.object({ data: ResourceIdentifierSchema })),
          v.description(
            'The cover art for this episode. This is the preferred image to use.\nIf there is no specific cover image for the episode, the cover of the season or the\nseries will be returned, whichever has one defined.\nThe `/images` endpoint provides details to the image.\n',
          ),
        ),
        classification_inclusions: v.partial(v.object({ data: v.array(ResourceIdentifierSchema) })),
        cover_image: v.pipe(
          v.partial(v.object({ data: ResourceIdentifierSchema })),
          v.description(
            'The cover art for this episode, if an episode-specific image has been provided.\nThe `/images` endpoint provideds details to the image.\n',
          ),
        ),
        credits: v.partial(v.object({ data: v.array(ResourceIdentifierSchema) })),
        default_marker_points: v.pipe(
          v.partial(v.object({ data: v.array(ResourceIdentifierSchema) })),
          v.description('Only visible if the credential has write privileges on the series'),
        ),
        episode_versions: v.pipe(
          v.partial(v.object({ data: v.array(ResourceIdentifierSchema) })),
          v.description('Only visible if the credential has write privileges on the series'),
        ),
        images: v.partial(v.object({ data: v.array(ResourceIdentifierSchema) })),
        season: v.partial(v.object({ data: ResourceIdentifierSchema })),
        segment_lists: v.pipe(
          v.partial(v.object({ data: v.array(ResourceIdentifierSchema) })),
          v.description('Only visible if the credential has write privileges on the series'),
        ),
        series: v.partial(v.object({ data: ResourceIdentifierSchema })),
        taggings: v.pipe(
          v.partial(v.object({ data: v.array(ResourceIdentifierSchema) })),
          v.metadata({ deprecated: true }),
        ),
        tags: v.pipe(
          v.partial(v.object({ data: v.array(ResourceIdentifierSchema) })),
          v.metadata({ deprecated: true }),
        ),
      }),
    ),
    type: v.pipe(
      v.string(),
      v.description('The type of resource. This is always `episodes`'),
      v.metadata({ examples: ['episodes'] }),
    ),
  }),
)

export type Episode = v.InferOutput<typeof EpisodeSchema>

export const ImageSchema = v.partial(
  v.object({
    attributes: v.partial(
      v.object({
        bucket_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'This will be replaced by the relationship `bucket` in a future update.<br/>\nThe ID of the owning entity\n',
          ),
          v.metadata({ examples: ['687282a1-faf7-4d37-8f4a-cbddedf6db8f'], deprecated: true }),
        ),
        bucket_type: v.pipe(
          v.picklist(['AdRepAccount', 'Agency', 'Network', 'Series', 'User']),
          v.description(
            'This will be replaced by the relationship `bucket` in a future update.<br/>\nThe type of the owning entity\n',
          ),
          v.metadata({ deprecated: true }),
        ),
        created_at: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        crop_data: v.partial(
          v.object({
            height: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.description('The height of the crop area'),
              v.metadata({ examples: [3000] }),
            ),
            left: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.description('The left coordinate of the crop area'),
              v.metadata({ examples: [100] }),
            ),
            top: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.description('The top coordinate of the crop area'),
              v.metadata({ examples: [150] }),
            ),
            width: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.description('The width of the crop area'),
              v.metadata({ examples: [3000] }),
            ),
          }),
        ),
        status: v.pipe(
          v.picklist(['invalid', 'processing', 'uploaded', 'valid']),
          v.description(
            'The current value of the image state machine. It starts with `uploaded` and\ntransitions to `processing` once a worker has picked it up. If all variations and\nstyles of an image have been successfully created, the status becomes `valid`. In\ncase of a problem during the processing it changes to `invalid`.\n',
          ),
        ),
        updated_at: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['c1fbb1bf-45b1-4803-986e-123166f7f427'] }),
    ),
    relationships: v.partial(
      v.object({ media_assets: v.partial(v.object({ data: v.array(ResourceIdentifierSchema) })) }),
    ),
    type: v.pipe(
      v.string(),
      v.description('The type of resource. This is always `images`'),
      v.metadata({ examples: ['images'] }),
    ),
  }),
)

export type Image = v.InferOutput<typeof ImageSchema>

export const LinksSchema = v.partial(
  v.object({
    first: v.pipe(
      v.string(),
      v.description('A URL to retrieve the first page of data keeping the provided page size'),
    ),
    last: v.pipe(
      v.string(),
      v.description('A URL to retrieve the last page of data keeping the provided page size'),
    ),
    next: v.pipe(
      v.string(),
      v.description('A URL to retrieve the next page of data keeping the provided page size'),
    ),
    prev: v.pipe(
      v.string(),
      v.description('A URL to retrieve the previous page of keeping using the provided page size'),
    ),
    self: v.pipe(v.string(), v.description('A URL to retrieve the collection as the primary data')),
  }),
)

export type Links = v.InferOutput<typeof LinksSchema>

export const MediaAssetSchema = v.partial(
  v.object({
    attributes: v.partial(
      v.object({
        attachment_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'This will be replaced by the relationship `attachment` in a future update.<br/>\nThe ID of the entity this media asset is attached to\n',
          ),
          v.metadata({ examples: ['09a93847-d5bf-47b4-90d6-854e95011951'], deprecated: true }),
        ),
        attachment_type: v.pipe(
          v.picklist(['Image', 'Segment', 'SegmentList']),
          v.description(
            'This will be replaced by the relationship `attachment` in a future update.<br/>\nThe type of the entity this media asset is attached to\n',
          ),
          v.metadata({ deprecated: true }),
        ),
        cdn_url: v.pipe(
          v.string(),
          v.description('The CDN-URL where the media asset is available'),
        ),
        content_type: v.pipe(
          v.string(),
          v.description('The MIME type of the media asset'),
          v.metadata({ examples: ['image/jpeg'] }),
        ),
        created_at: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        file_name: v.pipe(
          v.string(),
          v.description('The filename of the media asset without any path components.\n'),
        ),
        file_size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The size in bytes of the media asset'),
          v.metadata({ examples: [2544307] }),
        ),
        size_height: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The height in pixels of the media asset, if the media asset is an image'),
          v.metadata({ examples: [1839] }),
        ),
        size_width: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The width in pixels of the media asset, if the media asset is an image'),
          v.metadata({ examples: [1839] }),
        ),
        style: v.pipe(
          v.picklist([
            'info',
            'itunes',
            'medium',
            'original',
            'regular',
            'square-400',
            'square-640',
            'square-888',
            'square-3000',
            'stripped-original',
            'thumb',
            'waveform_data',
          ]),
          v.description(
            'The style of the media asset. A media asset is part of a collection of related media files,\nfor example an image or an episode (audio). Images usually have differently sized versions,\nand episodes can have different audio formats.\n',
          ),
          v.metadata({ examples: ['regular'] }),
        ),
        updated_at: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['c1fbb1bf-45b1-4803-986e-123166f7f427'] }),
    ),
    type: v.pipe(
      v.string(),
      v.description('The type of resource. This is always `media_assets`'),
      v.metadata({ examples: ['media_assets'] }),
    ),
  }),
)

export type MediaAsset = v.InferOutput<typeof MediaAssetSchema>

export const NetworkSchema = v.partial(
  v.object({
    attributes: v.partial(
      v.object({
        copyright: v.pipe(v.string(), v.description('The copyright of the network')),
        created_at: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        description: v.pipe(
          v.string(),
          v.description('The description of the network eventually in HTML format'),
          v.metadata({ examples: ['<p><strong>Some</strong> funny example.</p>'] }),
        ),
        description_is_html: v.pipe(
          v.boolean(),
          v.description('Determines whether `description` is in HTML format or plain.'),
        ),
        description_plain: v.pipe(
          v.string(),
          v.description(
            'The description with all HTML markup removed. If the description does not contain markup\nthis is identitcal to `description`.\n',
          ),
          v.metadata({ examples: ['Some funny example.'] }),
        ),
        facebook_url: v.pipe(v.string(), v.description('Where to find this network on Facebook')),
        instagram_url: v.pipe(v.string(), v.description('Where to find this network on Instagram')),
        linkedin_url: v.pipe(v.string(), v.description('Where to find the network on LinkedIn')),
        name: v.pipe(v.string(), v.description('The name of the network')),
        public_email: v.pipe(v.string(), v.description('A public point of contact through email')),
        public_page_enabled: v.pipe(
          v.boolean(),
          v.description(
            "If this is `true`, a public web page for this network is available under\n`https://art19.com/networks/{slug}`, where `slug` is the value of the corresponding attribute.\nThis public page provides details about the network as well as descriptive links to all its\nseries' public pages. If this is `false`, no such public page is available.\n",
          ),
        ),
        slug: v.pipe(
          v.string(),
          v.description(
            'The unique slug for the network also used on its public page for example.\nThis value is unique system-wide amongst all networks _and_ series.\n',
          ),
        ),
        tumblr_url: v.pipe(v.string(), v.description('Where to find the network on Tumblr')),
        twitter_url: v.pipe(v.string(), v.description('Where to find the network on Twitter')),
        updated_at: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        website_url: v.pipe(v.string(), v.description('A public website for the network')),
      }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['c1fbb1bf-45b1-4803-986e-123166f7f427'] }),
    ),
    relationships: v.partial(
      v.object({
        cover_image: v.pipe(
          v.partial(v.object({ data: ResourceIdentifierSchema })),
          v.description('The cover image for the network'),
        ),
        images: v.pipe(
          v.partial(v.object({ data: v.array(ResourceIdentifierSchema) })),
          v.description(
            'A collection of images linked to the network. This currently only includes\nthe cover image for the network.\n',
          ),
        ),
        parent: v.pipe(
          v.partial(v.object({ data: ResourceIdentifierSchema })),
          v.description('The parent network of the network'),
        ),
        series: v.pipe(
          v.partial(v.object({ data: v.array(ResourceIdentifierSchema) })),
          v.description('List of series within the network which are accessible to you'),
        ),
      }),
    ),
    type: v.pipe(
      v.string(),
      v.description('The type of resource. This is always `networks`'),
      v.metadata({ examples: ['networks'] }),
    ),
  }),
)

export type Network = v.InferOutput<typeof NetworkSchema>

export const PersonSchema = v.partial(
  v.object({
    attributes: v.partial(
      v.object({
        avatar_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'This will be replaced by the relationship `avatar` in a future update.<br/>\nThe image ID of an avatar or head shot of the person. Details can be\nretrieved using the `/images` endpoint.\n',
          ),
          v.metadata({ examples: ['686ae786-6bbe-42f4-9a51-9e1cf207fc8b'], deprecated: true }),
        ),
        biography: v.pipe(v.string(), v.description('The biography of the person without markup.')),
        born: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('The birthday of the person'),
        ),
        created_at: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        died: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('The day of death of the person'),
        ),
        first_name: v.pipe(v.string(), v.description('The first name of the person')),
        from_country: v.pipe(v.string(), v.description('The country the person is from')),
        from_locality: v.pipe(v.string(), v.description('The locality or city the person is from')),
        from_region: v.pipe(
          v.string(),
          v.description('The region/state/province the person is from'),
        ),
        last_name: v.pipe(v.string(), v.description('The last name of the person')),
        public_email: v.pipe(v.string(), v.description('The public email contact for the person')),
        updated_at: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['c1fbb1bf-45b1-4803-986e-123166f7f427'] }),
    ),
    relationships: v.partial(
      v.object({
        avatar: v.pipe(
          v.partial(v.object({ data: ResourceIdentifierSchema })),
          v.description(
            'The avatar or head shot of the person. Details can be retrieved using the `/images` endpoint.\n',
          ),
        ),
      }),
    ),
    type: v.pipe(
      v.string(),
      v.description('The type of resource. This is always `people`'),
      v.metadata({ examples: ['people'] }),
    ),
  }),
)

export type Person = v.InferOutput<typeof PersonSchema>

export const ResourceLinkSchema = v.pipe(
  v.partial(
    v.object({
      self: v.pipe(v.string(), v.description('A URL to retrieve the resource as the primary data')),
    }),
  ),
  v.description('Links related to the retrieved resource'),
)

export type ResourceLink = v.InferOutput<typeof ResourceLinkSchema>

export const SeasonSchema = v.partial(
  v.object({
    attributes: v.partial(
      v.object({
        cascaded_cover_image_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            "This will be replaced by the relationship `cascaded_cover_image` in a future update.<br/>\nThe image ID of the cover art for this season. If there is no specific cover for the season,\nthe image ID of the series' cover art will be returned.\nThe `/images` endpoint provideds details to the image.\n",
          ),
          v.metadata({ examples: ['ec8f13bf-77c0-40fe-933a-8c088c16bc17'], deprecated: true }),
        ),
        cover_image_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'This will be replaced by the relationship `cover_image` in a future update.<br/>\nThe image ID of the cover art for this season. The `/images` endpoint provideds details to the image.\n',
          ),
          v.metadata({ examples: ['ec8f13bf-77c0-40fe-933a-8c088c16bc17'], deprecated: true }),
        ),
        created_at: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        description: v.pipe(
          v.string(),
          v.description('The description of the season eventually in HTML format'),
          v.metadata({ examples: ['<p><strong>Some</strong> funny example.</p>'] }),
        ),
        description_is_html: v.pipe(
          v.boolean(),
          v.description('Determines whether `description` is in HTML format or plain.'),
        ),
        description_plain: v.pipe(
          v.string(),
          v.description(
            'The description with all HTML markup removed. If the description does not contain markup\nthis is identitcal to `description`.\n',
          ),
          v.metadata({ examples: ['Some funny example.'] }),
        ),
        first_released_episode_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'This will be replaced by the relationship `first_released_episode` in a future update.<br/>\nThe ID of the first released episode within the season\n',
          ),
          v.metadata({ examples: ['73a97f1a-5c3c-4226-8ab3-1d7f9e486e4d'], deprecated: true }),
        ),
        last_released_episode_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'This will be replaced by the relationship `last_released_episode` in a future update.<br/>\nThe ID of the most recently released episode within the season\n',
          ),
          v.metadata({ examples: ['a50b7a22-2128-46d7-b3df-2b308df21bf0'], deprecated: true }),
        ),
        season_number: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of the season. This could be `null` as well.'),
          v.metadata({ examples: [1] }),
        ),
        sort_title: v.pipe(
          v.string(),
          v.description(
            'The title of the season modified for sorting. This converts all characters to\nlower case, removes an eventually leading `The` as well as leading and trailling whitespace characters.\n',
          ),
          v.metadata({ examples: ['awesome season'] }),
        ),
        status: v.pipe(
          v.picklist(['active', 'inactive']),
          v.description('The current status of the season'),
        ),
        title: v.pipe(
          v.string(),
          v.description('The title of the season'),
          v.metadata({ examples: ['The Aweseom Season'] }),
        ),
        updated_at: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['c1fbb1bf-45b1-4803-986e-123166f7f427'] }),
    ),
    relationships: v.partial(
      v.object({
        cascaded_cover_image: v.pipe(
          v.partial(v.object({ data: ResourceIdentifierSchema })),
          v.description(
            "The cover art for this season. If there is no specific cover for the season,\nthe cover image of the series' cover art will be returned.\nThe `/images` endpoint provideds details to the image.\n",
          ),
        ),
        classification_inclusions: v.partial(v.object({ data: v.array(ResourceIdentifierSchema) })),
        cover_image: v.pipe(
          v.partial(v.object({ data: ResourceIdentifierSchema })),
          v.description('The cover image for the season'),
        ),
        credits: v.partial(v.object({ data: v.array(ResourceIdentifierSchema) })),
        episodes: v.partial(v.object({ data: v.array(ResourceIdentifierSchema) })),
        first_released_episode: v.pipe(
          v.partial(v.object({ data: ResourceIdentifierSchema })),
          v.description('The first released episode within the season'),
        ),
        images: v.partial(v.object({ data: v.array(ResourceIdentifierSchema) })),
        last_released_episode: v.pipe(
          v.partial(v.object({ data: ResourceIdentifierSchema })),
          v.description('The most recently released episode within the season'),
        ),
        series: v.partial(v.object({ data: ResourceIdentifierSchema })),
        taggings: v.pipe(
          v.partial(v.object({ data: v.array(ResourceIdentifierSchema) })),
          v.metadata({ deprecated: true }),
        ),
        tags: v.pipe(
          v.partial(v.object({ data: v.array(ResourceIdentifierSchema) })),
          v.metadata({ deprecated: true }),
        ),
      }),
    ),
    type: v.pipe(
      v.string(),
      v.description('The type of resource. This is always `seasons`'),
      v.metadata({ examples: ['seasons'] }),
    ),
  }),
)

export type Season = v.InferOutput<typeof SeasonSchema>

export const SeriesSchema = v.partial(
  v.object({
    attributes: v.partial(
      v.object({
        amazon_subscription_url: v.pipe(
          v.string(),
          v.description('The Amazon Music subscription URL'),
        ),
        castbox_subscription_url: v.pipe(v.string(), v.description('The CastBox subscription URL')),
        cover_image_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'This will be replaced by the relationship `cover_image` in a future update.<br/>\nThe image ID of the cover art for this series. The `/images` endpoint provideds details to the image.\n',
          ),
          v.metadata({ examples: ['ec8f13bf-77c0-40fe-933a-8c088c16bc17'], deprecated: true }),
        ),
        created_at: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        description: v.pipe(
          v.string(),
          v.description('The description of the series eventually in HTML format'),
          v.metadata({ examples: ['<p><strong>Some</strong> funny example.</p>'] }),
        ),
        description_is_html: v.pipe(
          v.boolean(),
          v.description('Determines whether `description` is in HTML format or plain.'),
        ),
        description_plain: v.pipe(
          v.string(),
          v.description(
            'The description with all HTML markup removed. If the description does not contain markup\nthis is identitcal to `description`.\n',
          ),
          v.metadata({ examples: ['Some funny example.'] }),
        ),
        facebook_url: v.pipe(v.string(), v.description('The URL of the series on Facebook')),
        google_subscription_url: v.pipe(v.string(), v.description('The Google subscription URL')),
        iheart_subscription_url: v.pipe(
          v.string(),
          v.description('The iHeartRadio subscription URL'),
        ),
        instagram_url: v.pipe(v.string(), v.description('The URL of the series on Instagram')),
        itunes_subscription_badge_enabled: v.pipe(
          v.boolean(),
          v.description(
            'If `null` or `true`, the ART19 web player will render an iTunes subscription badge',
          ),
        ),
        itunes_subscription_url: v.pipe(
          v.string(),
          v.description('The Apple iTunes subscription URL'),
        ),
        linkedin_url: v.pipe(v.string(), v.description('The URL of the series on LinkedIn')),
        pocket_casts_subscription_url: v.pipe(
          v.string(),
          v.description('The Pocket Casts subscription URL'),
        ),
        podcast_subscription_url: v.pipe(
          v.string(),
          v.description('The URL of the RSS feed'),
          v.metadata({ examples: ['https://rss.art19.com/greatest-show-ever'] }),
        ),
        public_page_enabled: v.pipe(
          v.boolean(),
          v.description(
            'If this is `true`, a public web page for this series is available under\n`https://art19.com/shows/{slug}`, where `slug` is the value of the corresponding attribute.\nThis public page provides details about the series as well as descriptive links to all its\nepisodes. If this is `false`, no such public page is available.\n',
          ),
        ),
        public_title: v.pipe(
          v.string(),
          v.description('If present, this is the preferred title for the series in the RSS Feed'),
        ),
        radio_public_subscription_url: v.pipe(
          v.string(),
          v.description('The RadioPublic subscription URL'),
        ),
        rss_author: v.pipe(v.string(), v.description('The author responsible for the RSS feed')),
        rss_copyright: v.pipe(
          v.string(),
          v.description(
            'The copyright disclaimer for the contents of the show, appearing after a © symbol, e.g. `2020 ART19, Inc.`',
          ),
        ),
        rss_email: v.pipe(v.string(), v.description('The pubic point of contact for the show')),
        rss_owner: v.pipe(v.string(), v.description('The name of the contact for the show')),
        slug: v.pipe(
          v.string(),
          v.description(
            "This slug is unique over all series and networks system wide and is used to access the series' feed\nas well as its eventually enabled public page on ART19.\n",
          ),
          v.metadata({ examples: ['greatest-show-ever'] }),
        ),
        sort_title: v.pipe(
          v.string(),
          v.description(
            'The title of the series modified for sorting. This converts all characters to\nlower case, removes an eventually leading `The` as well as leading and trailling whitespace characters.\n',
          ),
          v.metadata({ examples: ['greatest show ever'] }),
        ),
        spotify_subscription_badge_enabled: v.pipe(
          v.boolean(),
          v.description(
            'If `null` or `true`, the ART19 web player will render a Spotify subscription badge',
          ),
        ),
        spotify_subscription_url: v.pipe(v.string(), v.description('The Spotify subscription URL')),
        status: v.pipe(
          v.picklist(['active', 'inactive']),
          v.description('The status of the series'),
        ),
        stitcher_subscription_badge_enabled: v.pipe(
          v.boolean(),
          v.description(
            'If `null` or `true`, the ART19 web player will render a Stitcher subscription badge',
          ),
        ),
        stitcher_subscription_url: v.pipe(
          v.string(),
          v.description('The Stitcher subscription URL'),
        ),
        title: v.pipe(
          v.string(),
          v.description('The title of the series'),
          v.metadata({ examples: ['The greatest show ever'] }),
        ),
        tumblr_url: v.pipe(v.string(), v.description('The URL of the series on Tumblr')),
        tune_in_subscription_url: v.pipe(v.string(), v.description('The TuneIn subscription URL')),
        twitter_url: v.pipe(v.string(), v.description('The URL of the series on Twitter')),
        type: v.pipe(v.literal('Series'), v.description('The type of the series')),
        updated_at: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        website_url: v.pipe(v.string(), v.description('The custom website URL for the series')),
      }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['c1fbb1bf-45b1-4803-986e-123166f7f427'] }),
    ),
    relationships: v.partial(
      v.object({
        classification_inclusions: v.partial(v.object({ data: v.array(ResourceIdentifierSchema) })),
        cover_image: v.pipe(
          v.partial(v.object({ data: ResourceIdentifierSchema })),
          v.description('The cover image for the series'),
        ),
        credits: v.partial(v.object({ data: v.array(ResourceIdentifierSchema) })),
        episodes: v.partial(v.object({ data: v.array(ResourceIdentifierSchema) })),
        images: v.partial(v.object({ data: v.array(ResourceIdentifierSchema) })),
        network: v.partial(v.object({ data: ResourceIdentifierSchema })),
        seasons: v.partial(v.object({ data: v.array(ResourceIdentifierSchema) })),
        taggings: v.pipe(
          v.partial(v.object({ data: v.array(ResourceIdentifierSchema) })),
          v.metadata({ deprecated: true }),
        ),
        tags: v.pipe(
          v.partial(v.object({ data: v.array(ResourceIdentifierSchema) })),
          v.metadata({ deprecated: true }),
        ),
      }),
    ),
    type: v.pipe(
      v.string(),
      v.description('The type of resource. This is always `series`'),
      v.metadata({ examples: ['series'] }),
    ),
  }),
)

export type Series = v.InferOutput<typeof SeriesSchema>

export const ApiKeySecurityScheme = {
  description:
    'Authentication is **REQUIRED** for all APIs using an API token, which is placed into an HTTP Authorization header.\n\nThis token is generated by ART19 Support and consists of a shared secret placed in the `token`\nparameter and a credential ID placed in the `credential` parameter.\n\nThe final Authorization header will look like this:\n\n```\nAuthorization: Token token="V2h5LCBoZWxsbyB0aGVyZSE=", credential="8f71320c-fdbc-4934-b3b9-f1eda4fb39a9"\n```\n',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}

export const ForbiddenResponse = {
  description:
    'Forbidden\n\nThe provided credential is not authorized to access the requested resource or collection.\n[See RFC 7231 § 6.5.3](https://tools.ietf.org/html/rfc7231#section-6.5.3)\n',
}
export const NotAcceptableResponse = {
  description:
    'Not Acceptable\n\nThe client requested a response format which cannot be satisfied. Ensure that you specify the\ncorrect `Accept` header. [See RFC 7231 § 6.5.6](https://tools.ietf.org/html/rfc7231#section-6.5.6).\n',
}
export const NotFoundResponse = {
  description:
    'Not Found\n\nThe requested resource/collection does not exist. [See RFC 7231 § 6.5.4](https://tools.ietf.org/html/rfc7231#section-6.5.4).\n',
}
export const RateLimitExceededResponse = {
  description: 'Rate limit exceeded',
  headers: {
    'Retry-After': {
      description:
        'The number of seconds after which the request can be retried.\nSince the rate limit is per minute, this value ranges from 1 to 59.\nConforms to [RFC 7231 § 7.1.3](https://tools.ietf.org/html/rfc7231#section-7.1.3).\n',
      schema: v.pipe(v.number(), v.integer()),
    },
  },
}
export const UnauthorizedResponse = {
  description:
    'Unauthorized\n\nA valid credential was not supplied, but one is required.\n[See RFC 7235 § 3.1](https://tools.ietf.org/html/rfc7235#section-3.1).\nA `WWW-Authenticate` header is not currently returned.\n',
}

export const getClassificationInclusionsHandler = defineHandler({
  query: v.partial(
    v.object({
      'ids[]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
      'page[number]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      'page[size]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      classification_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      classification_type: v.picklist([
        'AlternateFeedType',
        'Genre',
        'Industry',
        'Language',
        'MediaRating',
      ]),
      classified_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      classified_type: v.picklist(['Series', 'Season', 'Episode']),
      q: v.string(),
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['classification_value', 'created_at', 'position'])),
      ),
    }),
  ),
  response: v.partial(
    v.object({ data: v.array(ClassificationInclusionSchema), links: LinksSchema }),
  ),
})

export const getClassificationInclusionsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(v.object({ data: ClassificationInclusionSchema, links: ResourceLinkSchema })),
})

export const getClassificationsHandler = defineHandler({
  query: v.partial(
    v.object({
      'ids[]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
      'page[number]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      'page[size]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      type: v.picklist(['AlternateFeedType', 'Genre', 'Industry', 'Language', 'MediaRating']),
      q: v.string(),
      is_country: v.string(),
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['created_at', 'updated_at', 'value'])),
      ),
    }),
  ),
  response: v.partial(v.object({ data: v.array(ClassificationSchema), links: LinksSchema })),
})

export const getClassificationsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(v.object({ data: ClassificationSchema, links: ResourceLinkSchema })),
})

export const getCreditsHandler = defineHandler({
  query: v.partial(
    v.object({
      'ids[]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
      'page[number]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      'page[size]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      creditable_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      creditable_type: v.picklist(['Series', 'Season', 'Episode']),
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['created_at', 'position', 'updated_at'])),
      ),
    }),
  ),
  response: v.partial(v.object({ data: v.array(CreditSchema), links: LinksSchema })),
})

export const getCreditsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(v.object({ data: CreditSchema, links: ResourceLinkSchema })),
})

export const getEpisodesHandler = defineHandler({
  query: v.object({
    'ids[]': v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    'page[number]': v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
    ),
    'page[size]': v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(100),
    ),
    included_in_inventory_calendar: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    month: v.optional(v.string()),
    published: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    q: v.optional(v.string()),
    released_after: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    released_before: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    rss: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    season_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    series_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    sort: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'created_at',
            'earliest_released_at',
            'released_at',
            'released_or_created_at',
            'sort_title',
            'title',
            'updated_at',
          ]),
        ),
      ),
    ),
    year: v.optional(v.string()),
  }),
  response: v.partial(v.object({ data: v.array(EpisodeSchema), links: LinksSchema })),
})

export const getEpisodesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(v.object({ data: EpisodeSchema, links: ResourceLinkSchema })),
})

export const getEpisodesIdNextSiblingHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      rss: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.partial(v.object({ data: EpisodeSchema, links: ResourceLinkSchema })),
})

export const getEpisodesIdPreviousSiblingHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      rss: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.partial(v.object({ data: EpisodeSchema, links: ResourceLinkSchema })),
})

export const getImagesHandler = defineHandler({
  query: v.object({
    'ids[]': v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.check((input) => new Set(input).size === input.length),
    ),
  }),
  response: v.partial(v.object({ data: v.array(ImageSchema), links: LinksSchema })),
})

export const getImagesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(v.object({ data: ImageSchema, links: ResourceLinkSchema })),
})

export const getMediaAssetsHandler = defineHandler({
  query: v.object({
    'ids[]': v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.check((input) => new Set(input).size === input.length),
    ),
  }),
  response: v.partial(v.object({ data: v.array(MediaAssetSchema), links: LinksSchema })),
})

export const getMediaAssetsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(v.object({ data: MediaAssetSchema, links: ResourceLinkSchema })),
})

export const getNetworksHandler = defineHandler({
  query: v.partial(
    v.object({
      'ids[]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
      'page[number]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      'page[size]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      q: v.string(),
      ad_rep_account_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      ad_deal_status: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['active', 'inactive', 'pending_active', 'pending_inactive'])),
      ),
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['created_at', 'name', 'updated_at'])),
      ),
    }),
  ),
  response: v.partial(v.object({ data: v.array(NetworkSchema), links: LinksSchema })),
})

export const getNetworksIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(v.object({ data: NetworkSchema, links: ResourceLinkSchema })),
})

export const getPeopleHandler = defineHandler({
  query: v.partial(
    v.object({
      'ids[]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
      'page[number]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      'page[size]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      q: v.string(),
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['created_at', 'first_name', 'last_name', 'updated_at'])),
      ),
    }),
  ),
  response: v.partial(v.object({ data: v.array(PersonSchema), links: LinksSchema })),
})

export const getPeopleIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(v.object({ data: PersonSchema, links: ResourceLinkSchema })),
})

export const getSeasonsHandler = defineHandler({
  query: v.partial(
    v.object({
      'ids[]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
      'page[number]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      'page[size]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      series_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      q: v.string(),
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['created_at', 'sort_title', 'title', 'updated_at'])),
      ),
    }),
  ),
  response: v.partial(v.object({ data: v.array(SeasonSchema), links: LinksSchema })),
})

export const getSeasonsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(v.object({ data: SeasonSchema, links: ResourceLinkSchema })),
})

export const getSeriesHandler = defineHandler({
  query: v.partial(
    v.object({
      'ids[]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
      'page[number]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      'page[size]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      ad_rep_account_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      network_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      q: v.string(),
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist(['created_at', 'episode_released_at', 'sort_title', 'title', 'updated_at']),
        ),
      ),
    }),
  ),
  response: v.partial(v.object({ data: v.array(SeriesSchema), links: LinksSchema })),
})

export const getSeriesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(v.object({ data: SeriesSchema, links: ResourceLinkSchema })),
})
