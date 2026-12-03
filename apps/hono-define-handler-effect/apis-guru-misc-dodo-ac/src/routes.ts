import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const Error400Schema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A more in-depth description of the issue, including parameters and/or error text when available.',
      jsonSchemaExamples: ['Provided month filter jonuary was not recognized as a valid month.'],
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A brief title describing the error.',
      jsonSchemaExamples: ['Failed to identify the provided month filter.'],
    }),
  ),
}).annotate({ description: 'Bad request (often an invalid input).' })

export type Error400 = Schema.Schema.Type<typeof Error400Schema>

export const Error401Schema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A more in-depth description of the issue, including parameters and/or error text when available.',
      jsonSchemaExamples: ['UUID is either missing or invalid; or, unspecified server occured.'],
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A brief title describing the error.',
      jsonSchemaExamples: ['Failed to validate UUID.'],
    }),
  ),
}).annotate({ description: 'Unauthorized.' })

export type Error401 = Schema.Schema.Type<typeof Error401Schema>

export const Error404Schema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A more in-depth description of the issue, including parameters and/or error text when available.',
      jsonSchemaExamples: [
        'MediaWiki Cargo request succeeded by nothing was returned for the parameters: {}',
      ],
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A brief title describing the error.',
      jsonSchemaExamples: ['No data was found for the given query.'],
    }),
  ),
}).annotate({ description: 'Not found.' })

export type Error404 = Schema.Schema.Type<typeof Error404Schema>

export const Error500Schema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A more in-depth description of the issue, including parameters and/or error text when available.',
      jsonSchemaExamples: ['Details unknown.'],
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A brief title describing the error.',
      jsonSchemaExamples: ['API experienced a fatal error.'],
    }),
  ),
}).annotate({ description: 'Internal server error.' })

export type Error500 = Schema.Schema.Type<typeof Error500Schema>

export const NHArtworkSchema = Schema.Struct({
  art_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the real-life analog to the artwork.',
      jsonSchemaExamples: ['Vitruvian Man'],
    }),
  ),
  art_style: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The art style of the artwork.',
      jsonSchemaExamples: ['Pen and ink on paper'],
    }),
  ),
  authenticity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description of the difference between real and fake, if there is one',
      jsonSchemaExamples: [
        'If there is a coffee stain in the top right corner, it is fake. If there is no stain, it is genuine. The forgery has a key taped to the back of the canvas.',
      ],
    }),
  ),
  author: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The author of the real-life analog to the artwork.',
      jsonSchemaExamples: ['Leonardo da Vinci'],
    }),
  ),
  availability: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The availability of the artwork.',
      jsonSchemaExamples: ["Jolly Redd's Treasure Trawler"],
    }),
  ),
  buy: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of Bells the artwork may be purchased for.',
      jsonSchemaExamples: [4980],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description of the artwork.',
      jsonSchemaExamples: [
        'This drawing is based on the &quot;ideal&quot; human-body ratio, as stated in &quot;De architectura.&quot; &quot;De architectura&quot; was a treatise by Vitruvius, an architect from the early 1st century BCE.',
      ],
    }),
  ),
  fake_image_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Image of the fake artwork, if it exists.',
      jsonSchemaExamples: [
        'https://dodo.ac/np/images/1/13/Academic_Painting_%28Forgery%29_NH_Icon.png',
      ],
    }),
  ),
  has_fake: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the artwork has a fake or not.',
      jsonSchemaExamples: [true],
    }),
  ),
  image_url: Schema.optionalKey(
    Schema.String.annotate({
      description: "Image of the real artwork. dodo.ac is Nookipedia's CDN server.",
      jsonSchemaExamples: ['https://dodo.ac/np/images/e/e8/Academic_Painting_NH_Icon.png'],
    }),
  ),
  length: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The length of the artwork.', jsonSchemaExamples: [1] }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the artwork.',
      jsonSchemaExamples: ['Academic Painting'],
    }),
  ),
  sell: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "The number of Bells the artwork can be sold to Nook's store for, when it is genuine.",
      jsonSchemaExamples: [1245],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to the respective Nookipedia article.',
      jsonSchemaExamples: ['https://nookipedia.com/wiki/Academic_Painting'],
    }),
  ),
  width: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The width of the artwork.', jsonSchemaExamples: [1] }),
  ),
  year: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The year that the real-life analog was made.',
      jsonSchemaExamples: ['circa 1487'],
    }),
  ),
})

export type NHArtwork = Schema.Schema.Type<typeof NHArtworkSchema>

export const NHBugSchema = Schema.Struct({
  catchphrases: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'An array of possible catchphrases the player says after catching the bug. Most critters have just one, but some can have multiple.',
      jsonSchemaExamples: [["I caught a grasshopper! They're a grass act!"]],
    }),
  ),
  image_url: Schema.optionalKey(
    Schema.String.annotate({
      description: "Image of the bug. dodo.ac is Nookipedia's CDN server.",
      jsonSchemaExamples: ['https://dodo.ac/np/images/3/37/Grasshopper_NH_Icon.png'],
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Short descriptor of where the bug can be found.',
      jsonSchemaExamples: ['On the ground'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the bug.',
      jsonSchemaExamples: ['Grasshopper'],
    }),
  ),
  north: Schema.optionalKey(
    Schema.Struct({
      availability_array: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            months: Schema.optionalKey(Schema.String),
            time: Schema.optionalKey(Schema.String),
          }),
        ).annotate({
          description:
            'An array of objects, each object holding a months string and the time the critter is availabile during the specified month(s) in the northern hemisphere. Most critters will have just one object. A small number of critters have variable time availability in which case this array will have multiple objects.',
          jsonSchemaExamples: [[{ months: 'Jul – Sep', time: '8 AM – 5 PM' }]],
        }),
      ),
      months: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The months the bug is available for in the Northern hemisphere. If all year, value will be `"All year"`.',
          jsonSchemaExamples: ['Jul – Sep'],
        }),
      ),
      months_array: Schema.optionalKey(
        Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
          description:
            'An array of integers representing the months the bug is available in the Northern hemisphere.',
          jsonSchemaExamples: [[7, 8, 9]],
        }),
      ),
      times_by_month: Schema.optionalKey(
        Schema.Struct({
          '1': Schema.optionalKey(Schema.String),
          '2': Schema.optionalKey(Schema.String),
          '3': Schema.optionalKey(Schema.String),
          '4': Schema.optionalKey(Schema.String),
          '5': Schema.optionalKey(Schema.String),
          '6': Schema.optionalKey(Schema.String),
          '7': Schema.optionalKey(Schema.String),
          '8': Schema.optionalKey(Schema.String),
          '9': Schema.optionalKey(Schema.String),
          '10': Schema.optionalKey(Schema.String),
          '11': Schema.optionalKey(Schema.String),
          '12': Schema.optionalKey(Schema.String),
        }).annotate({
          description:
            'An object with twelve numerical keys, each representing a month (`"1"` for January, `"2"` for February, etc.). The value is the times the critter is available during that month. If the critter is unavailable in a month, the value will be `"NA"`.',
          jsonSchemaExamples: [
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
    }).annotate({ description: 'When you can catch the bug in the Northern hemisphere.' }),
  ),
  number: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'In-game bug number, marking position in the Critterpedia.',
      jsonSchemaExamples: [19],
    }),
  ),
  rarity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'How rare the bug is. Note that this field is currently empty for most bugs as we do not yet know how exactly bug rarities are calculated in the game code.',
      jsonSchemaExamples: ['Uncommon'],
    }),
  ),
  render_url: Schema.optionalKey(
    Schema.String.annotate({
      description: "Render of the bug. dodo.ac is Nookipedia's CDN server.",
      jsonSchemaExamples: ['https://dodo.ac/np/images/1/1d/Grasshopper_NH.png'],
    }),
  ),
  sell_flick: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The number of Bells the bug can be sold to Flick for. This value is always 1.5x that of `sell_nook`.',
      jsonSchemaExamples: [240],
    }),
  ),
  sell_nook: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: "The number of Bells the bug can be sold to Nook's store for.",
      jsonSchemaExamples: [160],
    }),
  ),
  south: Schema.optionalKey(
    Schema.Struct({
      availability_array: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            months: Schema.optionalKey(Schema.String),
            time: Schema.optionalKey(Schema.String),
          }),
        ).annotate({
          description:
            'An array of objects, each object holding a months string and the time the critter is availabile during the specified month(s) in the southern hemisphere. Most critters will have just one object. A small number of critters have variable time availability in which case this array will have multiple objects.',
          jsonSchemaExamples: [[{ months: 'Jan – Mar', time: '8 AM – 5 PM' }]],
        }),
      ),
      months: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The months the bug is available for in the Southern hemisphere. If all year, value will be `"All year"`.',
          jsonSchemaExamples: ['Jan – Mar'],
        }),
      ),
      months_array: Schema.optionalKey(
        Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
          description:
            'An array of integers representing the months the bug is available in the Southern hemisphere.',
          jsonSchemaExamples: [[1, 2, 3]],
        }),
      ),
      times_by_month: Schema.optionalKey(
        Schema.Struct({
          '1': Schema.optionalKey(Schema.String),
          '2': Schema.optionalKey(Schema.String),
          '3': Schema.optionalKey(Schema.String),
          '4': Schema.optionalKey(Schema.String),
          '5': Schema.optionalKey(Schema.String),
          '6': Schema.optionalKey(Schema.String),
          '7': Schema.optionalKey(Schema.String),
          '8': Schema.optionalKey(Schema.String),
          '9': Schema.optionalKey(Schema.String),
          '10': Schema.optionalKey(Schema.String),
          '11': Schema.optionalKey(Schema.String),
          '12': Schema.optionalKey(Schema.String),
        }).annotate({
          description:
            'An object with twelve numerical keys, each representing a month (`"1"` for January, `"2"` for February, etc.). The value is the times the critter is available during that month. If the critter is unavailable in a month, the value will be `"NA"`.',
          jsonSchemaExamples: [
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
    }).annotate({ description: 'When you can catch the bug in the Southern hemisphere.' }),
  ),
  tank_length: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The length of the tank when the bug is placed as a furniture item.',
      jsonSchemaExamples: [1],
    }),
  ),
  tank_width: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The width of the tank when the bug is placed as a furniture item.',
      jsonSchemaExamples: [1],
    }),
  ),
  total_catch: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The total number of bug the player has to have caught before this bug will start spawning.',
      jsonSchemaExamples: [0],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to the respective Nookipedia article.',
      jsonSchemaExamples: ['https://nookipedia.com/wiki/Grasshopper'],
    }),
  ),
})

