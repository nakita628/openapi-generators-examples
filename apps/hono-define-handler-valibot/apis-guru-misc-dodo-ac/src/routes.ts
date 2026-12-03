import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const Error400Schema = v.pipe(
  v.partial(
    v.object({
      details: v.pipe(
        v.string(),
        v.description(
          'A more in-depth description of the issue, including parameters and/or error text when available.',
        ),
        v.metadata({
          examples: ['Provided month filter jonuary was not recognized as a valid month.'],
        }),
      ),
      title: v.pipe(
        v.string(),
        v.description('A brief title describing the error.'),
        v.metadata({ examples: ['Failed to identify the provided month filter.'] }),
      ),
    }),
  ),
  v.description('Bad request (often an invalid input).'),
)

export type Error400 = v.InferOutput<typeof Error400Schema>

export const Error401Schema = v.pipe(
  v.partial(
    v.object({
      details: v.pipe(
        v.string(),
        v.description(
          'A more in-depth description of the issue, including parameters and/or error text when available.',
        ),
        v.metadata({
          examples: ['UUID is either missing or invalid; or, unspecified server occured.'],
        }),
      ),
      title: v.pipe(
        v.string(),
        v.description('A brief title describing the error.'),
        v.metadata({ examples: ['Failed to validate UUID.'] }),
      ),
    }),
  ),
  v.description('Unauthorized.'),
)

export type Error401 = v.InferOutput<typeof Error401Schema>

export const Error404Schema = v.pipe(
  v.partial(
    v.object({
      details: v.pipe(
        v.string(),
        v.description(
          'A more in-depth description of the issue, including parameters and/or error text when available.',
        ),
        v.metadata({
          examples: [
            'MediaWiki Cargo request succeeded by nothing was returned for the parameters: {}',
          ],
        }),
      ),
      title: v.pipe(
        v.string(),
        v.description('A brief title describing the error.'),
        v.metadata({ examples: ['No data was found for the given query.'] }),
      ),
    }),
  ),
  v.description('Not found.'),
)

export type Error404 = v.InferOutput<typeof Error404Schema>

export const Error500Schema = v.pipe(
  v.partial(
    v.object({
      details: v.pipe(
        v.string(),
        v.description(
          'A more in-depth description of the issue, including parameters and/or error text when available.',
        ),
        v.metadata({ examples: ['Details unknown.'] }),
      ),
      title: v.pipe(
        v.string(),
        v.description('A brief title describing the error.'),
        v.metadata({ examples: ['API experienced a fatal error.'] }),
      ),
    }),
  ),
  v.description('Internal server error.'),
)

export type Error500 = v.InferOutput<typeof Error500Schema>

export const NHArtworkSchema = v.partial(
  v.object({
    art_name: v.pipe(
      v.string(),
      v.description('The name of the real-life analog to the artwork.'),
      v.metadata({ examples: ['Vitruvian Man'] }),
    ),
    art_style: v.pipe(
      v.string(),
      v.description('The art style of the artwork.'),
      v.metadata({ examples: ['Pen and ink on paper'] }),
    ),
    authenticity: v.pipe(
      v.string(),
      v.description('The description of the difference between real and fake, if there is one'),
      v.metadata({
        examples: [
          'If there is a coffee stain in the top right corner, it is fake. If there is no stain, it is genuine. The forgery has a key taped to the back of the canvas.',
        ],
      }),
    ),
    author: v.pipe(
      v.string(),
      v.description('The author of the real-life analog to the artwork.'),
      v.metadata({ examples: ['Leonardo da Vinci'] }),
    ),
    availability: v.pipe(
      v.string(),
      v.description('The availability of the artwork.'),
      v.metadata({ examples: ["Jolly Redd's Treasure Trawler"] }),
    ),
    buy: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of Bells the artwork may be purchased for.'),
      v.metadata({ examples: [4980] }),
    ),
    description: v.pipe(
      v.string(),
      v.description('The description of the artwork.'),
      v.metadata({
        examples: [
          'This drawing is based on the &quot;ideal&quot; human-body ratio, as stated in &quot;De architectura.&quot; &quot;De architectura&quot; was a treatise by Vitruvius, an architect from the early 1st century BCE.',
        ],
      }),
    ),
    fake_image_url: v.pipe(
      v.string(),
      v.description('Image of the fake artwork, if it exists.'),
      v.metadata({
        examples: ['https://dodo.ac/np/images/1/13/Academic_Painting_%28Forgery%29_NH_Icon.png'],
      }),
    ),
    has_fake: v.pipe(
      v.boolean(),
      v.description('Whether the artwork has a fake or not.'),
      v.metadata({ examples: [true] }),
    ),
    image_url: v.pipe(
      v.string(),
      v.description("Image of the real artwork. dodo.ac is Nookipedia's CDN server."),
      v.metadata({ examples: ['https://dodo.ac/np/images/e/e8/Academic_Painting_NH_Icon.png'] }),
    ),
    length: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The length of the artwork.'),
      v.metadata({ examples: [1] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('Name of the artwork.'),
      v.metadata({ examples: ['Academic Painting'] }),
    ),
    sell: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "The number of Bells the artwork can be sold to Nook's store for, when it is genuine.",
      ),
      v.metadata({ examples: [1245] }),
    ),
    url: v.pipe(
      v.string(),
      v.description('Link to the respective Nookipedia article.'),
      v.metadata({ examples: ['https://nookipedia.com/wiki/Academic_Painting'] }),
    ),
    width: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The width of the artwork.'),
      v.metadata({ examples: [1] }),
    ),
    year: v.pipe(
      v.string(),
      v.description('The year that the real-life analog was made.'),
      v.metadata({ examples: ['circa 1487'] }),
    ),
  }),
)

export type NHArtwork = v.InferOutput<typeof NHArtworkSchema>

export const NHBugSchema = v.partial(
  v.object({
    catchphrases: v.pipe(
      v.array(v.string()),
      v.description(
        'An array of possible catchphrases the player says after catching the bug. Most critters have just one, but some can have multiple.',
      ),
      v.metadata({ examples: [["I caught a grasshopper! They're a grass act!"]] }),
    ),
    image_url: v.pipe(
      v.string(),
      v.description("Image of the bug. dodo.ac is Nookipedia's CDN server."),
      v.metadata({ examples: ['https://dodo.ac/np/images/3/37/Grasshopper_NH_Icon.png'] }),
    ),
    location: v.pipe(
      v.string(),
      v.description('Short descriptor of where the bug can be found.'),
      v.metadata({ examples: ['On the ground'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('Name of the bug.'),
      v.metadata({ examples: ['Grasshopper'] }),
    ),
    north: v.pipe(
      v.partial(
        v.object({
          availability_array: v.pipe(
            v.array(v.partial(v.object({ months: v.string(), time: v.string() }))),
            v.description(
              'An array of objects, each object holding a months string and the time the critter is availabile during the specified month(s) in the northern hemisphere. Most critters will have just one object. A small number of critters have variable time availability in which case this array will have multiple objects.',
            ),
            v.metadata({ examples: [[{ months: 'Jul – Sep', time: '8 AM – 5 PM' }]] }),
          ),
          months: v.pipe(
            v.string(),
            v.description(
              'The months the bug is available for in the Northern hemisphere. If all year, value will be `"All year"`.',
            ),
            v.metadata({ examples: ['Jul – Sep'] }),
          ),
          months_array: v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.description(
              'An array of integers representing the months the bug is available in the Northern hemisphere.',
            ),
            v.metadata({ examples: [[7, 8, 9]] }),
          ),
          times_by_month: v.pipe(
            v.partial(
              v.object({
                '1': v.string(),
                '2': v.string(),
                '3': v.string(),
                '4': v.string(),
                '5': v.string(),
                '6': v.string(),
                '7': v.string(),
                '8': v.string(),
                '9': v.string(),
                '10': v.string(),
                '11': v.string(),
                '12': v.string(),
              }),
            ),
            v.description(
              'An object with twelve numerical keys, each representing a month (`"1"` for January, `"2"` for February, etc.). The value is the times the critter is available during that month. If the critter is unavailable in a month, the value will be `"NA"`.',
            ),
            v.metadata({
              examples: [
                {
                  '1': 'NA',
                  '2': 'NA',
                  '3': 'NA',
                  '4': 'NA',
                  '5': 'NA',
                  '6': 'NA',
                  '7': '8 AM – 5 PM',
                  '8': '8 AM – 5 PM',
                  '9': '8 AM – 5 PM',
                  '10': 'NA',
                  '11': 'NA',
                  '12': 'NA',
                },
              ],
            }),
          ),
        }),
      ),
      v.description('When you can catch the bug in the Northern hemisphere.'),
    ),
    number: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('In-game bug number, marking position in the Critterpedia.'),
      v.metadata({ examples: [19] }),
    ),
    rarity: v.pipe(
      v.string(),
      v.description(
        'How rare the bug is. Note that this field is currently empty for most bugs as we do not yet know how exactly bug rarities are calculated in the game code.',
      ),
      v.metadata({ examples: ['Uncommon'] }),
    ),
    render_url: v.pipe(
      v.string(),
      v.description("Render of the bug. dodo.ac is Nookipedia's CDN server."),
      v.metadata({ examples: ['https://dodo.ac/np/images/1/1d/Grasshopper_NH.png'] }),
    ),
    sell_flick: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The number of Bells the bug can be sold to Flick for. This value is always 1.5x that of `sell_nook`.',
      ),
      v.metadata({ examples: [240] }),
    ),
    sell_nook: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description("The number of Bells the bug can be sold to Nook's store for."),
      v.metadata({ examples: [160] }),
    ),
    south: v.pipe(
      v.partial(
        v.object({
          availability_array: v.pipe(
            v.array(v.partial(v.object({ months: v.string(), time: v.string() }))),
            v.description(
              'An array of objects, each object holding a months string and the time the critter is availabile during the specified month(s) in the southern hemisphere. Most critters will have just one object. A small number of critters have variable time availability in which case this array will have multiple objects.',
            ),
            v.metadata({ examples: [[{ months: 'Jan – Mar', time: '8 AM – 5 PM' }]] }),
          ),
          months: v.pipe(
            v.string(),
            v.description(
              'The months the bug is available for in the Southern hemisphere. If all year, value will be `"All year"`.',
            ),
            v.metadata({ examples: ['Jan – Mar'] }),
          ),
          months_array: v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.description(
              'An array of integers representing the months the bug is available in the Southern hemisphere.',
            ),
            v.metadata({ examples: [[1, 2, 3]] }),
          ),
          times_by_month: v.pipe(
            v.partial(
              v.object({
                '1': v.string(),
                '2': v.string(),
                '3': v.string(),
                '4': v.string(),
                '5': v.string(),
                '6': v.string(),
                '7': v.string(),
                '8': v.string(),
                '9': v.string(),
                '10': v.string(),
                '11': v.string(),
                '12': v.string(),
              }),
            ),
            v.description(
              'An object with twelve numerical keys, each representing a month (`"1"` for January, `"2"` for February, etc.). The value is the times the critter is available during that month. If the critter is unavailable in a month, the value will be `"NA"`.',
            ),
            v.metadata({
              examples: [
                {
                  '1': '8 AM – 5 PM',
                  '2': '8 AM – 5 PM',
                  '3': '8 AM – 5 PM',
                  '4': 'NA',
                  '5': 'NA',
                  '6': 'NA',
                  '7': 'NA',
                  '8': 'NA',
                  '9': 'NA',
                  '10': 'NA',
                  '11': 'NA',
                  '12': 'NA',
                },
              ],
            }),
          ),
        }),
      ),
      v.description('When you can catch the bug in the Southern hemisphere.'),
    ),
    tank_length: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The length of the tank when the bug is placed as a furniture item.'),
      v.metadata({ examples: [1] }),
    ),
    tank_width: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The width of the tank when the bug is placed as a furniture item.'),
      v.metadata({ examples: [1] }),
    ),
    total_catch: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The total number of bug the player has to have caught before this bug will start spawning.',
      ),
      v.metadata({ examples: [0] }),
    ),
    url: v.pipe(
      v.string(),
      v.description('Link to the respective Nookipedia article.'),
      v.metadata({ examples: ['https://nookipedia.com/wiki/Grasshopper'] }),
    ),
  }),
)

export type NHBug = v.InferOutput<typeof NHBugSchema>

export const NHClothingSchema = v.partial(
  v.object({
    availability: v.pipe(
      v.array(v.partial(v.object({ from: v.string(), note: v.string() }))),
      v.description(
        'Where the clothing may be obtained from (could be multiple sources). `from` is a brief description of the source; `note`, when provided, provides additional details.',
      ),
      v.metadata({ examples: [[{ from: 'Able Sisters', note: '' }]] }),
    ),
    buy: v.pipe(
      v.array(
        v.partial(v.object({ currency: v.string(), price: v.pipe(v.number(), v.integer()) })),
      ),
      v.description(
        'An array of prices, for when the item may be purchased with Bells, Nook Miles, etc..',
      ),
      v.metadata({ examples: [[{ currency: 'Bells', price: 490 }]] }),
    ),
    category: v.pipe(
      v.picklist([
        'Tops',
        'Bottoms',
        'Dress-up',
        'Headwear',
        'Accessories',
        'Socks',
        'Shoes',
        'Bags',
        'Umbrellas',
      ]),
      v.description("The category of item as shown in the player's inventory."),
      v.metadata({ examples: ['Accessories'] }),
    ),
    label_themes: v.pipe(
      v.array(
        v.picklist([
          'Comfy',
          'Everyday',
          'Fairy tale',
          'Formal',
          'Goth',
          'Outdoorsy',
          'Party',
          'Sporty',
          'Theatrical',
          'Vacation',
          'Work',
        ]),
      ),
      v.description(
        "The clothing's Label theme(s). This is used for completing the requested outfit theme for [Label](https://nookipedia.com/wiki/Label) when she visits the player's island.",
      ),
      v.metadata({ examples: [['Party']] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the clothing.'),
      v.metadata({ examples: ['3D Glasses'] }),
    ),
    notes: v.pipe(
      v.string(),
      v.description(
        'Any additional miscellaneous information about the clothing, such as a name change from a past update.',
      ),
      v.metadata({ examples: [''] }),
    ),
    seasonality: v.pipe(
      v.string(),
      v.description('The time of the year that the clothing is available.'),
      v.metadata({ examples: ['All year'] }),
    ),
    sell: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of Bells the clothing can be sold to the store for.'),
      v.metadata({ examples: [122] }),
    ),
    styles: v.pipe(
      v.array(v.picklist(['Active', 'Cool', 'Cute', 'Elegant', 'Gorgeous', 'Simple'])),
      v.description("The clothing's style(s). Styles are used for gifting villagers."),
      v.metadata({ examples: [['Active']] }),
    ),
    unlocked: v.pipe(
      v.boolean(),
      v.description(
        "Whether the item is available through legitimate gameplay. Some items are added to the game files in an update, but aren't actually made available until a subsequent update unlocks them.",
      ),
      v.metadata({ examples: [true] }),
    ),
    url: v.pipe(
      v.string(),
      v.description('Link to the respective Nookipedia article.'),
      v.metadata({ examples: ['https://nookipedia.com/wiki/Item:3D_Glasses_(New_Horizons)'] }),
    ),
    variation_total: v.pipe(
      v.union([
        v.literal(0),
        v.literal(1),
        v.literal(2),
        v.literal(3),
        v.literal(4),
        v.literal(5),
        v.literal(6),
        v.literal(7),
        v.literal(8),
      ]),
      v.description('The total number of variations the clothing has, between 0 and 8.'),
      v.metadata({ examples: [2] }),
    ),
    variations: v.pipe(
      v.array(
        v.partial(
          v.object({
            colors: v.array(
              v.picklist([
                'Aqua',
                'Beige',
                'Black',
                'Blue',
                'Brown',
                'Colorful',
                'Gray',
                'Green',
                'Orange',
                'Pink',
                'Purple',
                'Red',
                'White',
                'Yellow',
              ]),
            ),
            image_url: v.string(),
            variation: v.string(),
          }),
        ),
      ),
      v.description(
        'An array of objects, each object representing a variation of the clothing. Clothing that has no variations (only one version) will have a single variation object with the image URL and colors, but the `variation` field will be empty. Clothing with multiple variations will have the `variation` fields defined with the name of each variation.',
      ),
      v.metadata({
        examples: [
          [
            {
              colors: ['White', 'Colorful'],
              image_url: 'https://dodo.ac/np/images/1/15/3D_Glasses_%28White%29_NH_Icon.png',
              variation: 'White',
            },
            {
              colors: ['Colorful', 'Black'],
              image_url: 'https://dodo.ac/np/images/2/28/3D_Glasses_%28Black%29_NH_Icon.png',
              variation: 'Black',
            },
          ],
        ],
      }),
    ),
    version_added: v.pipe(
      v.string(),
      v.description(
        'The version of *New Horizons* that the item was added. Items that were included at the game\'s launch have version "1.0.0".',
      ),
      v.metadata({ examples: ['1.0.0'] }),
    ),
    vill_equip: v.pipe(
      v.boolean(),
      v.description('Whether villagers may equip this item.'),
      v.metadata({ examples: [true] }),
    ),
  }),
)

export type NHClothing = v.InferOutput<typeof NHClothingSchema>

export const NHEventSchema = v.partial(
  v.object({
    date: v.pipe(
      v.string(),
      v.description('The date of the event in YYYY-MM-DD format.'),
      v.metadata({ examples: ['2021-05-01'] }),
    ),
    event: v.pipe(
      v.string(),
      v.description('The description of the event.'),
      v.metadata({ examples: ['May Day event begins'] }),
    ),
    type: v.pipe(
      v.picklist(['Event', 'Nook Shopping', 'Recipes', 'Birthday']),
      v.description(
        'The type of event. "Event" is a festivity the player can take part in. "Nook Shopping" refers to the [seasonal events](https://nookipedia.com/wiki/Nook_Shopping_seasonal_event) in which exclusive item(s) are available via []Nook Shopping](https://nookipedia.com/wiki/Nook_Shopping). "Recipes" refers to the start or end of certain recipes being available. "Birthday" refers to the birthday of a villager or special character.',
      ),
      v.metadata({ examples: ['Event'] }),
    ),
    url: v.pipe(
      v.string(),
      v.description('Link to the respective Nookipedia article for the event.'),
      v.metadata({ examples: ['https://nookipedia.com/wiki/May_Day'] }),
    ),
  }),
)

export type NHEvent = v.InferOutput<typeof NHEventSchema>

export const NHFishSchema = v.partial(
  v.object({
    catchphrases: v.pipe(
      v.array(v.string()),
      v.description(
        'An array of possible catchphrases the player says after catching the fish. Most critters have just one, but some can have multiple.',
      ),
      v.metadata({
        examples: [["I caught a cherry salmon! It's the perfect topper for a marlin sundae!"]],
      }),
    ),
    image_url: v.pipe(
      v.string(),
      v.description("Image of the fish. dodo.ac is Nookipedia's CDN server."),
      v.metadata({ examples: ['https://dodo.ac/np/images/d/db/Cherry_Salmon_NH_Icon.png'] }),
    ),
    location: v.pipe(
      v.string(),
      v.description('Short descriptor of where the fish can be found.'),
      v.metadata({ examples: ['River (clifftop)'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('Name of the fish.'),
      v.metadata({ examples: ['Cherry Salmon'] }),
    ),
    north: v.pipe(
      v.partial(
        v.object({
          availability_array: v.pipe(
            v.array(v.partial(v.object({ months: v.string(), time: v.string() }))),
            v.description(
              'An array of objects, each object holding a months string and the time the critter is availabile during the specified month(s) in the northern hemisphere. Most critters will have just one object. A small number of critters have variable time availability in which case this array will have multiple objects.',
            ),
            v.metadata({
              examples: [
                [
                  { months: 'Mar – Jun', time: '4 PM – 9 AM' },
                  { months: 'Sep – Nov', time: 'All day' },
                ],
              ],
            }),
          ),
          months: v.pipe(
            v.string(),
            v.description(
              'The months the fish is available for in the Northern hemisphere. If all year, value will be `"All year"`.',
            ),
            v.metadata({ examples: ['Mar – Jun; Sep – Nov'] }),
          ),
          months_array: v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.description(
              'An array of integers representing the months the fish is available in the Northern hemisphere.',
            ),
            v.metadata({ examples: [[3, 4, 5, 6, 9, 10, 11]] }),
          ),
          times_by_month: v.pipe(
            v.partial(
              v.object({
                '1': v.string(),
                '2': v.string(),
                '3': v.string(),
                '4': v.string(),
                '5': v.string(),
                '6': v.string(),
                '7': v.string(),
                '8': v.string(),
                '9': v.string(),
                '10': v.string(),
                '11': v.string(),
                '12': v.string(),
              }),
            ),
            v.description(
              'An object with twelve numerical keys, each representing a month (`"1"` for January, `"2"` for February, etc.). The value is the times the critter is available during that month. If the critter is unavailable in a month, the value will be `"NA"`.',
            ),
            v.metadata({
              examples: [
                {
                  '1': 'NA',
                  '2': 'NA',
                  '3': '4 PM – 9 AM',
                  '4': '4 PM – 9 AM',
                  '5': '4 PM – 9 AM',
                  '6': '4 PM – 9 AM',
                  '7': 'NA',
                  '8': 'NA',
                  '9': 'All day',
                  '10': 'All day',
                  '11': 'All day',
                  '12': 'NA',
                },
              ],
            }),
          ),
        }),
      ),
      v.description('When you can catch the fish in the Northern hemisphere.'),
    ),
    number: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('In-game fish number, marking position in the Critterpedia.'),
      v.metadata({ examples: [27] }),
    ),
    rarity: v.pipe(
      v.string(),
      v.description(
        'How rare the fish is. Note that this field is currently empty for most fish as we do not yet know how exactly fish rarities are calculated in the game code.',
      ),
      v.metadata({ examples: ['Uncommon'] }),
    ),
    render_url: v.pipe(
      v.string(),
      v.description("Render of the fish. dodo.ac is Nookipedia's CDN server."),
      v.metadata({ examples: ['https://dodo.ac/np/images/c/c0/Cherry_Salmon_NH.png'] }),
    ),
    sell_cj: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The number of Bells the fish can be sold to C.J. for. This value is always 1.5x that of `sell_nook`.',
      ),
      v.metadata({ examples: [1500] }),
    ),
    sell_nook: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description("The number of Bells the fish can be sold to Nook's store for."),
      v.metadata({ examples: [1000] }),
    ),
    shadow_size: v.pipe(
      v.picklist([
        'X-Small',
        'Small',
        'Medium',
        'Medium w/Fin',
        'Large',
        'Large w/Fin',
        'X-Large',
        'XX-Large',
        'Long',
      ]),
      v.description("The size of the fish's shadow."),
      v.metadata({ examples: ['Small'] }),
    ),
    south: v.pipe(
      v.partial(
        v.object({
          availability_array: v.pipe(
            v.array(v.partial(v.object({ months: v.string(), time: v.string() }))),
            v.description(
              'An array of objects, each object holding a months string and the time the critter is availabile during the specified month(s) in the southern hemisphere. Most critters will have just one object. A small number of critters have variable time availability in which case this array will have multiple objects.',
            ),
            v.metadata({
              examples: [
                [
                  { months: 'Sep – Dec', time: '4 PM – 9 AM' },
                  { months: 'Mar – May', time: 'All day' },
                ],
              ],
            }),
          ),
          months: v.pipe(
            v.string(),
            v.description(
              'The months the fish is available for in the Southern hemisphere. If all year, value will be `"All year"`.',
            ),
            v.metadata({ examples: ['Mar – May; Sep – Dec'] }),
          ),
          months_array: v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.description(
              'An array of integers representing the months the fish is available in the Southern hemisphere.',
            ),
            v.metadata({ examples: [[3, 4, 5, 9, 10, 11, 12]] }),
          ),
          times_by_month: v.pipe(
            v.partial(
              v.object({
                '1': v.string(),
                '4': v.string(),
                '5': v.string(),
                '6': v.string(),
                '7': v.string(),
                '8': v.string(),
                '9': v.string(),
                '10': v.string(),
                '11': v.string(),
                '12': v.string(),
                "2'": v.string(),
                "3'": v.string(),
              }),
            ),
            v.description(
              'An object with twelve numerical keys, each representing a month (`"1"` for January, `"2"` for February, etc.). The value is the times the critter is available during that month. If the critter is unavailable in a month, the value will be `"NA"`.',
            ),
            v.metadata({
              examples: [
                {
                  '1': 'NA',
                  '2': 'NA',
                  '3': '4 PM – 9 AM',
                  '4': '4 PM – 9 AM',
                  '5': '4 PM – 9 AM',
                  '6': '4 PM – 9 AM',
                  '7': 'NA',
                  '8': 'NA',
                  '9': 'All day',
                  '10': 'All day',
                  '11': 'All day',
                  '12': 'NA',
                },
              ],
            }),
          ),
        }),
      ),
      v.description('When you can catch the fish in the Southern hemisphere.'),
    ),
    tank_length: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The length of the tank when the fish is placed as a furniture item.'),
      v.metadata({ examples: [1] }),
    ),
    tank_width: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The width of the tank when the fish is placed as a furniture item.'),
      v.metadata({ examples: [1] }),
    ),
    total_catch: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The total number of fish the player has to have caught before this fish will start spawning.',
      ),
      v.metadata({ examples: [100] }),
    ),
    url: v.pipe(
      v.string(),
      v.description('Link to the respective Nookipedia article.'),
      v.metadata({ examples: ['https://nookipedia.com/wiki/Cherry Salmon'] }),
    ),
  }),
)