export type NHBug = Schema.Schema.Type<typeof NHBugSchema>

export const NHClothingSchema = Schema.Struct({
  availability: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        from: Schema.optionalKey(Schema.String),
        note: Schema.optionalKey(Schema.String),
      }),
    ).annotate({
      description:
        'Where the clothing may be obtained from (could be multiple sources). `from` is a brief description of the source; `note`, when provided, provides additional details.',
      jsonSchemaExamples: [[{ from: 'Able Sisters', note: '' }]],
    }),
  ),
  buy: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        currency: Schema.optionalKey(Schema.String),
        price: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }),
    ).annotate({
      description:
        'An array of prices, for when the item may be purchased with Bells, Nook Miles, etc..',
      jsonSchemaExamples: [[{ currency: 'Bells', price: 490 }]],
    }),
  ),
  category: Schema.optionalKey(
    Schema.Literals([
      'Tops',
      'Bottoms',
      'Dress-up',
      'Headwear',
      'Accessories',
      'Socks',
      'Shoes',
      'Bags',
      'Umbrellas',
    ]).annotate({
      description: "The category of item as shown in the player's inventory.",
      jsonSchemaExamples: ['Accessories'],
    }),
  ),
  label_themes: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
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
    ).annotate({
      description:
        "The clothing's Label theme(s). This is used for completing the requested outfit theme for [Label](https://nookipedia.com/wiki/Label) when she visits the player's island.",
      jsonSchemaExamples: [['Party']],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the clothing.',
      jsonSchemaExamples: ['3D Glasses'],
    }),
  ),
  notes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Any additional miscellaneous information about the clothing, such as a name change from a past update.',
      jsonSchemaExamples: [''],
    }),
  ),
  seasonality: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time of the year that the clothing is available.',
      jsonSchemaExamples: ['All year'],
    }),
  ),
  sell: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of Bells the clothing can be sold to the store for.',
      jsonSchemaExamples: [122],
    }),
  ),
  styles: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['Active', 'Cool', 'Cute', 'Elegant', 'Gorgeous', 'Simple']),
    ).annotate({
      description: "The clothing's style(s). Styles are used for gifting villagers.",
      jsonSchemaExamples: [['Active']],
    }),
  ),
  unlocked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether the item is available through legitimate gameplay. Some items are added to the game files in an update, but aren't actually made available until a subsequent update unlocks them.",
      jsonSchemaExamples: [true],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to the respective Nookipedia article.',
      jsonSchemaExamples: ['https://nookipedia.com/wiki/Item:3D_Glasses_(New_Horizons)'],
    }),
  ),
  variation_total: Schema.optionalKey(
    Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7, 8]).annotate({
      description: 'The total number of variations the clothing has, between 0 and 8.',
      jsonSchemaExamples: [2],
    }),
  ),
  variations: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        colors: Schema.optionalKey(
          Schema.Array(
            Schema.Literals([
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
        image_url: Schema.optionalKey(Schema.String),
        variation: Schema.optionalKey(Schema.String),
      }),
    ).annotate({
      description:
        'An array of objects, each object representing a variation of the clothing. Clothing that has no variations (only one version) will have a single variation object with the image URL and colors, but the `variation` field will be empty. Clothing with multiple variations will have the `variation` fields defined with the name of each variation.',
      jsonSchemaExamples: [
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
  version_added: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The version of *New Horizons* that the item was added. Items that were included at the game\'s launch have version "1.0.0".',
      jsonSchemaExamples: ['1.0.0'],
    }),
  ),
  vill_equip: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether villagers may equip this item.',
      jsonSchemaExamples: [true],
    }),
  ),
})

export type NHClothing = Schema.Schema.Type<typeof NHClothingSchema>

export const NHEventSchema = Schema.Struct({
  date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date of the event in YYYY-MM-DD format.',
      jsonSchemaExamples: ['2021-05-01'],
    }),
  ),
  event: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description of the event.',
      jsonSchemaExamples: ['May Day event begins'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['Event', 'Nook Shopping', 'Recipes', 'Birthday']).annotate({
      description:
        'The type of event. "Event" is a festivity the player can take part in. "Nook Shopping" refers to the [seasonal events](https://nookipedia.com/wiki/Nook_Shopping_seasonal_event) in which exclusive item(s) are available via []Nook Shopping](https://nookipedia.com/wiki/Nook_Shopping). "Recipes" refers to the start or end of certain recipes being available. "Birthday" refers to the birthday of a villager or special character.',
      jsonSchemaExamples: ['Event'],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to the respective Nookipedia article for the event.',
      jsonSchemaExamples: ['https://nookipedia.com/wiki/May_Day'],
    }),
  ),
})

export type NHEvent = Schema.Schema.Type<typeof NHEventSchema>

export const NHFishSchema = Schema.Struct({
  catchphrases: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'An array of possible catchphrases the player says after catching the fish. Most critters have just one, but some can have multiple.',
      jsonSchemaExamples: [
        ["I caught a cherry salmon! It's the perfect topper for a marlin sundae!"],
      ],
    }),
  ),
  image_url: Schema.optionalKey(
    Schema.String.annotate({
      description: "Image of the fish. dodo.ac is Nookipedia's CDN server.",
      jsonSchemaExamples: ['https://dodo.ac/np/images/d/db/Cherry_Salmon_NH_Icon.png'],
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Short descriptor of where the fish can be found.',
      jsonSchemaExamples: ['River (clifftop)'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the fish.',
      jsonSchemaExamples: ['Cherry Salmon'],
    }),
  ),
  north: Schema.optionalKey(
    Schema.Struct({
      availability_array: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            months: Schema.optionalKey(Schema.String),
            time: Schema.optionalKey(Schema.String),
          }),
        ).annotate({
          description:
            'An array of objects, each object holding a months string and the time the critter is availabile during the specified month(s) in the northern hemisphere. Most critters will have just one object. A small number of critters have variable time availability in which case this array will have multiple objects.',
          jsonSchemaExamples: [
            [
              { months: 'Mar – Jun', time: '4 PM – 9 AM' },
              { months: 'Sep – Nov', time: 'All day' },
            ],
          ],
        }),
      ),
      months: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The months the fish is available for in the Northern hemisphere. If all year, value will be `"All year"`.',
          jsonSchemaExamples: ['Mar – Jun; Sep – Nov'],
        }),
      ),
      months_array: Schema.optionalKey(
        Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
          description:
            'An array of integers representing the months the fish is available in the Northern hemisphere.',
          jsonSchemaExamples: [[3, 4, 5, 6, 9, 10, 11]],
        }),
      ),
      times_by_month: Schema.optionalKey(
        Schema.Struct({
          '1': Schema.optionalKey(Schema.String),
          '2': Schema.optionalKey(Schema.String),
          '3': Schema.optionalKey(Schema.String),
          '4': Schema.optionalKey(Schema.String),
          '5': Schema.optionalKey(Schema.String),
          '6': Schema.optionalKey(Schema.String),
          '7': Schema.optionalKey(Schema.String),
          '8': Schema.optionalKey(Schema.String),
          '9': Schema.optionalKey(Schema.String),
          '10': Schema.optionalKey(Schema.String),
          '11': Schema.optionalKey(Schema.String),
          '12': Schema.optionalKey(Schema.String),
        }).annotate({
          description:
            'An object with twelve numerical keys, each representing a month (`"1"` for January, `"2"` for February, etc.). The value is the times the critter is available during that month. If the critter is unavailable in a month, the value will be `"NA"`.',
          jsonSchemaExamples: [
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
    }).annotate({ description: 'When you can catch the fish in the Northern hemisphere.' }),
  ),
  number: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'In-game fish number, marking position in the Critterpedia.',
      jsonSchemaExamples: [27],
    }),
  ),
  rarity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'How rare the fish is. Note that this field is currently empty for most fish as we do not yet know how exactly fish rarities are calculated in the game code.',
      jsonSchemaExamples: ['Uncommon'],
    }),
  ),
  render_url: Schema.optionalKey(
    Schema.String.annotate({
      description: "Render of the fish. dodo.ac is Nookipedia's CDN server.",
      jsonSchemaExamples: ['https://dodo.ac/np/images/c/c0/Cherry_Salmon_NH.png'],
    }),
  ),
  sell_cj: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The number of Bells the fish can be sold to C.J. for. This value is always 1.5x that of `sell_nook`.',
      jsonSchemaExamples: [1500],
    }),
  ),
  sell_nook: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: "The number of Bells the fish can be sold to Nook's store for.",
      jsonSchemaExamples: [1000],
    }),
  ),
  shadow_size: Schema.optionalKey(
    Schema.Literals([
      'X-Small',
      'Small',
      'Medium',
      'Medium w/Fin',
      'Large',
      'Large w/Fin',
      'X-Large',
      'XX-Large',
      'Long',
    ]).annotate({ description: "The size of the fish's shadow.", jsonSchemaExamples: ['Small'] }),
  ),
  south: Schema.optionalKey(
    Schema.Struct({
      availability_array: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            months: Schema.optionalKey(Schema.String),
            time: Schema.optionalKey(Schema.String),
          }),
        ).annotate({
          description:
            'An array of objects, each object holding a months string and the time the critter is availabile during the specified month(s) in the southern hemisphere. Most critters will have just one object. A small number of critters have variable time availability in which case this array will have multiple objects.',
          jsonSchemaExamples: [
            [
              { months: 'Sep – Dec', time: '4 PM – 9 AM' },
              { months: 'Mar – May', time: 'All day' },
            ],
          ],
        }),
      ),
      months: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The months the fish is available for in the Southern hemisphere. If all year, value will be `"All year"`.',
          jsonSchemaExamples: ['Mar – May; Sep – Dec'],
        }),
      ),
      months_array: Schema.optionalKey(
        Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
          description:
            'An array of integers representing the months the fish is available in the Southern hemisphere.',
          jsonSchemaExamples: [[3, 4, 5, 9, 10, 11, 12]],
        }),
      ),
      times_by_month: Schema.optionalKey(
        Schema.Struct({
          '1': Schema.optionalKey(Schema.String),
          '4': Schema.optionalKey(Schema.String),
          '5': Schema.optionalKey(Schema.String),
          '6': Schema.optionalKey(Schema.String),
          '7': Schema.optionalKey(Schema.String),
          '8': Schema.optionalKey(Schema.String),
          '9': Schema.optionalKey(Schema.String),
          '10': Schema.optionalKey(Schema.String),
          '11': Schema.optionalKey(Schema.String),
          '12': Schema.optionalKey(Schema.String),
          "2'": Schema.optionalKey(Schema.String),
          "3'": Schema.optionalKey(Schema.String),
        }).annotate({
          description:
            'An object with twelve numerical keys, each representing a month (`"1"` for January, `"2"` for February, etc.). The value is the times the critter is available during that month. If the critter is unavailable in a month, the value will be `"NA"`.',
          jsonSchemaExamples: [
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
    }).annotate({ description: 'When you can catch the fish in the Southern hemisphere.' }),
  ),
  tank_length: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The length of the tank when the fish is placed as a furniture item.',
      jsonSchemaExamples: [1],
    }),
  ),
  tank_width: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The width of the tank when the fish is placed as a furniture item.',
      jsonSchemaExamples: [1],
    }),
  ),
  total_catch: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The total number of fish the player has to have caught before this fish will start spawning.',
      jsonSchemaExamples: [100],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to the respective Nookipedia article.',
      jsonSchemaExamples: ['https://nookipedia.com/wiki/Cherry Salmon'],
    }),
  ),
})

export type NHFish = Schema.Schema.Type<typeof NHFishSchema>

export const NHFossilGroupSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A description of the fossil group.',
      jsonSchemaExamples: [
        'Ahem. Yes. The Spinosaurus was a very large, carnivorous dinosaur, roughly the size of a T. Rex. Unlike its more famous cousin, however, Spinosaurus seems to have spent a great deal of time in water. Similar to modern crocodiles, this creature lived on a diet of fish AND land-dwelling animals. Personally, I am simply relieved that it did not seek FLYING prey.',
      ],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the fossil group.',
      jsonSchemaExamples: ['Spinosaurus'],
    }),
  ),
  room: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: "The room where the fossil group can be found in the museum's fossil section.",
      jsonSchemaExamples: [2],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to the respective Nookipedia article.',
      jsonSchemaExamples: ['https://nookipedia.com/wiki/Spinosaurus'],
    }),
  ),
})

export type NHFossilGroup = Schema.Schema.Type<typeof NHFossilGroupSchema>

export const NHFossilGroupWithIndividualFossilsSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A description of the fossil group.',
      jsonSchemaExamples: [
        'Ahem. Yes. The Spinosaurus was a very large, carnivorous dinosaur, roughly the size of a T. Rex. Unlike its more famous cousin, however, Spinosaurus seems to have spent a great deal of time in water. Similar to modern crocodiles, this creature lived on a diet of fish AND land-dwelling animals. Personally, I am simply relieved that it did not seek FLYING prey.',
      ],
    }),
  ),
  fossils: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        colors: Schema.optionalKey(
          Schema.Array(
            Schema.Literals([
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
        fossil_group: Schema.optionalKey(Schema.String),
        hha_base: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        image_url: Schema.optionalKey(Schema.String),
        interactable: Schema.optionalKey(Schema.Boolean),
        length: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Spino Skull'] })),
        sell: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        url: Schema.optionalKey(Schema.String),
        width: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }),
    ).annotate({
      description:
        'An array of objects, each object representing a fossil that belongs to the given group.',
      jsonSchemaExamples: [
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
  matched: Schema.optionalKey(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The name of the fossil or fossil group that matched the given query.',
          jsonSchemaExamples: ['Spino Skull'],
        }),
      ),
      type: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'If the query given was a fossil group, `group` would be returned. Otherwise, `individual` is returned.',
          jsonSchemaExamples: ['individual'],
        }),
      ),
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the fossil group.',
      jsonSchemaExamples: ['Spinosaurus'],
    }),
  ),
  room: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: "The room where the fossil group can be found in the museum's fossil section.",
      jsonSchemaExamples: [2],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to the respective Nookipedia article.',
      jsonSchemaExamples: ['https://nookipedia.com/wiki/Spinosaurus'],
    }),
  ),
})

export type NHFossilGroupWithIndividualFossils = Schema.Schema.Type<
  typeof NHFossilGroupWithIndividualFossilsSchema
>

export const NHFossilGroupWithIndividualFossilsNoMatchedSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A description of the fossil group.',
      jsonSchemaExamples: [
        'Ahem. Yes. The Spinosaurus was a very large, carnivorous dinosaur, roughly the size of a T. Rex. Unlike its more famous cousin, however, Spinosaurus seems to have spent a great deal of time in water. Similar to modern crocodiles, this creature lived on a diet of fish AND land-dwelling animals. Personally, I am simply relieved that it did not seek FLYING prey.',
      ],
    }),
  ),
  fossils: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        colors: Schema.optionalKey(
          Schema.Array(
            Schema.Literals([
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
        fossil_group: Schema.optionalKey(Schema.String),
        hha_base: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        image_url: Schema.optionalKey(Schema.String),
        interactable: Schema.optionalKey(Schema.Boolean),
        length: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Spino Skull'] })),
        sell: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        url: Schema.optionalKey(Schema.String),
        width: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }),
    ).annotate({
      description:
        'An array of objects, each object representing a fossil that belongs to the given group.',
      jsonSchemaExamples: [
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
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the fossil group.',
      jsonSchemaExamples: ['Spinosaurus'],
    }),
  ),
  room: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: "The room where the fossil group can be found in the museum's fossil section.",
      jsonSchemaExamples: [2],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to the respective Nookipedia article.',
      jsonSchemaExamples: ['https://nookipedia.com/wiki/Spinosaurus'],
    }),
  ),
})

export type NHFossilGroupWithIndividualFossilsNoMatched = Schema.Schema.Type<
  typeof NHFossilGroupWithIndividualFossilsNoMatchedSchema
>