export type NHFish = v.InferOutput<typeof NHFishSchema>

export const NHFossilGroupSchema = v.partial(
  v.object({
    description: v.pipe(
      v.string(),
      v.description('A description of the fossil group.'),
      v.metadata({
        examples: [
          'Ahem. Yes. The Spinosaurus was a very large, carnivorous dinosaur, roughly the size of a T. Rex. Unlike its more famous cousin, however, Spinosaurus seems to have spent a great deal of time in water. Similar to modern crocodiles, this creature lived on a diet of fish AND land-dwelling animals. Personally, I am simply relieved that it did not seek FLYING prey.',
        ],
      }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the fossil group.'),
      v.metadata({ examples: ['Spinosaurus'] }),
    ),
    room: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description("The room where the fossil group can be found in the museum's fossil section."),
      v.metadata({ examples: [2] }),
    ),
    url: v.pipe(
      v.string(),
      v.description('Link to the respective Nookipedia article.'),
      v.metadata({ examples: ['https://nookipedia.com/wiki/Spinosaurus'] }),
    ),
  }),
)

export type NHFossilGroup = v.InferOutput<typeof NHFossilGroupSchema>

export const NHFossilGroupWithIndividualFossilsSchema = v.partial(
  v.object({
    description: v.pipe(
      v.string(),
      v.description('A description of the fossil group.'),
      v.metadata({
        examples: [
          'Ahem. Yes. The Spinosaurus was a very large, carnivorous dinosaur, roughly the size of a T. Rex. Unlike its more famous cousin, however, Spinosaurus seems to have spent a great deal of time in water. Similar to modern crocodiles, this creature lived on a diet of fish AND land-dwelling animals. Personally, I am simply relieved that it did not seek FLYING prey.',
        ],
      }),
    ),
    fossils: v.pipe(
      v.array(
        v.partial(
          v.object({
            colors: v.array(
              v.picklist([
                'Aqua',
                'Beige',
                'Black',
                'Blue',
                'Brown',
                'Colorful',
                'Gray',
                'Green',
                'Orange',
                'Pink',
                'Purple',
                'Red',
                'White',
                'Yellow',
              ]),
            ),
            fossil_group: v.string(),
            hha_base: v.pipe(v.number(), v.integer()),
            image_url: v.string(),
            interactable: v.boolean(),
            length: v.pipe(v.number(), v.integer()),
            name: v.pipe(v.string(), v.metadata({ examples: ['Spino Skull'] })),
            sell: v.pipe(v.number(), v.integer()),
            url: v.string(),
            width: v.pipe(v.number(), v.integer()),
          }),
        ),
      ),
      v.description(
        'An array of objects, each object representing a fossil that belongs to the given group.',
      ),
      v.metadata({
        examples: [
          [
            {
              colors: ['Brown'],
              hha_base: 87,
              image_url: 'https://dodo.ac/np/images/7/7b/Spino_Skull_NH_Icon.png',
              interactable: true,
              length: 2,
              name: 'Spino Skull',
              sell: 4000,
              url: 'https://nookipedia.com/wiki/Spinosaurus',
              width: 2,
            },
            {
              colors: ['Brown'],
              hha_base: 87,
              image_url: 'https://dodo.ac/np/images/4/40/Spino_Tail_NH_Icon.png',
              interactable: true,
              length: 2,
              name: 'Spino Tail',
              sell: 2500,
              url: 'https://nookipedia.com/wiki/Spinosaurus',
              width: 2,
            },
            {
              colors: ['Brown'],
              hha_base: 87,
              image_url: 'https://dodo.ac/np/images/9/92/Spino_Torso_NH_Icon.png',
              interactable: true,
              length: 2,
              name: 'Spino Torso',
              sell: 3000,
              url: 'https://nookipedia.com/wiki/Spinosaurus',
              width: 2,
            },
          ],
        ],
      }),
    ),
    matched: v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('The name of the fossil or fossil group that matched the given query.'),
          v.metadata({ examples: ['Spino Skull'] }),
        ),
        type: v.pipe(
          v.string(),
          v.description(
            'If the query given was a fossil group, `group` would be returned. Otherwise, `individual` is returned.',
          ),
          v.metadata({ examples: ['individual'] }),
        ),
      }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the fossil group.'),
      v.metadata({ examples: ['Spinosaurus'] }),
    ),
    room: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description("The room where the fossil group can be found in the museum's fossil section."),
      v.metadata({ examples: [2] }),
    ),
    url: v.pipe(
      v.string(),
      v.description('Link to the respective Nookipedia article.'),
      v.metadata({ examples: ['https://nookipedia.com/wiki/Spinosaurus'] }),
    ),
  }),
)

export type NHFossilGroupWithIndividualFossils = v.InferOutput<
  typeof NHFossilGroupWithIndividualFossilsSchema
>

export const NHFossilGroupWithIndividualFossilsNoMatchedSchema = v.partial(
  v.object({
    description: v.pipe(
      v.string(),
      v.description('A description of the fossil group.'),
      v.metadata({
        examples: [
          'Ahem. Yes. The Spinosaurus was a very large, carnivorous dinosaur, roughly the size of a T. Rex. Unlike its more famous cousin, however, Spinosaurus seems to have spent a great deal of time in water. Similar to modern crocodiles, this creature lived on a diet of fish AND land-dwelling animals. Personally, I am simply relieved that it did not seek FLYING prey.',
        ],
      }),
    ),
    fossils: v.pipe(
      v.array(
        v.partial(
          v.object({
            colors: v.array(
              v.picklist([
                'Aqua',
                'Beige',
                'Black',
                'Blue',
                'Brown',
                'Colorful',
                'Gray',
                'Green',
                'Orange',
                'Pink',
                'Purple',
                'Red',
                'White',
                'Yellow',
              ]),
            ),
            fossil_group: v.string(),
            hha_base: v.pipe(v.number(), v.integer()),
            image_url: v.string(),
            interactable: v.boolean(),
            length: v.pipe(v.number(), v.integer()),
            name: v.pipe(v.string(), v.metadata({ examples: ['Spino Skull'] })),
            sell: v.pipe(v.number(), v.integer()),
            url: v.string(),
            width: v.pipe(v.number(), v.integer()),
          }),
        ),
      ),
      v.description(
        'An array of objects, each object representing a fossil that belongs to the given group.',
      ),
      v.metadata({
        examples: [
          [
            {
              colors: ['Brown'],
              hha_base: 87,
              image_url: 'https://dodo.ac/np/images/7/7b/Spino_Skull_NH_Icon.png',
              interactable: true,
              length: 2,
              name: 'Spino Skull',
              sell: 4000,
              url: 'https://nookipedia.com/wiki/Spinosaurus',
              width: 2,
            },
            {
              colors: ['Brown'],
              hha_base: 87,
              image_url: 'https://dodo.ac/np/images/4/40/Spino_Tail_NH_Icon.png',
              interactable: true,
              length: 2,
              name: 'Spino Tail',
              sell: 2500,
              url: 'https://nookipedia.com/wiki/Spinosaurus',
              width: 2,
            },
            {
              colors: ['Brown'],
              hha_base: 87,
              image_url: 'https://dodo.ac/np/images/9/92/Spino_Torso_NH_Icon.png',
              interactable: true,
              length: 2,
              name: 'Spino Torso',
              sell: 3000,
              url: 'https://nookipedia.com/wiki/Spinosaurus',
              width: 2,
            },
          ],
        ],
      }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the fossil group.'),
      v.metadata({ examples: ['Spinosaurus'] }),
    ),
    room: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description("The room where the fossil group can be found in the museum's fossil section."),
      v.metadata({ examples: [2] }),
    ),
    url: v.pipe(
      v.string(),
      v.description('Link to the respective Nookipedia article.'),
      v.metadata({ examples: ['https://nookipedia.com/wiki/Spinosaurus'] }),
    ),
  }),
)

export type NHFossilGroupWithIndividualFossilsNoMatched = v.InferOutput<
  typeof NHFossilGroupWithIndividualFossilsNoMatchedSchema
>