export const NHFurnitureSchema = Schema.Struct({
  availability: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        from: Schema.optionalKey(Schema.String),
        note: Schema.optionalKey(Schema.String),
      }),
    ).annotate({
      description:
        'Where the furniture may be obtained from (could be multiple sources). `from` is a brief description of the source; `note`, when provided, provides additional details.',
      jsonSchemaExamples: [[{ from: "Nook's Cranny (Upgraded)", note: '' }]],
    }),
  ),
  buy: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        currency: Schema.optionalKey(Schema.String),
        price: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }),
    ).annotate({
      description:
        'An array of prices, for when the item may be purchased with Bells, Nook Miles, etc..',
      jsonSchemaExamples: [[{ currency: 'Bells', price: 31000 }]],
    }),
  ),
  category: Schema.optionalKey(
    Schema.Literals(['Housewares', 'Miscellaneous', 'Wall-mounted']).annotate({
      description: "The category of item as shown in the player's inventory.",
      jsonSchemaExamples: ['Housewares'],
    }),
  ),
  custom_body_part: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the item has variations, this is the name of the furniture part that changes. For example, for many bamboo items, the custom body part is "Bamboo" as the bamboo color is able to be customized.',
      jsonSchemaExamples: [''],
    }),
  ),
  custom_kit_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The item that needs to be consumed to customize this item. The vast majority are "Customization Kit", but a small selection of items will require a different item, such as items in the Spooky Series requireing pumpkins.',
      jsonSchemaExamples: [''],
    }),
  ),
  custom_kits: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The number of `custom_kit_type`s (e.g. Customization Kits) that are needed to customize this item. Value is 0 if the item is not customizable.',
      jsonSchemaExamples: [0],
    }),
  ),
  custom_pattern_part: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the item\'s pattern can be customized, this is the name of the furniture part that can have a pattern applied to it. For example, for the Baby Chair, the custom pattern part is "Cushion" as the cushion on the chair may have a pattern applied.',
      jsonSchemaExamples: [''],
    }),
  ),
  customizable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not the item is customizable via a crafting table.',
      jsonSchemaExamples: [false],
    }),
  ),
  door_decor: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether this item may be placed on the exterior door of the player's house.",
      jsonSchemaExamples: [false],
    }),
  ),
  functions: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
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
    ).annotate({
      description:
        'A list of functionalities (if any) that the item has. For example, furniture that items can be placed on topof will have "Table" as a function..',
      jsonSchemaExamples: [['Dresser']],
    }),
  ),
  grid_length: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The number of lengthwise grid spaces this item takes up.',
      jsonSchemaExamples: [1],
    }),
  ),
  grid_width: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The number of widthwise grid spaces this item takes up.',
      jsonSchemaExamples: [2],
    }),
  ),
  height: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The height of the object. One in-game block is 10 units tall, while the player is 15.1324 units tall.',
      jsonSchemaExamples: [15.98677],
    }),
  ),
  hha_base: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "The base value that the item provides to a player's Happy Home Academy score when placed in their home.",
      jsonSchemaExamples: [251],
    }),
  ),
  hha_category: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The HHA category the item is a part of, if any. If the item does not have an HHA category, this will be an empty string.',
      jsonSchemaExamples: ['Dresser'],
    }),
  ),
  item_series: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [furniture series](https://nookipedia.com/wiki/Series_(furniture)) the item is a part of, if any. A series is a collection of furniture and interior items, all with the same theme. If the item is not part of a series, this will be an empty string.',
      jsonSchemaExamples: ['Antique'],
    }),
  ),
  item_set: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [furniture set](https://nookipedia.com/wiki/Set) the item is a part of, if any. A set is a smaller collection of related furniture items. If the item is not part of a set, this will be an empty string.',
      jsonSchemaExamples: [''],
    }),
  ),
  lucky: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether or not the item is lucky. Lucky items give a 777-point HHA bonus. Some items are only counted as lucky in certain seasons, as indicated by the `lucky_season` field.',
      jsonSchemaExamples: [false],
    }),
  ),
  lucky_season: Schema.optionalKey(
    Schema.Literals(['', 'All year', 'Spring', 'Summer', 'Autumn', 'Winter']).annotate({
      description:
        'The season in which the item is lucky (or "All year" if lucky throughout the entire year). Items that are not lucky will have this field as an empty string.',
      jsonSchemaExamples: [''],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the furniture.',
      jsonSchemaExamples: ['Antique Vanity'],
    }),
  ),
  notes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Any additional miscellaneous information about the item, such as a name change from a past update.',
      jsonSchemaExamples: [''],
    }),
  ),
  pattern_total: Schema.optionalKey(
    Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7, 8]).annotate({
      description:
        'The number of default patterns available to customize the item with, between 0 and 8. For items with customizable patterns, the player may also customize with patterns of their own.',
      jsonSchemaExamples: [0],
    }),
  ),
  sell: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: "The number of Bells the item can be sold to Nook's store for.",
      jsonSchemaExamples: [7750],
    }),
  ),
  tag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The tag of an item, if any, which denotes a specific use or relation to an event. Tags are determined by Nintendo. Examples include "Chair", "Musical Instrument", and "Mario". If the item does not have a tag, this will be an empty string.',
      jsonSchemaExamples: ['Dresser'],
    }),
  ),
  themes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of [themes](https://nookipedia.com/wiki/Theme_(furniture)) (if any) that the item belongs to.',
      jsonSchemaExamples: [['Living Room', 'Expensive']],
    }),
  ),
  unlocked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether the item is available through legitimate gameplay. Some items are added to the game files in an update, but aren't actually made available until a subsequent update unlocks them.",
      jsonSchemaExamples: [true],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to the respective Nookipedia article.',
      jsonSchemaExamples: ['https://nookipedia.com/wiki/Item:Antique_Vanity_(New_Horizons)'],
    }),
  ),
  variation_total: Schema.optionalKey(
    Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7, 8]).annotate({
      description: 'The number of variations, between 0 and 8.',
      jsonSchemaExamples: [3],
    }),
  ),
  variations: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        colors: Schema.optionalKey(
          Schema.Array(
            Schema.Literals([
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
        image_url: Schema.optionalKey(Schema.String),
        pattern: Schema.optionalKey(Schema.String),
        variation: Schema.optionalKey(Schema.String),
      }),
    ).annotate({
      description:
        'An array of objects, each object representing a variation of the furniture. Furniture that has no variations (only one version) will have a single variation object with the image URL and colors, but the `variation` or `pattern` fields will be empty strings. Furniture with multiple variations will have the `variation` and/or `pattern` fields defined depending on whether the furniture varies by body variety, pattern, or both.',
      jsonSchemaExamples: [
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
  version_added: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The version of *New Horizons* that the item was added. Items that were included at the game\'s launch have version "1.0.0".',
      jsonSchemaExamples: ['1.0.0'],
    }),
  ),
})

export type NHFurniture = Schema.Schema.Type<typeof NHFurnitureSchema>

export const NHIndividualFossilSchema = Schema.Struct({
  colors: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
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
    ).annotate({ jsonSchemaExamples: [['Brown']] }),
  ),
  fossil_group: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the group that the fossil belongs to.',
      jsonSchemaExamples: ['Spinosaurus'],
    }),
  ),
  hha_base: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "The base value that the item provides to a player's Happy Home Academy score when placed in their home.",
      jsonSchemaExamples: [87],
    }),
  ),
  image_url: Schema.optionalKey(
    Schema.String.annotate({
      description: "Image of the fossil's icon. dodo.ac is Nookipedia's CDN server.",
      jsonSchemaExamples: ['https://dodo.ac/np/images/7/7b/Spino_Skull_NH_Icon.png'],
    }),
  ),
  interactable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not the item can be interacted with.',
      jsonSchemaExamples: [false],
    }),
  ),
  length: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The length of the fossil.',
      jsonSchemaExamples: [2],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the fossil.',
      jsonSchemaExamples: ['Spino Skull'],
    }),
  ),
  sell: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: "The number of bells the item can be sold to Nook's store for.",
      jsonSchemaExamples: [4000],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to the respective Nookipedia article.',
      jsonSchemaExamples: ['https://nookipedia.com/wiki/Spinosaurus'],
    }),
  ),
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The width of the fossil.',
      jsonSchemaExamples: [2],
    }),
  ),
})

export type NHIndividualFossil = Schema.Schema.Type<typeof NHIndividualFossilSchema>

export const NHInteriorSchema = Schema.Struct({
  availability: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        from: Schema.optionalKey(Schema.String),
        note: Schema.optionalKey(Schema.String),
      }),
    ).annotate({
      description:
        'Where the clothing may be obtained from (could be multiple sources). `from` is a brief description of the source; `note`, when provided, provides additional details.',
      jsonSchemaExamples: [[{ from: "Nook's", note: '' }]],
    }),
  ),
  buy: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        currency: Schema.optionalKey(Schema.String),
        price: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }),
    ).annotate({
      description:
        'An array of prices, for when the interior may be purchased with Bells, Nook Miles, etc..',
      jsonSchemaExamples: [[{ currency: 'Bells', price: 1560 }]],
    }),
  ),
  category: Schema.optionalKey(
    Schema.Literals(['Floors', 'Wallpaper', 'Rugs']).annotate({
      description: "The category of item as shown in the player's inventory.",
      jsonSchemaExamples: ['Wallpaper'],
    }),
  ),
  colors: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: '(WIP)', jsonSchemaExamples: [['White', 'Colorful']] }),
  ),
  grid_length: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The number of lengthwise grid spaces this item takes up.',
      jsonSchemaExamples: [1],
    }),
  ),
  grid_width: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The number of widthwise grid spaces this item takes up.',
      jsonSchemaExamples: [2],
    }),
  ),
  hha_base: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "The base value that the item provides to a player's Happy Home Academy score when placed in their home.",
      jsonSchemaExamples: [0],
    }),
  ),
  hha_category: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The HHA category the item is a part of, if any. If the item does not have an HHA category, this will be an empty string.',
      jsonSchemaExamples: ['Dresser'],
    }),
  ),
  image_url: Schema.optionalKey(
    Schema.String.annotate({
      description: "Image of the interior. dodo.ac is Nookipedia's CDN server.",
      jsonSchemaExamples: ['https://dodo.ac/np/images/2/2d/Abstract_Wall_NH_Icon.png'],
    }),
  ),
  item_series: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [furniture series](https://nookipedia.com/wiki/Series_(furniture)) the item is a part of, if any. A series is a collection of furniture and interior items, all with the same theme. If the item is not part of a series, this will be an empty string.',
      jsonSchemaExamples: [''],
    }),
  ),
  item_set: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [furniture set](https://nookipedia.com/wiki/Set) the item is a part of, if any. A set is a smaller collection of related furniture items. If the item is not part of a set, this will be an empty string.',
      jsonSchemaExamples: [''],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the interior.',
      jsonSchemaExamples: ['Abstract Wall'],
    }),
  ),
  notes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Any additional miscellaneous information about the item, such as a name change from a past update.',
      jsonSchemaExamples: [''],
    }),
  ),
  sell: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: "The number of Bells the interior can be sold to Nook's store for.",
      jsonSchemaExamples: [200],
    }),
  ),
  tag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The tag of an item, if any, which denotes a specific use or relation to an event. Tags are determined by Nintendo. Examples include "Chair", "Musical Instrument", and "Mario". If the item does not have a tag, this will be an empty string.',
      jsonSchemaExamples: ['Dresser'],
    }),
  ),
  themes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of [themes](https://nookipedia.com/wiki/Theme_(furniture)) (if any) that the item belongs to.',
      jsonSchemaExamples: [['Shop', 'Facility']],
    }),
  ),
  unlocked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether the item is available through legitimate gameplay. Some items are added to the game files in an update, but aren't actually made available until a subsequent update unlocks them.",
      jsonSchemaExamples: [true],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to the respective Nookipedia article.',
      jsonSchemaExamples: ['https://nookipedia.com/wiki/Item:Abstract_Wall_(New_Horizons)'],
    }),
  ),
  version_added: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The version of *New Horizons* that the item was added. Items that were included at the game\'s launch have version "1.0.0".',
      jsonSchemaExamples: ['1.0.0'],
    }),
  ),
})

export type NHInterior = Schema.Schema.Type<typeof NHInteriorSchema>

export const NHItemSchema = Schema.Struct({
  availability: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        from: Schema.optionalKey(Schema.String),
        note: Schema.optionalKey(Schema.String),
      }),
    ).annotate({
      description:
        'Where the clothing may be obtained from (could be multiple sources). `from` is a brief description of the source; `note`, when provided, provides additional details.',
      jsonSchemaExamples: [[{ from: "Nook's", note: '' }]],
    }),
  ),
  buy: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        currency: Schema.optionalKey(Schema.String),
        price: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }),
    ).annotate({
      description:
        'An array of prices, for when the interior may be purchased with Bells, Nook Miles, etc..',
      jsonSchemaExamples: [[{ currency: 'Bells', price: 280 }]],
    }),
  ),
  edible: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the item is edible or not.',
      jsonSchemaExamples: [false],
    }),
  ),
  hha_base: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "The base value that the item provides to a player's Happy Home Academy score when placed in their home.",
      jsonSchemaExamples: [0],
    }),
  ),
  image_url: Schema.optionalKey(
    Schema.String.annotate({
      description: "Image of the interior. dodo.ac is Nookipedia's CDN server.",
      jsonSchemaExamples: ['https://dodo.ac/np/images/9/9f/Acorn_NH_Icon.png'],
    }),
  ),
  is_fence: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not the item is a fence or not.',
      jsonSchemaExamples: [false],
    }),
  ),
  material_name_sort: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '(WIP)', jsonSchemaExamples: [0] }),
  ),
  material_seasonality: Schema.optionalKey(
    Schema.String.annotate({ description: '(WIP)', jsonSchemaExamples: ['Autumn'] }),
  ),
  material_seasonality_sort: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '(WIP)', jsonSchemaExamples: [3] }),
  ),
  material_sort: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '(WIP)', jsonSchemaExamples: [3] }),
  ),
  material_type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: '(WIP)', jsonSchemaExamples: ['Tree'] }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the item.', jsonSchemaExamples: ['Acorn'] }),
  ),
  notes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Any additional miscellaneous information about the item, such as a name change from a past update.',
      jsonSchemaExamples: [''],
    }),
  ),
  plant_type: Schema.optionalKey(
    Schema.Literals(['', 'Pumpkin', 'Flower', 'Bush', 'Tree']).annotate({
      description: '(WIP)',
      jsonSchemaExamples: [''],
    }),
  ),
  sell: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: "The number of bells the item can be sold to Nook's store for.",
      jsonSchemaExamples: [200],
    }),
  ),
  stack: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'How much the item can stack up to in a single inventory slot.',
      jsonSchemaExamples: [30],
    }),
  ),
  unlocked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether the item is available through legitimate gameplay. Some items are added to the game files in an update, but aren't actually made available until a subsequent update unlocks them.",
      jsonSchemaExamples: [true],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to the respective Nookipedia article.',
      jsonSchemaExamples: ['https://nookipedia.com/wiki/Item:Acorn_(New_Horizons)'],
    }),
  ),
  version_added: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The version of *New Horizons* that the item was added. Items that were included at the game\'s launch have version "1.0.0".',
      jsonSchemaExamples: ['1.0.0'],
    }),
  ),
})

export type NHItem = Schema.Schema.Type<typeof NHItemSchema>

export const NHPhotoSchema = Schema.Struct({
  availability: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        from: Schema.optionalKey(Schema.String),
        note: Schema.optionalKey(Schema.String),
      }),
    ).annotate({
      description:
        'Where the photo may be obtained from (could be multiple sources). `from` is a brief description of the source; `note`, when provided, provides additional details.',
      jsonSchemaExamples: [[{ from: 'Friendship', note: '' }]],
    }),
  ),
  buy: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        currency: Schema.optionalKey(Schema.String),
        price: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }),
    ).annotate({
      description:
        'An array of prices, for when the item may be purchased with Bells, Nook Miles, etc..',
      jsonSchemaExamples: [[]],
    }),
  ),
  category: Schema.optionalKey(
    Schema.Literals(['Photos', 'Posters']).annotate({
      description: "The category of item as shown in the player's inventory.",
      jsonSchemaExamples: ['Accessories'],
    }),
  ),
  custom_body_part: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the item has variations, this is the name of the furniture part that changes. For example, for many bamboo items, the custom body part is "Bamboo" as the bamboo color is able to be customized.',
      jsonSchemaExamples: ['Frame'],
    }),
  ),
  custom_kits: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The number of `custom_kit_type`s (e.g. Customization Kits) that are needed to customize this item. Value is 0 if the item is not customizable.',
      jsonSchemaExamples: [1],
    }),
  ),
  customizable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not the item is customizable via a crafting table.',
      jsonSchemaExamples: [false],
    }),
  ),
  grid_length: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The number of lengthwise grid spaces this item takes up.',
      jsonSchemaExamples: [1],
    }),
  ),
  grid_width: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The number of widthwise grid spaces this item takes up.',
      jsonSchemaExamples: [2],
    }),
  ),
  interactable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether or not the item can be interacted with. This field is true for all photos and false for all posters.',
      jsonSchemaExamples: [true],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the photo.',
      jsonSchemaExamples: ["Admiral's Photo"],
    }),
  ),
  sell: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of Bells the photo can be sold to the store for.',
      jsonSchemaExamples: [10],
    }),
  ),
  unlocked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether the item is available through legitimate gameplay. Some items are added to the game files in an update, but aren't actually made available until a subsequent update unlocks them.",
      jsonSchemaExamples: [true],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to the respective Nookipedia article.',
      jsonSchemaExamples: ["https://nookipedia.com/wiki/Item:Admiral's_Photo_(New_Horizons)"],
    }),
  ),
  variations: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        colors: Schema.optionalKey(
          Schema.Array(
            Schema.Literals([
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
        image_url: Schema.optionalKey(Schema.String),
        variation: Schema.optionalKey(Schema.String),
      }),
    ).annotate({
      description:
        'An array of objects, each object representing a variation of the photo or poster. Items that has no variations (only one version) will have a single variation object with the image URL and colors, but the `variation` field will be empty. Items with multiple variations will have the `variation` fields defined with the name of each variation.',
      jsonSchemaExamples: [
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
            image_url: 'https://dodo.ac/np/images/9/9a/Admiral%27s_Photo_%28Pastel%29_NH_Icon.png',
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
            image_url: 'https://dodo.ac/np/images/e/ed/Admiral%27s_Photo_%28Silver%29_NH_Icon.png',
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
  version_added: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The version of *New Horizons* that the item was added. Items that were included at the game\'s launch have version "1.0.0".',
      jsonSchemaExamples: ['1.0.0'],
    }),
  ),
})

export type NHPhoto = Schema.Schema.Type<typeof NHPhotoSchema>

export const NHRecipeSchema = Schema.Struct({
  availability: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        from: Schema.optionalKey(Schema.String),
        note: Schema.optionalKey(Schema.String),
      }),
    ).annotate({
      description:
        'Where the recipe may be obtained from. `from` is a brief description of the source; `note`, when provided, provides additional details.',
      jsonSchemaExamples: [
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
  buy: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        currency: Schema.optionalKey(Schema.String),
        price: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }),
    ).annotate({
      description:
        'An array of prices, for when the recipe may be purchased with Bells, Nook Miles, etc. The majority of recipes cannot be bought (in which case this array will be empty).',
      jsonSchemaExamples: [[{ currency: 'Bells', price: 280 }]],
    }),
  ),
  image_url: Schema.optionalKey(
    Schema.String.annotate({
      description: "Image of the item the recipe crafts. dodo.ac is Nookipedia's CDN server.",
      jsonSchemaExamples: ['https://dodo.ac/np/images/a/ac/Flimsy_Axe_NH_DIY_Icon.png'],
    }),
  ),
  materials: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        name: Schema.optionalKey(Schema.String),
      }),
    ).annotate({
      description: 'The list of materials required to craft the item.',
      jsonSchemaExamples: [
        [
          { count: 5, name: 'Tree Branch' },
          { count: 1, name: 'Stone' },
        ],
      ],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the recipe.',
      jsonSchemaExamples: ['Flimsy Axe'],
    }),
  ),
  recipes_to_unlock: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'How many recipes the player has to have learned to unlock this one.',
      jsonSchemaExamples: [0],
    }),
  ),
  sell: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: "The number of Bells the sea creature can be sold to Nook's store for.",
      jsonSchemaExamples: [200],
    }),
  ),
  serial_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The unique in-game ID of the recipe.',
      jsonSchemaExamples: [100],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to the respective Nookipedia article.',
      jsonSchemaExamples: ['https://nookipedia.com/wiki/Item:Flimsy_Axe_(New_Horizons)'],
    }),
  ),
})