export const NHFurnitureSchema = v.partial(
  v.object({
    availability: v.pipe(
      v.array(v.partial(v.object({ from: v.string(), note: v.string() }))),
      v.description(
        'Where the furniture may be obtained from (could be multiple sources). `from` is a brief description of the source; `note`, when provided, provides additional details.',
      ),
      v.metadata({ examples: [[{ from: "Nook's Cranny (Upgraded)", note: '' }]] }),
    ),
    buy: v.pipe(
      v.array(
        v.partial(v.object({ currency: v.string(), price: v.pipe(v.number(), v.integer()) })),
      ),
      v.description(
        'An array of prices, for when the item may be purchased with Bells, Nook Miles, etc..',
      ),
      v.metadata({ examples: [[{ currency: 'Bells', price: 31000 }]] }),
    ),
    category: v.pipe(
      v.picklist(['Housewares', 'Miscellaneous', 'Wall-mounted']),
      v.description("The category of item as shown in the player's inventory."),
      v.metadata({ examples: ['Housewares'] }),
    ),
    custom_body_part: v.pipe(
      v.string(),
      v.description(
        'If the item has variations, this is the name of the furniture part that changes. For example, for many bamboo items, the custom body part is "Bamboo" as the bamboo color is able to be customized.',
      ),
      v.metadata({ examples: [''] }),
    ),
    custom_kit_type: v.pipe(
      v.string(),
      v.description(
        'The item that needs to be consumed to customize this item. The vast majority are "Customization Kit", but a small selection of items will require a different item, such as items in the Spooky Series requireing pumpkins.',
      ),
      v.metadata({ examples: [''] }),
    ),
    custom_kits: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The number of `custom_kit_type`s (e.g. Customization Kits) that are needed to customize this item. Value is 0 if the item is not customizable.',
      ),
      v.metadata({ examples: [0] }),
    ),
    custom_pattern_part: v.pipe(
      v.string(),
      v.description(
        'If the item\'s pattern can be customized, this is the name of the furniture part that can have a pattern applied to it. For example, for the Baby Chair, the custom pattern part is "Cushion" as the cushion on the chair may have a pattern applied.',
      ),
      v.metadata({ examples: [''] }),
    ),
    customizable: v.pipe(
      v.boolean(),
      v.description('Whether or not the item is customizable via a crafting table.'),
      v.metadata({ examples: [false] }),
    ),
    door_decor: v.pipe(
      v.boolean(),
      v.description("Whether this item may be placed on the exterior door of the player's house."),
      v.metadata({ examples: [false] }),
    ),
    functions: v.pipe(
      v.array(
        v.picklist([
          'Trash',
          'Toilet',
          'Table',
          'Storage',
          'Stereo',
          'Seating',
          'Lighting',
          'Instrument',
          'Dresser',
          'Bed',
          'Audio',
        ]),
      ),
      v.description(
        'A list of functionalities (if any) that the item has. For example, furniture that items can be placed on topof will have "Table" as a function..',
      ),
      v.metadata({ examples: [['Dresser']] }),
    ),
    grid_length: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The number of lengthwise grid spaces this item takes up.'),
      v.metadata({ examples: [1] }),
    ),
    grid_width: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The number of widthwise grid spaces this item takes up.'),
      v.metadata({ examples: [2] }),
    ),
    height: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description(
        'The height of the object. One in-game block is 10 units tall, while the player is 15.1324 units tall.',
      ),
      v.metadata({ examples: [15.98677] }),
    ),
    hha_base: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "The base value that the item provides to a player's Happy Home Academy score when placed in their home.",
      ),
      v.metadata({ examples: [251] }),
    ),
    hha_category: v.pipe(
      v.string(),
      v.description(
        'The HHA category the item is a part of, if any. If the item does not have an HHA category, this will be an empty string.',
      ),
      v.metadata({ examples: ['Dresser'] }),
    ),
    item_series: v.pipe(
      v.string(),
      v.description(
        'The [furniture series](https://nookipedia.com/wiki/Series_(furniture)) the item is a part of, if any. A series is a collection of furniture and interior items, all with the same theme. If the item is not part of a series, this will be an empty string.',
      ),
      v.metadata({ examples: ['Antique'] }),
    ),
    item_set: v.pipe(
      v.string(),
      v.description(
        'The [furniture set](https://nookipedia.com/wiki/Set) the item is a part of, if any. A set is a smaller collection of related furniture items. If the item is not part of a set, this will be an empty string.',
      ),
      v.metadata({ examples: [''] }),
    ),
    lucky: v.pipe(
      v.boolean(),
      v.description(
        'Whether or not the item is lucky. Lucky items give a 777-point HHA bonus. Some items are only counted as lucky in certain seasons, as indicated by the `lucky_season` field.',
      ),
      v.metadata({ examples: [false] }),
    ),
    lucky_season: v.pipe(
      v.picklist(['', 'All year', 'Spring', 'Summer', 'Autumn', 'Winter']),
      v.description(
        'The season in which the item is lucky (or "All year" if lucky throughout the entire year). Items that are not lucky will have this field as an empty string.',
      ),
      v.metadata({ examples: [''] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the furniture.'),
      v.metadata({ examples: ['Antique Vanity'] }),
    ),
    notes: v.pipe(
      v.string(),
      v.description(
        'Any additional miscellaneous information about the item, such as a name change from a past update.',
      ),
      v.metadata({ examples: [''] }),
    ),
    pattern_total: v.pipe(
      v.union([
        v.literal(0),
        v.literal(1),
        v.literal(2),
        v.literal(3),
        v.literal(4),
        v.literal(5),
        v.literal(6),
        v.literal(7),
        v.literal(8),
      ]),
      v.description(
        'The number of default patterns available to customize the item with, between 0 and 8. For items with customizable patterns, the player may also customize with patterns of their own.',
      ),
      v.metadata({ examples: [0] }),
    ),
    sell: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description("The number of Bells the item can be sold to Nook's store for."),
      v.metadata({ examples: [7750] }),
    ),
    tag: v.pipe(
      v.string(),
      v.description(
        'The tag of an item, if any, which denotes a specific use or relation to an event. Tags are determined by Nintendo. Examples include "Chair", "Musical Instrument", and "Mario". If the item does not have a tag, this will be an empty string.',
      ),
      v.metadata({ examples: ['Dresser'] }),
    ),
    themes: v.pipe(
      v.array(v.string()),
      v.description(
        'A list of [themes](https://nookipedia.com/wiki/Theme_(furniture)) (if any) that the item belongs to.',
      ),
      v.metadata({ examples: [['Living Room', 'Expensive']] }),
    ),
    unlocked: v.pipe(
      v.boolean(),
      v.description(
        "Whether the item is available through legitimate gameplay. Some items are added to the game files in an update, but aren't actually made available until a subsequent update unlocks them.",
      ),
      v.metadata({ examples: [true] }),
    ),
    url: v.pipe(
      v.string(),
      v.description('Link to the respective Nookipedia article.'),
      v.metadata({ examples: ['https://nookipedia.com/wiki/Item:Antique_Vanity_(New_Horizons)'] }),
    ),
    variation_total: v.pipe(
      v.union([
        v.literal(0),
        v.literal(1),
        v.literal(2),
        v.literal(3),
        v.literal(4),
        v.literal(5),
        v.literal(6),
        v.literal(7),
        v.literal(8),
      ]),
      v.description('The number of variations, between 0 and 8.'),
      v.metadata({ examples: [3] }),
    ),
    variations: v.pipe(
      v.array(
        v.partial(
          v.object({
            colors: v.array(
              v.picklist([
                'Aqua',
                'Beige',
                'Black',
                'Blue',
                'Brown',
                'Colorful',
                'Gray',
                'Green',
                'Orange',
                'Pink',
                'Purple',
                'Red',
                'White',
                'Yellow',
              ]),
            ),
            image_url: v.string(),
            pattern: v.string(),
            variation: v.string(),
          }),
        ),
      ),
      v.description(
        'An array of objects, each object representing a variation of the furniture. Furniture that has no variations (only one version) will have a single variation object with the image URL and colors, but the `variation` or `pattern` fields will be empty strings. Furniture with multiple variations will have the `variation` and/or `pattern` fields defined depending on whether the furniture varies by body variety, pattern, or both.',
      ),
      v.metadata({
        examples: [
          [
            {
              colors: ['Aqua', 'Brown'],
              image_url: 'https://dodo.ac/np/images/9/9e/Antique_Vanity_%28Brown%29_NH_Icon.png',
              pattern: '',
              variation: 'Brown',
            },
            {
              colors: ['Aqua', 'Beige'],
              image_url: 'https://dodo.ac/np/images/a/ab/Antique_Vanity_%28Natural%29_NH_Icon.png',
              pattern: '',
              variation: 'Natural',
            },
            {
              colors: ['Aqua', 'Black'],
              image_url: 'https://dodo.ac/np/images/5/55/Antique_Vanity_%28Black%29_NH_Icon.png',
              pattern: '',
              variation: 'Black',
            },
          ],
        ],
      }),
    ),
    version_added: v.pipe(
      v.string(),
      v.description(
        'The version of *New Horizons* that the item was added. Items that were included at the game\'s launch have version "1.0.0".',
      ),
      v.metadata({ examples: ['1.0.0'] }),
    ),
  }),
)

export type NHFurniture = v.InferOutput<typeof NHFurnitureSchema>

export const NHIndividualFossilSchema = v.partial(
  v.object({
    colors: v.pipe(
      v.array(
        v.picklist([
          'Aqua',
          'Beige',
          'Black',
          'Blue',
          'Brown',
          'Colorful',
          'Gray',
          'Green',
          'Orange',
          'Pink',
          'Purple',
          'Red',
          'White',
          'Yellow',
        ]),
      ),
      v.metadata({ examples: [['Brown']] }),
    ),
    fossil_group: v.pipe(
      v.string(),
      v.description('The name of the group that the fossil belongs to.'),
      v.metadata({ examples: ['Spinosaurus'] }),
    ),
    hha_base: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "The base value that the item provides to a player's Happy Home Academy score when placed in their home.",
      ),
      v.metadata({ examples: [87] }),
    ),
    image_url: v.pipe(
      v.string(),
      v.description("Image of the fossil's icon. dodo.ac is Nookipedia's CDN server."),
      v.metadata({ examples: ['https://dodo.ac/np/images/7/7b/Spino_Skull_NH_Icon.png'] }),
    ),
    interactable: v.pipe(
      v.boolean(),
      v.description('Whether or not the item can be interacted with.'),
      v.metadata({ examples: [false] }),
    ),
    length: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The length of the fossil.'),
      v.metadata({ examples: [2] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the fossil.'),
      v.metadata({ examples: ['Spino Skull'] }),
    ),
    sell: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description("The number of bells the item can be sold to Nook's store for."),
      v.metadata({ examples: [4000] }),
    ),
    url: v.pipe(
      v.string(),
      v.description('Link to the respective Nookipedia article.'),
      v.metadata({ examples: ['https://nookipedia.com/wiki/Spinosaurus'] }),
    ),
    width: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The width of the fossil.'),
      v.metadata({ examples: [2] }),
    ),
  }),
)

export type NHIndividualFossil = v.InferOutput<typeof NHIndividualFossilSchema>

export const NHInteriorSchema = v.partial(
  v.object({
    availability: v.pipe(
      v.array(v.partial(v.object({ from: v.string(), note: v.string() }))),
      v.description(
        'Where the clothing may be obtained from (could be multiple sources). `from` is a brief description of the source; `note`, when provided, provides additional details.',
      ),
      v.metadata({ examples: [[{ from: "Nook's", note: '' }]] }),
    ),
    buy: v.pipe(
      v.array(
        v.partial(v.object({ currency: v.string(), price: v.pipe(v.number(), v.integer()) })),
      ),
      v.description(
        'An array of prices, for when the interior may be purchased with Bells, Nook Miles, etc..',
      ),
      v.metadata({ examples: [[{ currency: 'Bells', price: 1560 }]] }),
    ),
    category: v.pipe(
      v.picklist(['Floors', 'Wallpaper', 'Rugs']),
      v.description("The category of item as shown in the player's inventory."),
      v.metadata({ examples: ['Wallpaper'] }),
    ),
    colors: v.pipe(
      v.picklist([
        'Aqua',
        'Beige',
        'Black',
        'Blue',
        'Brown',
        'Colorful',
        'Gray',
        'Green',
        'Orange',
        'Pink',
        'Purple',
        'Red',
        'White',
        'Yellow',
      ]),
      v.description('(WIP)'),
      v.metadata({ examples: [['White', 'Colorful']] }),
    ),
    grid_length: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The number of lengthwise grid spaces this item takes up.'),
      v.metadata({ examples: [1] }),
    ),
    grid_width: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The number of widthwise grid spaces this item takes up.'),
      v.metadata({ examples: [2] }),
    ),
    hha_base: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "The base value that the item provides to a player's Happy Home Academy score when placed in their home.",
      ),
      v.metadata({ examples: [0] }),
    ),
    hha_category: v.pipe(
      v.string(),
      v.description(
        'The HHA category the item is a part of, if any. If the item does not have an HHA category, this will be an empty string.',
      ),
      v.metadata({ examples: ['Dresser'] }),
    ),
    image_url: v.pipe(
      v.string(),
      v.description("Image of the interior. dodo.ac is Nookipedia's CDN server."),
      v.metadata({ examples: ['https://dodo.ac/np/images/2/2d/Abstract_Wall_NH_Icon.png'] }),
    ),
    item_series: v.pipe(
      v.string(),
      v.description(
        'The [furniture series](https://nookipedia.com/wiki/Series_(furniture)) the item is a part of, if any. A series is a collection of furniture and interior items, all with the same theme. If the item is not part of a series, this will be an empty string.',
      ),
      v.metadata({ examples: [''] }),
    ),
    item_set: v.pipe(
      v.string(),
      v.description(
        'The [furniture set](https://nookipedia.com/wiki/Set) the item is a part of, if any. A set is a smaller collection of related furniture items. If the item is not part of a set, this will be an empty string.',
      ),
      v.metadata({ examples: [''] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the interior.'),
      v.metadata({ examples: ['Abstract Wall'] }),
    ),
    notes: v.pipe(
      v.string(),
      v.description(
        'Any additional miscellaneous information about the item, such as a name change from a past update.',
      ),
      v.metadata({ examples: [''] }),
    ),
    sell: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description("The number of Bells the interior can be sold to Nook's store for."),
      v.metadata({ examples: [200] }),
    ),
    tag: v.pipe(
      v.string(),
      v.description(
        'The tag of an item, if any, which denotes a specific use or relation to an event. Tags are determined by Nintendo. Examples include "Chair", "Musical Instrument", and "Mario". If the item does not have a tag, this will be an empty string.',
      ),
      v.metadata({ examples: ['Dresser'] }),
    ),
    themes: v.pipe(
      v.array(v.string()),
      v.description(
        'A list of [themes](https://nookipedia.com/wiki/Theme_(furniture)) (if any) that the item belongs to.',
      ),
      v.metadata({ examples: [['Shop', 'Facility']] }),
    ),
    unlocked: v.pipe(
      v.boolean(),
      v.description(
        "Whether the item is available through legitimate gameplay. Some items are added to the game files in an update, but aren't actually made available until a subsequent update unlocks them.",
      ),
      v.metadata({ examples: [true] }),
    ),
    url: v.pipe(
      v.string(),
      v.description('Link to the respective Nookipedia article.'),
      v.metadata({ examples: ['https://nookipedia.com/wiki/Item:Abstract_Wall_(New_Horizons)'] }),
    ),
    version_added: v.pipe(
      v.string(),
      v.description(
        'The version of *New Horizons* that the item was added. Items that were included at the game\'s launch have version "1.0.0".',
      ),
      v.metadata({ examples: ['1.0.0'] }),
    ),
  }),
)

export type NHInterior = v.InferOutput<typeof NHInteriorSchema>

export const NHItemSchema = v.partial(
  v.object({
    availability: v.pipe(
      v.array(v.partial(v.object({ from: v.string(), note: v.string() }))),
      v.description(
        'Where the clothing may be obtained from (could be multiple sources). `from` is a brief description of the source; `note`, when provided, provides additional details.',
      ),
      v.metadata({ examples: [[{ from: "Nook's", note: '' }]] }),
    ),
    buy: v.pipe(
      v.array(
        v.partial(v.object({ currency: v.string(), price: v.pipe(v.number(), v.integer()) })),
      ),
      v.description(
        'An array of prices, for when the interior may be purchased with Bells, Nook Miles, etc..',
      ),
      v.metadata({ examples: [[{ currency: 'Bells', price: 280 }]] }),
    ),
    edible: v.pipe(
      v.boolean(),
      v.description('Whether the item is edible or not.'),
      v.metadata({ examples: [false] }),
    ),
    hha_base: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "The base value that the item provides to a player's Happy Home Academy score when placed in their home.",
      ),
      v.metadata({ examples: [0] }),
    ),
    image_url: v.pipe(
      v.string(),
      v.description("Image of the interior. dodo.ac is Nookipedia's CDN server."),
      v.metadata({ examples: ['https://dodo.ac/np/images/9/9f/Acorn_NH_Icon.png'] }),
    ),
    is_fence: v.pipe(
      v.boolean(),
      v.description('Whether or not the item is a fence or not.'),
      v.metadata({ examples: [false] }),
    ),
    material_name_sort: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('(WIP)'),
      v.metadata({ examples: [0] }),
    ),
    material_seasonality: v.pipe(
      v.string(),
      v.description('(WIP)'),
      v.metadata({ examples: ['Autumn'] }),
    ),
    material_seasonality_sort: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('(WIP)'),
      v.metadata({ examples: [3] }),
    ),
    material_sort: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('(WIP)'),
      v.metadata({ examples: [3] }),
    ),
    material_type: v.pipe(
      v.picklist([
        '',
        'Bamboo',
        'Mushroom',
        'Trash',
        'Wood',
        'Ore',
        'Snowflake',
        'Tree',
        'Ornament',
        'Fruit',
        'Underwater',
        'Other',
        'Leaf',
        'Shell',
        'Flower',
        'Star Fragment',
        'Feather',
        'Egg',
        'Plant',
      ]),
      v.description('(WIP)'),
      v.metadata({ examples: ['Tree'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the item.'),
      v.metadata({ examples: ['Acorn'] }),
    ),
    notes: v.pipe(
      v.string(),
      v.description(
        'Any additional miscellaneous information about the item, such as a name change from a past update.',
      ),
      v.metadata({ examples: [''] }),
    ),
    plant_type: v.pipe(
      v.picklist(['', 'Pumpkin', 'Flower', 'Bush', 'Tree']),
      v.description('(WIP)'),
      v.metadata({ examples: [''] }),
    ),
    sell: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description("The number of bells the item can be sold to Nook's store for."),
      v.metadata({ examples: [200] }),
    ),
    stack: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('How much the item can stack up to in a single inventory slot.'),
      v.metadata({ examples: [30] }),
    ),
    unlocked: v.pipe(
      v.boolean(),
      v.description(
        "Whether the item is available through legitimate gameplay. Some items are added to the game files in an update, but aren't actually made available until a subsequent update unlocks them.",
      ),
      v.metadata({ examples: [true] }),
    ),
    url: v.pipe(
      v.string(),
      v.description('Link to the respective Nookipedia article.'),
      v.metadata({ examples: ['https://nookipedia.com/wiki/Item:Acorn_(New_Horizons)'] }),
    ),
    version_added: v.pipe(
      v.string(),
      v.description(
        'The version of *New Horizons* that the item was added. Items that were included at the game\'s launch have version "1.0.0".',
      ),
      v.metadata({ examples: ['1.0.0'] }),
    ),
  }),
)

export type NHItem = v.InferOutput<typeof NHItemSchema>

export const NHPhotoSchema = v.partial(
  v.object({
    availability: v.pipe(
      v.array(v.partial(v.object({ from: v.string(), note: v.string() }))),
      v.description(
        'Where the photo may be obtained from (could be multiple sources). `from` is a brief description of the source; `note`, when provided, provides additional details.',
      ),
      v.metadata({ examples: [[{ from: 'Friendship', note: '' }]] }),
    ),
    buy: v.pipe(
      v.array(
        v.partial(v.object({ currency: v.string(), price: v.pipe(v.number(), v.integer()) })),
      ),
      v.description(
        'An array of prices, for when the item may be purchased with Bells, Nook Miles, etc..',
      ),
      v.metadata({ examples: [[]] }),
    ),
    category: v.pipe(
      v.picklist(['Photos', 'Posters']),
      v.description("The category of item as shown in the player's inventory."),
      v.metadata({ examples: ['Accessories'] }),
    ),
    custom_body_part: v.pipe(
      v.string(),
      v.description(
        'If the item has variations, this is the name of the furniture part that changes. For example, for many bamboo items, the custom body part is "Bamboo" as the bamboo color is able to be customized.',
      ),
      v.metadata({ examples: ['Frame'] }),
    ),
    custom_kits: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The number of `custom_kit_type`s (e.g. Customization Kits) that are needed to customize this item. Value is 0 if the item is not customizable.',
      ),
      v.metadata({ examples: [1] }),
    ),
    customizable: v.pipe(
      v.boolean(),
      v.description('Whether or not the item is customizable via a crafting table.'),
      v.metadata({ examples: [false] }),
    ),
    grid_length: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The number of lengthwise grid spaces this item takes up.'),
      v.metadata({ examples: [1] }),
    ),
    grid_width: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The number of widthwise grid spaces this item takes up.'),
      v.metadata({ examples: [2] }),
    ),
    interactable: v.pipe(
      v.boolean(),
      v.description(
        'Whether or not the item can be interacted with. This field is true for all photos and false for all posters.',
      ),
      v.metadata({ examples: [true] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the photo.'),
      v.metadata({ examples: ["Admiral's Photo"] }),
    ),
    sell: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of Bells the photo can be sold to the store for.'),
      v.metadata({ examples: [10] }),
    ),
    unlocked: v.pipe(
      v.boolean(),
      v.description(
        "Whether the item is available through legitimate gameplay. Some items are added to the game files in an update, but aren't actually made available until a subsequent update unlocks them.",
      ),
      v.metadata({ examples: [true] }),
    ),
    url: v.pipe(
      v.string(),
      v.description('Link to the respective Nookipedia article.'),
      v.metadata({ examples: ["https://nookipedia.com/wiki/Item:Admiral's_Photo_(New_Horizons)"] }),
    ),
    variations: v.pipe(
      v.array(
        v.partial(
          v.object({
            colors: v.array(
              v.picklist([
                'Aqua',
                'Beige',
                'Black',
                'Blue',
                'Brown',
                'Colorful',
                'Gray',
                'Green',
                'Orange',
                'Pink',
                'Purple',
                'Red',
                'White',
                'Yellow',
              ]),
            ),
            image_url: v.string(),
            variation: v.string(),
          }),
        ),
      ),
      v.description(
        'An array of objects, each object representing a variation of the photo or poster. Items that has no variations (only one version) will have a single variation object with the image URL and colors, but the `variation` field will be empty. Items with multiple variations will have the `variation` fields defined with the name of each variation.',
      ),
      v.metadata({
        examples: [
          [
            {
              colors: ['Blue', 'Green'],
              image_url:
                'https://dodo.ac/np/images/7/72/Admiral%27s_Photo_%28Natural_Wood%29_NH_Icon.png',
              variation: 'Natural Wood',
            },
            {
              colors: ['Blue', 'Green'],
              image_url:
                'https://dodo.ac/np/images/e/e5/Admiral%27s_Photo_%28Dark_Wood%29_NH_Icon.png',
              variation: 'Dark Wood',
            },
            {
              colors: ['Blue', 'Green'],
              image_url:
                'https://dodo.ac/np/images/9/9a/Admiral%27s_Photo_%28Pastel%29_NH_Icon.png',
              variation: 'Pastel',
            },
            {
              colors: ['Blue', 'Green'],
              image_url: 'https://dodo.ac/np/images/1/16/Admiral%27s_Photo_%28White%29_NH_Icon.png',
              variation: 'White',
            },
            {
              colors: ['Blue', 'Green'],
              image_url: 'https://dodo.ac/np/images/b/be/Admiral%27s_Photo_%28Pop%29_NH_Icon.png',
              variation: 'Pop',
            },
            {
              colors: ['Blue', 'Green'],
              image_url:
                'https://dodo.ac/np/images/5/51/Admiral%27s_Photo_%28Colorful%29_NH_Icon.png',
              variation: 'Colorful',
            },
            {
              colors: ['Blue', 'Green'],
              image_url:
                'https://dodo.ac/np/images/e/ed/Admiral%27s_Photo_%28Silver%29_NH_Icon.png',
              variation: 'Silver',
            },
            {
              colors: ['Blue', 'Green'],
              image_url: 'https://dodo.ac/np/images/c/cf/Admiral%27s_Photo_%28Gold%29_NH_Icon.png',
              variation: 'Gold',
            },
          ],
        ],
      }),
    ),
    version_added: v.pipe(
      v.string(),
      v.description(
        'The version of *New Horizons* that the item was added. Items that were included at the game\'s launch have version "1.0.0".',
      ),
      v.metadata({ examples: ['1.0.0'] }),
    ),
  }),
)

export type NHPhoto = v.InferOutput<typeof NHPhotoSchema>