export type NHRecipe = Schema.Schema.Type<typeof NHRecipeSchema>

export const NHSeaCreatureSchema = Schema.Struct({
  catchphrases: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'An array of possible catchphrases the player says after catching the sea creature. Most critters have just one, but some can have multiple.',
      jsonSchemaExamples: [['I got an octopus! It can give four hugs at once!']],
    }),
  ),
  image_url: Schema.optionalKey(
    Schema.String.annotate({
      description: "Image of the sea creature. dodo.ac is Nookipedia's CDN server.",
      jsonSchemaExamples: ['https://dodo.ac/np/images/5/58/Octopus_NH_Icon.png'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the sea creature.',
      jsonSchemaExamples: ['Octopus'],
    }),
  ),
  north: Schema.optionalKey(
    Schema.Struct({
      availability_array: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            months: Schema.optionalKey(Schema.String),
            time: Schema.optionalKey(Schema.String),
          }),
        ).annotate({
          description:
            'An array of objects, each object holding a months string and the time the critter is availabile during the specified month(s) in the northern hemisphere. Most critters will have just one object. A small number of critters have variable time availability in which case this array will have multiple objects.',
          jsonSchemaExamples: [[{ months: 'All year', time: 'All day' }]],
        }),
      ),
      months: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The months the sea creature is available for in the Northern hemisphere. If all year, value will be `"All year"`.',
          jsonSchemaExamples: ['Jul – Sep'],
        }),
      ),
      months_array: Schema.optionalKey(
        Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
          description:
            'An array of integers representing the months the sea creature is available in the Northern hemisphere.',
          jsonSchemaExamples: [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]],
        }),
      ),
      times_by_month: Schema.optionalKey(
        Schema.Struct({
          '1': Schema.optionalKey(Schema.String),
          '2': Schema.optionalKey(Schema.String),
          '3': Schema.optionalKey(Schema.String),
          '4': Schema.optionalKey(Schema.String),
          '5': Schema.optionalKey(Schema.String),
          '6': Schema.optionalKey(Schema.String),
          '7': Schema.optionalKey(Schema.String),
          '8': Schema.optionalKey(Schema.String),
          '9': Schema.optionalKey(Schema.String),
          '10': Schema.optionalKey(Schema.String),
          '11': Schema.optionalKey(Schema.String),
          '12': Schema.optionalKey(Schema.String),
        }).annotate({
          description:
            'An object with twelve numerical keys, each representing a month (`"1"` for January, `"2"` for February, etc.). The value is the times the critter is available during that month. If the critter is unavailable in a month, the value will be `"NA"`.',
          jsonSchemaExamples: [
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
    }).annotate({ description: 'When you can catch the sea creature in the Northern hemisphere.' }),
  ),
  number: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'In-game sea creature number, marking position in the Critterpedia.',
      jsonSchemaExamples: [20],
    }),
  ),
  rarity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'How rare the sea creature is. Note that this field is currently empty for most sea creatures as we do not yet know how exactly sea creature rarities are calculated in the game code.',
      jsonSchemaExamples: ['Uncommon'],
    }),
  ),
  render_url: Schema.optionalKey(
    Schema.String.annotate({
      description: "Render of the sea creature. dodo.ac is Nookipedia's CDN server.",
      jsonSchemaExamples: ['https://dodo.ac/np/images/2/27/Octopus_NH.png'],
    }),
  ),
  sell_nook: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: "The number of Bells the sea creature can be sold to Nook's store for.",
      jsonSchemaExamples: [160],
    }),
  ),
  shadow_movement: Schema.optionalKey(
    Schema.Literals(['Stationary', 'Very slow', 'Slow', 'Medium', 'Fast', 'Very fast']).annotate({
      description: 'Short descriptor of where the sea creature can be found.',
      jsonSchemaExamples: ['Slow'],
    }),
  ),
  shadow_size: Schema.optionalKey(
    Schema.Literals(['X-Small', 'Small', 'Medium', 'Large', 'X-Large']).annotate({
      description: 'Short descriptor of where the sea creature can be found.',
      jsonSchemaExamples: ['Medium'],
    }),
  ),
  south: Schema.optionalKey(
    Schema.Struct({
      availability_array: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            months: Schema.optionalKey(Schema.String),
            time: Schema.optionalKey(Schema.String),
          }),
        ).annotate({
          description:
            'An array of objects, each object holding a months string and the time the critter is availabile during the specified month(s) in the southern hemisphere. Most critters will have just one object. A small number of critters have variable time availability in which case this array will have multiple objects.',
          jsonSchemaExamples: [[{ months: 'All year', time: 'All day' }]],
        }),
      ),
      months: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The months the sea creature is available for in the Southern hemisphere. If all year, value will be `"All year"`.',
          jsonSchemaExamples: ['Jan – Mar'],
        }),
      ),
      months_array: Schema.optionalKey(
        Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
          description:
            'An array of integers representing the months the sea creature is available in the Southern hemisphere.',
          jsonSchemaExamples: [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]],
        }),
      ),
      times_by_month: Schema.optionalKey(
        Schema.Struct({
          '1': Schema.optionalKey(Schema.String),
          '2': Schema.optionalKey(Schema.String),
          '3': Schema.optionalKey(Schema.String),
          '4': Schema.optionalKey(Schema.String),
          '5': Schema.optionalKey(Schema.String),
          '6': Schema.optionalKey(Schema.String),
          '7': Schema.optionalKey(Schema.String),
          '8': Schema.optionalKey(Schema.String),
          '9': Schema.optionalKey(Schema.String),
          '10': Schema.optionalKey(Schema.String),
          '11': Schema.optionalKey(Schema.String),
          '12': Schema.optionalKey(Schema.String),
        }).annotate({
          description:
            'An object with twelve numerical keys, each representing a month (`"1"` for January, `"2"` for February, etc.). The value is the times the critter is available during that month. If the critter is unavailable in a month, the value will be `"NA"`.',
          jsonSchemaExamples: [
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
    }).annotate({ description: 'When you can catch the sea creature in the Southern hemisphere.' }),
  ),
  tank_length: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      Schema.isMultipleOf(0.1),
    ).annotate({
      description: 'The length of the tank when the sea creature is placed as a furniture item.',
      jsonSchemaExamples: [1],
    }),
  ),
  tank_width: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      Schema.isMultipleOf(0.1),
    ).annotate({
      description: 'The width of the tank when the sea creature is placed as a furniture item.',
      jsonSchemaExamples: [1],
    }),
  ),
  total_catch: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The total number of sea creatures the player has to have caught before this sea creature will start spawning.',
      jsonSchemaExamples: [0],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to the respective Nookipedia article.',
      jsonSchemaExamples: ['https://nookipedia.com/wiki/Octopus_(fish)'],
    }),
  ),
})

export type NHSeaCreature = Schema.Schema.Type<typeof NHSeaCreatureSchema>

export const NHToolSchema = Schema.Struct({
  availability: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        from: Schema.optionalKey(Schema.String),
        note: Schema.optionalKey(Schema.String),
      }),
    ).annotate({
      description:
        'Where the tool may be obtained from (could be multiple sources). `from` is a brief description of the source; `note`, when provided, provides additional details.',
      jsonSchemaExamples: [
        [
          { from: "Nook's Cranny", note: '' },
          { from: 'Crafting', note: '' },
        ],
      ],
    }),
  ),
  buy: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        currency: Schema.optionalKey(Schema.String),
        price: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }),
    ).annotate({
      description:
        'An array of prices, for when the item may be purchased with Bells, Nook Miles, etc..',
      jsonSchemaExamples: [[{ price: 2550 }, { currency: 'Bells' }]],
    }),
  ),
  custom_body_part: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the item has variations, this is the name of the furniture part that changes. For example, for many bamboo items, the custom body part is "Bamboo" as the bamboo color is able to be customized.',
      jsonSchemaExamples: [''],
    }),
  ),
  custom_kits: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The number of `custom_kit_type`s (e.g. Customization Kits) that are needed to customize this item. Value is 0 if the item is not customizable.',
      jsonSchemaExamples: [0],
    }),
  ),
  customizable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not the item is customizable via a crafting table.',
      jsonSchemaExamples: [false],
    }),
  ),
  hha_base: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "The base value that the item provides to a player's Happy Home Academy score when placed in their home.",
      jsonSchemaExamples: [0],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the tool.', jsonSchemaExamples: ['Axe'] }),
  ),
  notes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Any additional miscellaneous information about the item, such as a name change from a past update.',
      jsonSchemaExamples: [''],
    }),
  ),
  sell: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of bells the tool can be sold to the store for.',
      jsonSchemaExamples: [625],
    }),
  ),
  unlocked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether the item is available through legitimate gameplay. Some items are added to the game files in an update, but aren't actually made available until a subsequent update unlocks them.",
      jsonSchemaExamples: [true],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link the the respective Nookipedia article.',
      jsonSchemaExamples: ['https://nookipedia.com/wiki/Item:Axe_(New_Horizons)'],
    }),
  ),
  uses: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'How many times the tool can be used before breaking.',
      jsonSchemaExamples: [100],
    }),
  ),
  variations: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        image_url: Schema.optionalKey(Schema.String),
        variation: Schema.optionalKey(Schema.String),
      }),
    ).annotate({
      description:
        'An array of objects, each object representing a variation of the tool. Tools that has no variations (only one version) will have a single variation object with the image URL and colors, but the `variation` field will be empty. Tools with multiple variations will have the `variation` fields defined with the name of each variation.',
      jsonSchemaExamples: [
        [{ image_url: 'https://dodo.ac/np/images/f/fa/Axe_NH_Icon.png', variation: '' }],
      ],
    }),
  ),
  version_added: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The version of *New Horizons* that the item was added. Items that were included at the game\'s launch have version "1.0.0".',
      jsonSchemaExamples: ['1.0.0'],
    }),
  ),
})