export const NHRecipeSchema = v.partial(
  v.object({
    availability: v.pipe(
      v.array(v.partial(v.object({ from: v.string(), note: v.string() }))),
      v.description(
        'Where the recipe may be obtained from. `from` is a brief description of the source; `note`, when provided, provides additional details.',
      ),
      v.metadata({
        examples: [
          [
            {
              from: 'Tom Nook',
              note: "Obtained through Tom Nook's DIY Workshop at the beginning of the game.",
            },
            { from: "Nook's Cranny", note: '' },
          ],
        ],
      }),
    ),
    buy: v.pipe(
      v.array(
        v.partial(v.object({ currency: v.string(), price: v.pipe(v.number(), v.integer()) })),
      ),
      v.description(
        'An array of prices, for when the recipe may be purchased with Bells, Nook Miles, etc. The majority of recipes cannot be bought (in which case this array will be empty).',
      ),
      v.metadata({ examples: [[{ currency: 'Bells', price: 280 }]] }),
    ),
    image_url: v.pipe(
      v.string(),
      v.description("Image of the item the recipe crafts. dodo.ac is Nookipedia's CDN server."),
      v.metadata({ examples: ['https://dodo.ac/np/images/a/ac/Flimsy_Axe_NH_DIY_Icon.png'] }),
    ),
    materials: v.pipe(
      v.array(v.partial(v.object({ count: v.pipe(v.number(), v.integer()), name: v.string() }))),
      v.description('The list of materials required to craft the item.'),
      v.metadata({
        examples: [
          [
            { count: 5, name: 'Tree Branch' },
            { count: 1, name: 'Stone' },
          ],
        ],
      }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the recipe.'),
      v.metadata({ examples: ['Flimsy Axe'] }),
    ),
    recipes_to_unlock: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('How many recipes the player has to have learned to unlock this one.'),
      v.metadata({ examples: [0] }),
    ),
    sell: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description("The number of Bells the sea creature can be sold to Nook's store for."),
      v.metadata({ examples: [200] }),
    ),
    serial_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The unique in-game ID of the recipe.'),
      v.metadata({ examples: [100] }),
    ),
    url: v.pipe(
      v.string(),
      v.description('Link to the respective Nookipedia article.'),
      v.metadata({ examples: ['https://nookipedia.com/wiki/Item:Flimsy_Axe_(New_Horizons)'] }),
    ),
  }),
)

export type NHRecipe = v.InferOutput<typeof NHRecipeSchema>

export const NHSeaCreatureSchema = v.partial(
  v.object({
    catchphrases: v.pipe(
      v.array(v.string()),
      v.description(
        'An array of possible catchphrases the player says after catching the sea creature. Most critters have just one, but some can have multiple.',
      ),
      v.metadata({ examples: [['I got an octopus! It can give four hugs at once!']] }),
    ),
    image_url: v.pipe(
      v.string(),
      v.description("Image of the sea creature. dodo.ac is Nookipedia's CDN server."),
      v.metadata({ examples: ['https://dodo.ac/np/images/5/58/Octopus_NH_Icon.png'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('Name of the sea creature.'),
      v.metadata({ examples: ['Octopus'] }),
    ),
    north: v.pipe(
      v.partial(
        v.object({
          availability_array: v.pipe(
            v.array(v.partial(v.object({ months: v.string(), time: v.string() }))),
            v.description(
              'An array of objects, each object holding a months string and the time the critter is availabile during the specified month(s) in the northern hemisphere. Most critters will have just one object. A small number of critters have variable time availability in which case this array will have multiple objects.',
            ),
            v.metadata({ examples: [[{ months: 'All year', time: 'All day' }]] }),
          ),
          months: v.pipe(
            v.string(),
            v.description(
              'The months the sea creature is available for in the Northern hemisphere. If all year, value will be `"All year"`.',
            ),
            v.metadata({ examples: ['Jul – Sep'] }),
          ),
          months_array: v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.description(
              'An array of integers representing the months the sea creature is available in the Northern hemisphere.',
            ),
            v.metadata({ examples: [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]] }),
          ),
          times_by_month: v.pipe(
            v.partial(
              v.object({
                '1': v.string(),
                '2': v.string(),
                '3': v.string(),
                '4': v.string(),
                '5': v.string(),
                '6': v.string(),
                '7': v.string(),
                '8': v.string(),
                '9': v.string(),
                '10': v.string(),
                '11': v.string(),
                '12': v.string(),
              }),
            ),
            v.description(
              'An object with twelve numerical keys, each representing a month (`"1"` for January, `"2"` for February, etc.). The value is the times the critter is available during that month. If the critter is unavailable in a month, the value will be `"NA"`.',
            ),
            v.metadata({
              examples: [
                {
                  '1': 'All day',
                  '2': 'All day',
                  '3': 'All day',
                  '4': 'All day',
                  '5': 'All day',
                  '6': 'All day',
                  '7': 'All day',
                  '8': 'All day',
                  '9': 'All day',
                  '10': 'All day',
                  '11': 'All day',
                  '12': 'All day',
                },
              ],
            }),
          ),
        }),
      ),
      v.description('When you can catch the sea creature in the Northern hemisphere.'),
    ),
    number: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('In-game sea creature number, marking position in the Critterpedia.'),
      v.metadata({ examples: [20] }),
    ),
    rarity: v.pipe(
      v.string(),
      v.description(
        'How rare the sea creature is. Note that this field is currently empty for most sea creatures as we do not yet know how exactly sea creature rarities are calculated in the game code.',
      ),
      v.metadata({ examples: ['Uncommon'] }),
    ),
    render_url: v.pipe(
      v.string(),
      v.description("Render of the sea creature. dodo.ac is Nookipedia's CDN server."),
      v.metadata({ examples: ['https://dodo.ac/np/images/2/27/Octopus_NH.png'] }),
    ),
    sell_nook: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description("The number of Bells the sea creature can be sold to Nook's store for."),
      v.metadata({ examples: [160] }),
    ),
    shadow_movement: v.pipe(
      v.picklist(['Stationary', 'Very slow', 'Slow', 'Medium', 'Fast', 'Very fast']),
      v.description('Short descriptor of where the sea creature can be found.'),
      v.metadata({ examples: ['Slow'] }),
    ),
    shadow_size: v.pipe(
      v.picklist(['X-Small', 'Small', 'Medium', 'Large', 'X-Large']),
      v.description('Short descriptor of where the sea creature can be found.'),
      v.metadata({ examples: ['Medium'] }),
    ),
    south: v.pipe(
      v.partial(
        v.object({
          availability_array: v.pipe(
            v.array(v.partial(v.object({ months: v.string(), time: v.string() }))),
            v.description(
              'An array of objects, each object holding a months string and the time the critter is availabile during the specified month(s) in the southern hemisphere. Most critters will have just one object. A small number of critters have variable time availability in which case this array will have multiple objects.',
            ),
            v.metadata({ examples: [[{ months: 'All year', time: 'All day' }]] }),
          ),
          months: v.pipe(
            v.string(),
            v.description(
              'The months the sea creature is available for in the Southern hemisphere. If all year, value will be `"All year"`.',
            ),
            v.metadata({ examples: ['Jan – Mar'] }),
          ),
          months_array: v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.description(
              'An array of integers representing the months the sea creature is available in the Southern hemisphere.',
            ),
            v.metadata({ examples: [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]] }),
          ),
          times_by_month: v.pipe(
            v.partial(
              v.object({
                '1': v.string(),
                '2': v.string(),
                '3': v.string(),
                '4': v.string(),
                '5': v.string(),
                '6': v.string(),
                '7': v.string(),
                '8': v.string(),
                '9': v.string(),
                '10': v.string(),
                '11': v.string(),
                '12': v.string(),
              }),
            ),
            v.description(
              'An object with twelve numerical keys, each representing a month (`"1"` for January, `"2"` for February, etc.). The value is the times the critter is available during that month. If the critter is unavailable in a month, the value will be `"NA"`.',
            ),
            v.metadata({
              examples: [
                {
                  '1': 'All day',
                  '2': 'All day',
                  '3': 'All day',
                  '4': 'All day',
                  '5': 'All day',
                  '6': 'All day',
                  '7': 'All day',
                  '8': 'All day',
                  '9': 'All day',
                  '10': 'All day',
                  '11': 'All day',
                  '12': 'All day',
                },
              ],
            }),
          ),
        }),
      ),
      v.description('When you can catch the sea creature in the Southern hemisphere.'),
    ),
    tank_length: v.pipe(
      v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
        v.multipleOf(0.1),
      ),
      v.description('The length of the tank when the sea creature is placed as a furniture item.'),
      v.metadata({ examples: [1] }),
    ),
    tank_width: v.pipe(
      v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
        v.multipleOf(0.1),
      ),
      v.description('The width of the tank when the sea creature is placed as a furniture item.'),
      v.metadata({ examples: [1] }),
    ),
    total_catch: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The total number of sea creatures the player has to have caught before this sea creature will start spawning.',
      ),
      v.metadata({ examples: [0] }),
    ),
    url: v.pipe(
      v.string(),
      v.description('Link to the respective Nookipedia article.'),
      v.metadata({ examples: ['https://nookipedia.com/wiki/Octopus_(fish)'] }),
    ),
  }),
)

export type NHSeaCreature = v.InferOutput<typeof NHSeaCreatureSchema>

export const NHToolSchema = v.partial(
  v.object({
    availability: v.pipe(
      v.array(v.partial(v.object({ from: v.string(), note: v.string() }))),
      v.description(
        'Where the tool may be obtained from (could be multiple sources). `from` is a brief description of the source; `note`, when provided, provides additional details.',
      ),
      v.metadata({
        examples: [
          [
            { from: "Nook's Cranny", note: '' },
            { from: 'Crafting', note: '' },
          ],
        ],
      }),
    ),
    buy: v.pipe(
      v.array(
        v.partial(v.object({ currency: v.string(), price: v.pipe(v.number(), v.integer()) })),
      ),
      v.description(
        'An array of prices, for when the item may be purchased with Bells, Nook Miles, etc..',
      ),
      v.metadata({ examples: [[{ price: 2550 }, { currency: 'Bells' }]] }),
    ),
    custom_body_part: v.pipe(
      v.string(),
      v.description(
        'If the item has variations, this is the name of the furniture part that changes. For example, for many bamboo items, the custom body part is "Bamboo" as the bamboo color is able to be customized.',
      ),
      v.metadata({ examples: [''] }),
    ),
    custom_kits: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The number of `custom_kit_type`s (e.g. Customization Kits) that are needed to customize this item. Value is 0 if the item is not customizable.',
      ),
      v.metadata({ examples: [0] }),
    ),
    customizable: v.pipe(
      v.boolean(),
      v.description('Whether or not the item is customizable via a crafting table.'),
      v.metadata({ examples: [false] }),
    ),
    hha_base: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "The base value that the item provides to a player's Happy Home Academy score when placed in their home.",
      ),
      v.metadata({ examples: [0] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the tool.'),
      v.metadata({ examples: ['Axe'] }),
    ),
    notes: v.pipe(
      v.string(),
      v.description(
        'Any additional miscellaneous information about the item, such as a name change from a past update.',
      ),
      v.metadata({ examples: [''] }),
    ),
    sell: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of bells the tool can be sold to the store for.'),
      v.metadata({ examples: [625] }),
    ),
    unlocked: v.pipe(
      v.boolean(),
      v.description(
        "Whether the item is available through legitimate gameplay. Some items are added to the game files in an update, but aren't actually made available until a subsequent update unlocks them.",
      ),
      v.metadata({ examples: [true] }),
    ),
    url: v.pipe(
      v.string(),
      v.description('Link the the respective Nookipedia article.'),
      v.metadata({ examples: ['https://nookipedia.com/wiki/Item:Axe_(New_Horizons)'] }),
    ),
    uses: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('How many times the tool can be used before breaking.'),
      v.metadata({ examples: [100] }),
    ),
    variations: v.pipe(
      v.array(v.partial(v.object({ image_url: v.string(), variation: v.string() }))),
      v.description(
        'An array of objects, each object representing a variation of the tool. Tools that has no variations (only one version) will have a single variation object with the image URL and colors, but the `variation` field will be empty. Tools with multiple variations will have the `variation` fields defined with the name of each variation.',
      ),
      v.metadata({
        examples: [
          [{ image_url: 'https://dodo.ac/np/images/f/fa/Axe_NH_Icon.png', variation: '' }],
        ],
      }),
    ),
    version_added: v.pipe(
      v.string(),
      v.description(
        'The version of *New Horizons* that the item was added. Items that were included at the game\'s launch have version "1.0.0".',
      ),
      v.metadata({ examples: ['1.0.0'] }),
    ),
  }),
)