export type NHTool = Schema.Schema.Type<typeof NHToolSchema>

export const VillagerSchema = Schema.Struct({
  alt_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A previous name for the villager. A very small number of villagers changed names between earlier games, such as Sally being known as Hazel in the original game.',
      jsonSchemaExamples: [''],
    }),
  ),
  appearances: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['DNM', 'AC', 'E_PLUS', 'WW', 'CF', 'NL', 'WA', 'NH', 'FILM', 'HHD', 'PC']),
    ).annotate({
      description:
        'List of official media the villager appeared in. `DNM` is *Doubutsu no Mori* for the Nintendo 64 (Japan-exclusive); `AC` is *Animal Crossing* for GameCube; `E_PLUS` is *Doubutsu no Mori e+* for GameCube (expanded port of AC, Japan-exclusive); `WW` is *Wild World* for the DS; `CF` is *City Folk* for Wii; `NL` is *New Leaf* for 3DS; `WA` is *Welcome amiibo*, the *New Leaf* expansion; `NH` is *New Horizons* for Switch; `FILM` is the *Doubutsu no Mori* Japan-exclusive film; `HHD` is *Happy Home Designer* for the Wii; and `PC` is *Pocket Camp* for mobile.',
      jsonSchemaExamples: [['DNM', 'AC', 'E_PLUS', 'WW', 'CF', 'NL', 'WA', 'NH', 'HHD', 'PC']],
    }),
  ),
  birthday_day: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Birthday day of the villager. Note that villager birthdays were not introduced until *Wild World*. For villagers who didn't appear in *Wild World* or any later games, this field will be an empty string.",
      jsonSchemaExamples: ['13'],
    }),
  ),
  birthday_month: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Birthday month of the villager. Note that villager birthdays were not introduced until *Wild World*. For villagers who didn't appear in *Wild World* or any later games, this field will be an empty string.",
      jsonSchemaExamples: ['February'],
    }),
  ),
  clothing: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The villager's default clothing. This will be the clothing from the latest game (i.e. if the villager had varying phrases between *Wild World* and *New Horizons*, this will be the *New Horizons* clothing).",
      jsonSchemaExamples: ['Simple Parka'],
    }),
  ),
  debut: Schema.optionalKey(
    Schema.Literals([
      'DNM',
      'AC',
      'E_PLUS',
      'WW',
      'CF',
      'NL',
      'WA',
      'NH',
      'FILM',
      'HHD',
      'PC',
    ]).annotate({
      description:
        'The first *Animal Crossing* game the villager appeared in. `DNM` is *Doubutsu no Mori* for the Nintendo 64 (Japan-exclusive); `AC` is *Animal Crossing* for GameCube; `E_PLUS` is *Doubutsu no Mori e+* for GameCube (expanded port of AC, Japan-exclusive); `WW` is *Wild World* for the DS; `CF` is *City Folk* for Wii; `NL` is *New Leaf* for 3DS; `WA` is *Welcome amiibo*, the *New Leaf* expansion; `NH` is *New Horizons* for Switch; `FILM` is the *Doubutsu no Mori* Japan-exclusive film; `HHD` is *Happy Home Designer* for the Wii; and `PC` is *Pocket Camp* for mobile.',
      jsonSchemaExamples: ['DNM'],
    }),
  ),
  gender: Schema.optionalKey(
    Schema.Literals(['Male', 'Female']).annotate({
      description: 'Gender of the villager. In *Animal Crossing*, only male and female are used.',
      jsonSchemaExamples: ['Male'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The game's internal identifier for the villager. Not all villagers have IDs; villagers who appeared in any game including or after *Wild World* have a consistent ID between games.",
      jsonSchemaExamples: ['flg01'],
    }),
  ),
  image_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Image of the villager from the latest game the villager appeared in. dodo.ac is Nookipedia's CDN server.",
      jsonSchemaExamples: ['https://dodo.ac/np/images/9/94/Ribbot_NH.png'],
    }),
  ),
  islander: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the villager was an island in *Animal Crossing* for GameCube. Only a small number of villagers (36) were islanders.',
      jsonSchemaExamples: [false],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the villager.',
      jsonSchemaExamples: ['Ribbot'],
    }),
  ),
  nh_details: Schema.optionalKey(
    Schema.Struct({
      catchphrase: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The default phrase a villager will use when speaking to the player.',
          jsonSchemaExamples: ['zzrrbbit'],
        }),
      ),
      clothing: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The default clothing that the villager wears.',
          jsonSchemaExamples: ['Simple Parka'],
        }),
      ),
      clothing_variation: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The variation of the clothing (usually a color).',
          jsonSchemaExamples: ['Light Blue'],
        }),
      ),
      fav_colors: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            "The villager's favorite colors (giving the villager a gift with one of their favorite colors increases friendship points).",
          jsonSchemaExamples: [['Blue', 'Aqua']],
        }),
      ),
      fav_styles: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: "The villager's favorite clothing styles.",
          jsonSchemaExamples: [['Simple', 'Active']],
        }),
      ),
      hobby: Schema.optionalKey(
        Schema.Literals(['Education', 'Fashion', 'Fitness', 'Music', 'Nature', 'Play']).annotate({
          description:
            "The villager's primary hobby, which determines most of the activities they will do around the island (e.g. education villagers will frequently read books and visit the museum). Learn more at https://nookipedia.com/wiki/Hobbies",
          jsonSchemaExamples: ['Fitness'],
        }),
      ),
      house_exterior_url: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "A rendered model of the villager's house exterior. Note that this is not an official Nintendo asset, but a render based of the in-game model.",
          jsonSchemaExamples: ['https://dodo.ac/np/images/4/42/House_of_Ribbot_NH_Model.png'],
        }),
      ),
      house_flooring: Schema.optionalKey(
        Schema.String.annotate({
          description: "The flooring in the villager's house.",
          jsonSchemaExamples: ['Future-Tech Flooring'],
        }),
      ),
      house_interior_url: Schema.optionalKey(
        Schema.String.annotate({
          description: "A screenshot of the villager's house interior.",
          jsonSchemaExamples: ['https://dodo.ac/np/images/8/86/House_of_Ribbot_NH.png'],
        }),
      ),
      house_music: Schema.optionalKey(
        Schema.String.annotate({
          description: "The music in the villager's house.",
          jsonSchemaExamples: ['K.K. Technopop'],
        }),
      ),
      house_music_note: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Any notes about the villager\'s music. If populated, this is usually "Does not contain a stereo initially", meaning that the villager\'s house will not play music unless provided with a stereo.',
          jsonSchemaExamples: [''],
        }),
      ),
      house_wallpaper: Schema.optionalKey(
        Schema.String.annotate({
          description: "The wallpaper in the villager's house.",
          jsonSchemaExamples: ['Circuit-Board Wall'],
        }),
      ),
      icon_url: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The villager's icon of their head. See https://nookipedia.com/wiki/Category:New_Horizons_character_icons for full list.",
          jsonSchemaExamples: ['https://dodo.ac/np/images/8/87/Ribbot_NH_Villager_Icon.png'],
        }),
      ),
      image_url: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Image of the villager from *New Horizons*.',
          jsonSchemaExamples: ['https://dodo.ac/np/images/9/94/Ribbot_NH.png'],
        }),
      ),
      photo_url: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The villager's photo, received by the player after attaining a certain friendship level. See https://nookipedia.com/wiki/Category:New_Horizons_pictures for full list.",
          jsonSchemaExamples: ['https://dodo.ac/np/images/0/03/RibbotPicACNH.png'],
        }),
      ),
      quote: Schema.optionalKey(
        Schema.String.annotate({
          description: "The villager's quote, as found on the back of their in-game photo.",
          jsonSchemaExamples: ['Never rest, never rust.'],
        }),
      ),
      'sub-personality': Schema.optionalKey(
        Schema.Literals(['A', 'B']).annotate({
          description:
            'Each personality in *New Horizons* has two sub-personalities, currently referred to as just A and B. The effect of a sub-personality is currently unknown.',
          jsonSchemaExamples: ['B'],
        }),
      ),
    }).annotate({
      description:
        'An object that holds villager data specific to *New Horizons*. If the villager does not appear in *New Horizons*, this field will be set to null.',
    }),
  ),
  personality: Schema.optionalKey(
    Schema.Literals([
      'Cranky',
      'Jock',
      'Lazy',
      'Normal',
      'Peppy',
      'Sisterly',
      'Smug',
      'Snooty',
    ]).annotate({
      description:
        "The villager's personality. Note that there are no official in-game personality names; these are names that are commonly used by the community. In the case of 'sisterly', other common names include 'big sis' and 'uchi'.",
      jsonSchemaExamples: ['Jock'],
    }),
  ),
  phrase: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The villager's default phrase they use throughout conversation. This will be the phrase from the latest game (i.e. if the villager had varying phrases between *Wild World* and *New Horizons*, this will be the *New Horizons* quote).",
      jsonSchemaExamples: ['zzrrbbit'],
    }),
  ),
  prev_phrases: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Any phrases used in previous *Animal Crossing* installations. May be empty.',
      jsonSchemaExamples: [['toady']],
    }),
  ),
  quote: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The villager's quote as it appears on the back of their in-game portrait item. This will be the quote from the latest game (i.e. if the villager had varying quotes between *Wild World* and *New Horizons*, this will be the *New Horizons* quote). For villagers from older games that do not have a quote, this field will be an empty string.",
      jsonSchemaExamples: ['Never rest, never rust.'],
    }),
  ),
  sign: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description: "The villager's astrological star sign.",
      jsonSchemaExamples: ['Aquarius'],
    }),
  ),
  species: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: "The villager's species.", jsonSchemaExamples: ['Frog'] }),
  ),
  text_color: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The HTML color code of the text of the villager's name badge that appears above their dialogue box when spoken to in-game. Note that to date, only *New Horizons* villagers have this field populated.",
      jsonSchemaExamples: ['5e5e5e'],
    }),
  ),
  title_color: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The HTML color code of the background of the villager's name badge that appears above their dialogue box when spoken to in-game. Note that to date, only *New Horizons* villagers have this field populated. This field may be useful for styling, such as the accent color for a Discord embed.",
      jsonSchemaExamples: ['bfbfbf'],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to the respective Nookipedia article.',
      jsonSchemaExamples: ['https://nookipedia.com/wiki/Ribbot'],
    }),
  ),
})

export type Villager = Schema.Schema.Type<typeof VillagerSchema>

export const getNhArtHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      hasfake: Schema.optionalKey(Schema.String),
      excludedetails: Schema.optionalKey(Schema.String),
      thumbsize: Schema.optionalKey(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-key': Schema.String.check(Schema.isUUID()),
      'accept-version': Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(NHArtworkSchema)),
})

export const getNhArtArtworkHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ artwork: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      thumbsize: Schema.optionalKey(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-key': Schema.String.check(Schema.isUUID()),
      'accept-version': Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(NHArtworkSchema),
})

export const getNhBugsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      month: Schema.optionalKey(Schema.String),
      excludedetails: Schema.optionalKey(Schema.String),
      thumbsize: Schema.optionalKey(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-key': Schema.String.check(Schema.isUUID()),
      'accept-version': Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(NHBugSchema)),
})

export const getNhBugsBugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bug: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      thumbsize: Schema.optionalKey(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-key': Schema.String.check(Schema.isUUID()),
      'accept-version': Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(NHBugSchema),
})

export const getNhClothingHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      category: Schema.optionalKey(
        Schema.Literals([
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
      ),
      color: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      style: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals(['Active', 'Cool', 'Cute', 'Elegant', 'Gorgeous', 'Simple']),
            ),
          ),
        ),
      ),
      labeltheme: Schema.optionalKey(
        Schema.Literals([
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
      excludedetails: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-key': Schema.String.check(Schema.isUUID()),
      'accept-version': Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(NHClothingSchema)),
})

export const getNhClothingClothingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ clothing: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      thumbsize: Schema.optionalKey(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-key': Schema.String.check(Schema.isUUID()),
      'accept-version': Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(NHClothingSchema),
})

export const getNhEventsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      date: Schema.optionalKey(Schema.String),
      year: Schema.optionalKey(Schema.String),
      month: Schema.optionalKey(Schema.String),
      day: Schema.optionalKey(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-key': Schema.String.check(Schema.isUUID()),
      'accept-version': Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(NHEventSchema)),
})

export const getNhFishHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      month: Schema.optionalKey(Schema.String),
      excludedetails: Schema.optionalKey(Schema.String),
      thumbsize: Schema.optionalKey(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-key': Schema.String.check(Schema.isUUID()),
      'accept-version': Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(NHFishSchema)),
})

export const getNhFishFishHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ fish: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      thumbsize: Schema.optionalKey(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-key': Schema.String.check(Schema.isUUID()),
      'accept-version': Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(NHFishSchema),
})

export const getNhFossilsAllHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      thumbsize: Schema.optionalKey(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-key': Schema.String.check(Schema.isUUID()),
      'accept-version': Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(NHFossilGroupWithIndividualFossilsNoMatchedSchema),
  ),
})

export const getNhFossilsAllFossilHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ fossil: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      thumbsize: Schema.optionalKey(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-key': Schema.String.check(Schema.isUUID()),
      'accept-version': Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(NHFossilGroupWithIndividualFossilsSchema),
})

export const getNhFossilsGroupsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      thumbsize: Schema.optionalKey(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-key': Schema.String.check(Schema.isUUID()),
      'accept-version': Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(NHFossilGroupSchema)),
})

export const getNhFossilsGroupsFossilGroupHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ fossil_group: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      thumbsize: Schema.optionalKey(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-key': Schema.String.check(Schema.isUUID()),
      'accept-version': Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(NHFossilGroupSchema),
})

export const getNhFossilsIndividualsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      thumbsize: Schema.optionalKey(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-key': Schema.String.check(Schema.isUUID()),
      'accept-version': Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(NHIndividualFossilSchema)),
})

export const getNhFossilsIndividualsFossilHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ fossil: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      thumbsize: Schema.optionalKey(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-key': Schema.String.check(Schema.isUUID()),
      'accept-version': Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(NHIndividualFossilSchema),
})

export const getNhFurnitureHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      category: Schema.optionalKey(
        Schema.Literals(['Housewares', 'Miscellaneous', 'Wall-mounted']),
      ),
      color: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      excludedetails: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-key': Schema.String.check(Schema.isUUID()),
      'accept-version': Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(NHFurnitureSchema)),
})

export const getNhFurnitureFurnitureHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ furniture: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      thumbsize: Schema.optionalKey(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-key': Schema.String.check(Schema.isUUID()),
      'accept-version': Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(NHFurnitureSchema),
})

export const getNhInteriorHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      color: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      excludedetails: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-key': Schema.String.check(Schema.isUUID()),
      'accept-version': Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(NHInteriorSchema)),
})

export const getNhInteriorItemHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ item: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      color: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      thumbsize: Schema.optionalKey(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-key': Schema.String.check(Schema.isUUID()),
      'accept-version': Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(NHInteriorSchema),
})

export const getNhItemsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ excludedetails: Schema.optionalKey(Schema.String) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-key': Schema.String.check(Schema.isUUID()),
      'accept-version': Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(NHItemSchema)),
})

export const getNhItemsItemHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ item: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      thumbsize: Schema.optionalKey(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-key': Schema.String.check(Schema.isUUID()),
      'accept-version': Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(NHItemSchema),
})

export const getNhPhotosHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ excludedetails: Schema.optionalKey(Schema.String) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-key': Schema.String.check(Schema.isUUID()),
      'accept-version': Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(NHPhotoSchema)),
})

export const getNhPhotosItemHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ item: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      thumbsize: Schema.optionalKey(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-key': Schema.String.check(Schema.isUUID()),
      'accept-version': Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(NHPhotoSchema),
})

export const getNhRecipesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      material: Schema.optionalKey(Schema.String),
      excludedetails: Schema.optionalKey(Schema.String),
      thumbsize: Schema.optionalKey(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-key': Schema.String.check(Schema.isUUID()),
      'accept-version': Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(NHRecipeSchema)),
})

export const getNhRecipesItemHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ item: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      thumbsize: Schema.optionalKey(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-key': Schema.String.check(Schema.isUUID()),
      'accept-version': Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(NHRecipeSchema),
})

export const getNhSeaHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      month: Schema.optionalKey(Schema.String),
      excludedetails: Schema.optionalKey(Schema.String),
      thumbsize: Schema.optionalKey(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-key': Schema.String.check(Schema.isUUID()),
      'accept-version': Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(NHSeaCreatureSchema)),
})

export const getNhSeaSeaCreatureHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sea_creature: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      thumbsize: Schema.optionalKey(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-key': Schema.String.check(Schema.isUUID()),
      'accept-version': Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(NHSeaCreatureSchema),
})

export const getNhToolsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ excludedetails: Schema.optionalKey(Schema.String) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-key': Schema.String.check(Schema.isUUID()),
      'accept-version': Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(NHToolSchema)),
})

export const getNhToolsToolHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tool: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      thumbsize: Schema.optionalKey(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-key': Schema.String.check(Schema.isUUID()),
      'accept-version': Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(NHToolSchema),
})

export const getVillagersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      species: Schema.optionalKey(
        Schema.Literals([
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
      ),
      personality: Schema.optionalKey(
        Schema.Literals([
          'lazy',
          'jock',
          'cranky',
          'smug',
          'normal',
          'peppy',
          'snooty',
          'sisterly',
        ]),
      ),
      game: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'DNM',
                'AC',
                'E_PLUS',
                'WW',
                'CF',
                'NL',
                'WA',
                'NH',
                'FILM',
                'HHD',
                'PC',
              ]),
            ),
          ),
        ),
      ),
      birthmonth: Schema.optionalKey(Schema.String),
      birthday: Schema.optionalKey(Schema.String),
      nhdetails: Schema.optionalKey(Schema.String),
      excludedetails: Schema.optionalKey(Schema.String),
      thumbsize: Schema.optionalKey(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-key': Schema.String.check(Schema.isUUID()),
      'accept-version': Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(VillagerSchema)),
})