export type NHTool = v.InferOutput<typeof NHToolSchema>

export const VillagerSchema = v.partial(
  v.object({
    alt_name: v.pipe(
      v.string(),
      v.description(
        'A previous name for the villager. A very small number of villagers changed names between earlier games, such as Sally being known as Hazel in the original game.',
      ),
      v.metadata({ examples: [''] }),
    ),
    appearances: v.pipe(
      v.array(
        v.picklist(['DNM', 'AC', 'E_PLUS', 'WW', 'CF', 'NL', 'WA', 'NH', 'FILM', 'HHD', 'PC']),
      ),
      v.description(
        'List of official media the villager appeared in. `DNM` is *Doubutsu no Mori* for the Nintendo 64 (Japan-exclusive); `AC` is *Animal Crossing* for GameCube; `E_PLUS` is *Doubutsu no Mori e+* for GameCube (expanded port of AC, Japan-exclusive); `WW` is *Wild World* for the DS; `CF` is *City Folk* for Wii; `NL` is *New Leaf* for 3DS; `WA` is *Welcome amiibo*, the *New Leaf* expansion; `NH` is *New Horizons* for Switch; `FILM` is the *Doubutsu no Mori* Japan-exclusive film; `HHD` is *Happy Home Designer* for the Wii; and `PC` is *Pocket Camp* for mobile.',
      ),
      v.metadata({
        examples: [['DNM', 'AC', 'E_PLUS', 'WW', 'CF', 'NL', 'WA', 'NH', 'HHD', 'PC']],
      }),
    ),
    birthday_day: v.pipe(
      v.string(),
      v.description(
        "Birthday day of the villager. Note that villager birthdays were not introduced until *Wild World*. For villagers who didn't appear in *Wild World* or any later games, this field will be an empty string.",
      ),
      v.metadata({ examples: ['13'] }),
    ),
    birthday_month: v.pipe(
      v.string(),
      v.description(
        "Birthday month of the villager. Note that villager birthdays were not introduced until *Wild World*. For villagers who didn't appear in *Wild World* or any later games, this field will be an empty string.",
      ),
      v.metadata({ examples: ['February'] }),
    ),
    clothing: v.pipe(
      v.string(),
      v.description(
        "The villager's default clothing. This will be the clothing from the latest game (i.e. if the villager had varying phrases between *Wild World* and *New Horizons*, this will be the *New Horizons* clothing).",
      ),
      v.metadata({ examples: ['Simple Parka'] }),
    ),
    debut: v.pipe(
      v.picklist(['DNM', 'AC', 'E_PLUS', 'WW', 'CF', 'NL', 'WA', 'NH', 'FILM', 'HHD', 'PC']),
      v.description(
        'The first *Animal Crossing* game the villager appeared in. `DNM` is *Doubutsu no Mori* for the Nintendo 64 (Japan-exclusive); `AC` is *Animal Crossing* for GameCube; `E_PLUS` is *Doubutsu no Mori e+* for GameCube (expanded port of AC, Japan-exclusive); `WW` is *Wild World* for the DS; `CF` is *City Folk* for Wii; `NL` is *New Leaf* for 3DS; `WA` is *Welcome amiibo*, the *New Leaf* expansion; `NH` is *New Horizons* for Switch; `FILM` is the *Doubutsu no Mori* Japan-exclusive film; `HHD` is *Happy Home Designer* for the Wii; and `PC` is *Pocket Camp* for mobile.',
      ),
      v.metadata({ examples: ['DNM'] }),
    ),
    gender: v.pipe(
      v.picklist(['Male', 'Female']),
      v.description('Gender of the villager. In *Animal Crossing*, only male and female are used.'),
      v.metadata({ examples: ['Male'] }),
    ),
    id: v.pipe(
      v.string(),
      v.description(
        "The game's internal identifier for the villager. Not all villagers have IDs; villagers who appeared in any game including or after *Wild World* have a consistent ID between games.",
      ),
      v.metadata({ examples: ['flg01'] }),
    ),
    image_url: v.pipe(
      v.string(),
      v.description(
        "Image of the villager from the latest game the villager appeared in. dodo.ac is Nookipedia's CDN server.",
      ),
      v.metadata({ examples: ['https://dodo.ac/np/images/9/94/Ribbot_NH.png'] }),
    ),
    islander: v.pipe(
      v.boolean(),
      v.description(
        'Whether the villager was an island in *Animal Crossing* for GameCube. Only a small number of villagers (36) were islanders.',
      ),
      v.metadata({ examples: [false] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('Name of the villager.'),
      v.metadata({ examples: ['Ribbot'] }),
    ),
    nh_details: v.pipe(
      v.partial(
        v.object({
          catchphrase: v.pipe(
            v.string(),
            v.description('The default phrase a villager will use when speaking to the player.'),
            v.metadata({ examples: ['zzrrbbit'] }),
          ),
          clothing: v.pipe(
            v.string(),
            v.description('The default clothing that the villager wears.'),
            v.metadata({ examples: ['Simple Parka'] }),
          ),
          clothing_variation: v.pipe(
            v.string(),
            v.description('The variation of the clothing (usually a color).'),
            v.metadata({ examples: ['Light Blue'] }),
          ),
          fav_colors: v.pipe(
            v.array(v.string()),
            v.description(
              "The villager's favorite colors (giving the villager a gift with one of their favorite colors increases friendship points).",
            ),
            v.metadata({ examples: [['Blue', 'Aqua']] }),
          ),
          fav_styles: v.pipe(
            v.array(v.string()),
            v.description("The villager's favorite clothing styles."),
            v.metadata({ examples: [['Simple', 'Active']] }),
          ),
          hobby: v.pipe(
            v.picklist(['Education', 'Fashion', 'Fitness', 'Music', 'Nature', 'Play']),
            v.description(
              "The villager's primary hobby, which determines most of the activities they will do around the island (e.g. education villagers will frequently read books and visit the museum). Learn more at https://nookipedia.com/wiki/Hobbies",
            ),
            v.metadata({ examples: ['Fitness'] }),
          ),
          house_exterior_url: v.pipe(
            v.string(),
            v.description(
              "A rendered model of the villager's house exterior. Note that this is not an official Nintendo asset, but a render based of the in-game model.",
            ),
            v.metadata({
              examples: ['https://dodo.ac/np/images/4/42/House_of_Ribbot_NH_Model.png'],
            }),
          ),
          house_flooring: v.pipe(
            v.string(),
            v.description("The flooring in the villager's house."),
            v.metadata({ examples: ['Future-Tech Flooring'] }),
          ),
          house_interior_url: v.pipe(
            v.string(),
            v.description("A screenshot of the villager's house interior."),
            v.metadata({ examples: ['https://dodo.ac/np/images/8/86/House_of_Ribbot_NH.png'] }),
          ),
          house_music: v.pipe(
            v.string(),
            v.description("The music in the villager's house."),
            v.metadata({ examples: ['K.K. Technopop'] }),
          ),
          house_music_note: v.pipe(
            v.string(),
            v.description(
              'Any notes about the villager\'s music. If populated, this is usually "Does not contain a stereo initially", meaning that the villager\'s house will not play music unless provided with a stereo.',
            ),
            v.metadata({ examples: [''] }),
          ),
          house_wallpaper: v.pipe(
            v.string(),
            v.description("The wallpaper in the villager's house."),
            v.metadata({ examples: ['Circuit-Board Wall'] }),
          ),
          icon_url: v.pipe(
            v.string(),
            v.description(
              "The villager's icon of their head. See https://nookipedia.com/wiki/Category:New_Horizons_character_icons for full list.",
            ),
            v.metadata({
              examples: ['https://dodo.ac/np/images/8/87/Ribbot_NH_Villager_Icon.png'],
            }),
          ),
          image_url: v.pipe(
            v.string(),
            v.description('Image of the villager from *New Horizons*.'),
            v.metadata({ examples: ['https://dodo.ac/np/images/9/94/Ribbot_NH.png'] }),
          ),
          photo_url: v.pipe(
            v.string(),
            v.description(
              "The villager's photo, received by the player after attaining a certain friendship level. See https://nookipedia.com/wiki/Category:New_Horizons_pictures for full list.",
            ),
            v.metadata({ examples: ['https://dodo.ac/np/images/0/03/RibbotPicACNH.png'] }),
          ),
          quote: v.pipe(
            v.string(),
            v.description("The villager's quote, as found on the back of their in-game photo."),
            v.metadata({ examples: ['Never rest, never rust.'] }),
          ),
          'sub-personality': v.pipe(
            v.picklist(['A', 'B']),
            v.description(
              'Each personality in *New Horizons* has two sub-personalities, currently referred to as just A and B. The effect of a sub-personality is currently unknown.',
            ),
            v.metadata({ examples: ['B'] }),
          ),
        }),
      ),
      v.description(
        'An object that holds villager data specific to *New Horizons*. If the villager does not appear in *New Horizons*, this field will be set to null.',
      ),
    ),
    personality: v.pipe(
      v.picklist(['Cranky', 'Jock', 'Lazy', 'Normal', 'Peppy', 'Sisterly', 'Smug', 'Snooty']),
      v.description(
        "The villager's personality. Note that there are no official in-game personality names; these are names that are commonly used by the community. In the case of 'sisterly', other common names include 'big sis' and 'uchi'.",
      ),
      v.metadata({ examples: ['Jock'] }),
    ),
    phrase: v.pipe(
      v.string(),
      v.description(
        "The villager's default phrase they use throughout conversation. This will be the phrase from the latest game (i.e. if the villager had varying phrases between *Wild World* and *New Horizons*, this will be the *New Horizons* quote).",
      ),
      v.metadata({ examples: ['zzrrbbit'] }),
    ),
    prev_phrases: v.pipe(
      v.array(v.string()),
      v.description('Any phrases used in previous *Animal Crossing* installations. May be empty.'),
      v.metadata({ examples: [['toady']] }),
    ),
    quote: v.pipe(
      v.string(),
      v.description(
        "The villager's quote as it appears on the back of their in-game portrait item. This will be the quote from the latest game (i.e. if the villager had varying quotes between *Wild World* and *New Horizons*, this will be the *New Horizons* quote). For villagers from older games that do not have a quote, this field will be an empty string.",
      ),
      v.metadata({ examples: ['Never rest, never rust.'] }),
    ),
    sign: v.pipe(
      v.picklist([
        'Aries',
        'Taurus',
        'Gemini',
        'Cancer',
        'Leo',
        'Virgo',
        'Libra',
        'Scorpio',
        'Sagittarius',
        'Capricorn',
        'Aquarius',
        'Pisces',
      ]),
      v.description("The villager's astrological star sign."),
      v.metadata({ examples: ['Aquarius'] }),
    ),
    species: v.pipe(
      v.picklist([
        'Alligator',
        'Anteater',
        'Bear',
        'Bird',
        'Bull',
        'Cat',
        'Cub',
        'Chicken',
        'Cow',
        'Deer',
        'Dog',
        'Duck',
        'Eagle',
        'Elephant',
        'Frog',
        'Goat',
        'Gorilla',
        'Hamster',
        'Hippo',
        'Horse',
        'Koala',
        'Kangaroo',
        'Lion',
        'Monkey',
        'Mouse',
        'Octopus',
        'Ostrich',
        'Penguin',
        'Pig',
        'Rabbit',
        'Rhino',
        'Sheep',
        'Squirrel',
        'Tiger',
        'Wolf',
      ]),
      v.description("The villager's species."),
      v.metadata({ examples: ['Frog'] }),
    ),
    text_color: v.pipe(
      v.string(),
      v.description(
        "The HTML color code of the text of the villager's name badge that appears above their dialogue box when spoken to in-game. Note that to date, only *New Horizons* villagers have this field populated.",
      ),
      v.metadata({ examples: ['5e5e5e'] }),
    ),
    title_color: v.pipe(
      v.string(),
      v.description(
        "The HTML color code of the background of the villager's name badge that appears above their dialogue box when spoken to in-game. Note that to date, only *New Horizons* villagers have this field populated. This field may be useful for styling, such as the accent color for a Discord embed.",
      ),
      v.metadata({ examples: ['bfbfbf'] }),
    ),
    url: v.pipe(
      v.string(),
      v.description('Link to the respective Nookipedia article.'),
      v.metadata({ examples: ['https://nookipedia.com/wiki/Ribbot'] }),
    ),
  }),
)

export type Villager = v.InferOutput<typeof VillagerSchema>

export const getNhArtHandler = defineHandler({
  query: v.partial(
    v.object({
      hasfake: v.string(),
      excludedetails: v.string(),
      thumbsize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({
    'x-api-key': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    'accept-version': v.string(),
  }),
  response: v.array(NHArtworkSchema),
})

export const getNhArtArtworkHandler = defineHandler({
  param: v.object({ artwork: v.string() }),
  query: v.partial(
    v.object({
      thumbsize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({
    'x-api-key': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    'accept-version': v.string(),
  }),
  response: NHArtworkSchema,
})

export const getNhBugsHandler = defineHandler({
  query: v.partial(
    v.object({
      month: v.string(),
      excludedetails: v.string(),
      thumbsize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({
    'x-api-key': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    'accept-version': v.string(),
  }),
  response: v.array(NHBugSchema),
})

export const getNhBugsBugHandler = defineHandler({
  param: v.object({ bug: v.string() }),
  query: v.partial(
    v.object({
      thumbsize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({
    'x-api-key': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    'accept-version': v.string(),
  }),
  response: NHBugSchema,
})

export const getNhClothingHandler = defineHandler({
  query: v.partial(
    v.object({
      category: v.picklist([
        'Tops',
        'Bottoms',
        'Dress-up',
        'Headwear',
        'Accessories',
        'Socks',
        'Shoes',
        'Bags',
        'Umbrellas',
      ]),
      color: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'Aqua',
            'Beige',
            'Black',
            'Blue',
            'Brown',
            'Colorful',
            'Gray',
            'Green',
            'Orange',
            'Pink',
            'Purple',
            'Red',
            'White',
            'Yellow',
          ]),
        ),
      ),
      style: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['Active', 'Cool', 'Cute', 'Elegant', 'Gorgeous', 'Simple'])),
      ),
      labeltheme: v.picklist([
        'Comfy',
        'Everyday',
        'Fairy tale',
        'Formal',
        'Goth',
        'Outdoorsy',
        'Party',
        'Sporty',
        'Theatrical',
        'Vacation',
        'Work',
      ]),
      excludedetails: v.string(),
    }),
  ),
  header: v.object({
    'x-api-key': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    'accept-version': v.string(),
  }),
  response: v.array(NHClothingSchema),
})

export const getNhClothingClothingHandler = defineHandler({
  param: v.object({ clothing: v.string() }),
  query: v.partial(
    v.object({
      thumbsize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({
    'x-api-key': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    'accept-version': v.string(),
  }),
  response: NHClothingSchema,
})

export const getNhEventsHandler = defineHandler({
  query: v.partial(
    v.object({
      date: v.string(),
      year: v.string(),
      month: v.string(),
      day: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({
    'x-api-key': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    'accept-version': v.string(),
  }),
  response: v.array(NHEventSchema),
})

export const getNhFishHandler = defineHandler({
  query: v.partial(
    v.object({
      month: v.string(),
      excludedetails: v.string(),
      thumbsize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({
    'x-api-key': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    'accept-version': v.string(),
  }),
  response: v.array(NHFishSchema),
})

export const getNhFishFishHandler = defineHandler({
  param: v.object({ fish: v.string() }),
  query: v.partial(
    v.object({
      thumbsize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({
    'x-api-key': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    'accept-version': v.string(),
  }),
  response: NHFishSchema,
})

export const getNhFossilsAllHandler = defineHandler({
  query: v.partial(
    v.object({
      thumbsize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({
    'x-api-key': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    'accept-version': v.string(),
  }),
  response: v.array(NHFossilGroupWithIndividualFossilsNoMatchedSchema),
})

export const getNhFossilsAllFossilHandler = defineHandler({
  param: v.object({ fossil: v.string() }),
  query: v.partial(
    v.object({
      thumbsize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({
    'x-api-key': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    'accept-version': v.string(),
  }),
  response: NHFossilGroupWithIndividualFossilsSchema,
})

export const getNhFossilsGroupsHandler = defineHandler({
  query: v.partial(
    v.object({
      thumbsize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({
    'x-api-key': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    'accept-version': v.string(),
  }),
  response: v.array(NHFossilGroupSchema),
})

export const getNhFossilsGroupsFossilGroupHandler = defineHandler({
  param: v.object({ fossil_group: v.string() }),
  query: v.partial(
    v.object({
      thumbsize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({
    'x-api-key': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    'accept-version': v.string(),
  }),
  response: NHFossilGroupSchema,
})

export const getNhFossilsIndividualsHandler = defineHandler({
  query: v.partial(
    v.object({
      thumbsize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({
    'x-api-key': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    'accept-version': v.string(),
  }),
  response: v.array(NHIndividualFossilSchema),
})

export const getNhFossilsIndividualsFossilHandler = defineHandler({
  param: v.object({ fossil: v.string() }),
  query: v.partial(
    v.object({
      thumbsize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({
    'x-api-key': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    'accept-version': v.string(),
  }),
  response: NHIndividualFossilSchema,
})

export const getNhFurnitureHandler = defineHandler({
  query: v.partial(
    v.object({
      category: v.picklist(['Housewares', 'Miscellaneous', 'Wall-mounted']),
      color: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'Aqua',
            'Beige',
            'Black',
            'Blue',
            'Brown',
            'Colorful',
            'Gray',
            'Green',
            'Orange',
            'Pink',
            'Purple',
            'Red',
            'White',
            'Yellow',
          ]),
        ),
      ),
      excludedetails: v.string(),
    }),
  ),
  header: v.object({
    'x-api-key': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    'accept-version': v.string(),
  }),
  response: v.array(NHFurnitureSchema),
})

export const getNhFurnitureFurnitureHandler = defineHandler({
  param: v.object({ furniture: v.string() }),
  query: v.partial(
    v.object({
      thumbsize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({
    'x-api-key': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    'accept-version': v.string(),
  }),
  response: NHFurnitureSchema,
})

export const getNhInteriorHandler = defineHandler({
  query: v.partial(
    v.object({
      color: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'Aqua',
            'Beige',
            'Black',
            'Blue',
            'Brown',
            'Colorful',
            'Gray',
            'Green',
            'Orange',
            'Pink',
            'Purple',
            'Red',
            'White',
            'Yellow',
          ]),
        ),
      ),
      excludedetails: v.string(),
    }),
  ),
  header: v.object({
    'x-api-key': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    'accept-version': v.string(),
  }),
  response: v.array(NHInteriorSchema),
})

export const getNhInteriorItemHandler = defineHandler({
  param: v.object({ item: v.string() }),
  query: v.partial(
    v.object({
      color: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'Aqua',
            'Beige',
            'Black',
            'Blue',
            'Brown',
            'Colorful',
            'Gray',
            'Green',
            'Orange',
            'Pink',
            'Purple',
            'Red',
            'White',
            'Yellow',
          ]),
        ),
      ),
      thumbsize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({
    'x-api-key': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    'accept-version': v.string(),
  }),
  response: NHInteriorSchema,
})

export const getNhItemsHandler = defineHandler({
  query: v.partial(v.object({ excludedetails: v.string() })),
  header: v.object({
    'x-api-key': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    'accept-version': v.string(),
  }),
  response: v.array(NHItemSchema),
})

export const getNhItemsItemHandler = defineHandler({
  param: v.object({ item: v.string() }),
  query: v.partial(
    v.object({
      thumbsize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({
    'x-api-key': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    'accept-version': v.string(),
  }),
  response: NHItemSchema,
})

export const getNhPhotosHandler = defineHandler({
  query: v.partial(v.object({ excludedetails: v.string() })),
  header: v.object({
    'x-api-key': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    'accept-version': v.string(),
  }),
  response: v.array(NHPhotoSchema),
})

export const getNhPhotosItemHandler = defineHandler({
  param: v.object({ item: v.string() }),
  query: v.partial(
    v.object({
      thumbsize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({
    'x-api-key': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    'accept-version': v.string(),
  }),
  response: NHPhotoSchema,
})

export const getNhRecipesHandler = defineHandler({
  query: v.partial(
    v.object({
      material: v.string(),
      excludedetails: v.string(),
      thumbsize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({
    'x-api-key': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    'accept-version': v.string(),
  }),
  response: v.array(NHRecipeSchema),
})

export const getNhRecipesItemHandler = defineHandler({
  param: v.object({ item: v.string() }),
  query: v.partial(
    v.object({
      thumbsize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({
    'x-api-key': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    'accept-version': v.string(),
  }),
  response: NHRecipeSchema,
})

export const getNhSeaHandler = defineHandler({
  query: v.partial(
    v.object({
      month: v.string(),
      excludedetails: v.string(),
      thumbsize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({
    'x-api-key': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    'accept-version': v.string(),
  }),
  response: v.array(NHSeaCreatureSchema),
})

export const getNhSeaSeaCreatureHandler = defineHandler({
  param: v.object({ sea_creature: v.string() }),
  query: v.partial(
    v.object({
      thumbsize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({
    'x-api-key': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    'accept-version': v.string(),
  }),
  response: NHSeaCreatureSchema,
})

export const getNhToolsHandler = defineHandler({
  query: v.partial(v.object({ excludedetails: v.string() })),
  header: v.object({
    'x-api-key': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    'accept-version': v.string(),
  }),
  response: v.array(NHToolSchema),
})

export const getNhToolsToolHandler = defineHandler({
  param: v.object({ tool: v.string() }),
  query: v.partial(
    v.object({
      thumbsize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({
    'x-api-key': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    'accept-version': v.string(),
  }),
  response: NHToolSchema,
})

export const getVillagersHandler = defineHandler({
  query: v.partial(
    v.object({
      name: v.string(),
      species: v.picklist([
        'alligator',
        'anteater',
        'bear',
        'bird',
        'bull',
        'cat',
        'cub',
        'chicken',
        'cow',
        'deer',
        'dog',
        'duck',
        'eagle',
        'elephant',
        'frog',
        'goat',
        'gorilla',
        'hamster',
        'hippo',
        'horse',
        'koala',
        'kangaroo',
        'lion',
        'monkey',
        'mouse',
        'octopus',
        'ostrich',
        'penguin',
        'pig',
        'rabbit',
        'rhino',
        'sheep',
        'squirrel',
        'tiger',
        'wolf',
      ]),
      personality: v.picklist([
        'lazy',
        'jock',
        'cranky',
        'smug',
        'normal',
        'peppy',
        'snooty',
        'sisterly',
      ]),
      game: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist(['DNM', 'AC', 'E_PLUS', 'WW', 'CF', 'NL', 'WA', 'NH', 'FILM', 'HHD', 'PC']),
        ),
      ),
      birthmonth: v.string(),
      birthday: v.string(),
      nhdetails: v.string(),
      excludedetails: v.string(),
      thumbsize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({
    'x-api-key': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    'accept-version': v.string(),
  }),
  response: v.array(VillagerSchema),
})
