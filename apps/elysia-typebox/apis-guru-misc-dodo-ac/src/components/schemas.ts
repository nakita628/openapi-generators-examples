import { t } from 'elysia'

export const Error400Schema = t.Object(
  {
    details: t.Optional(
      t.String({
        example: 'Provided month filter jonuary was not recognized as a valid month.',
        description:
          'A more in-depth description of the issue, including parameters and/or error text when available.',
      }),
    ),
    title: t.Optional(
      t.String({
        example: 'Failed to identify the provided month filter.',
        description: 'A brief title describing the error.',
      }),
    ),
  },
  { description: 'Bad request (often an invalid input).' },
)

export const Error401Schema = t.Object(
  {
    details: t.Optional(
      t.String({
        example: 'UUID is either missing or invalid; or, unspecified server occured.',
        description:
          'A more in-depth description of the issue, including parameters and/or error text when available.',
      }),
    ),
    title: t.Optional(
      t.String({
        example: 'Failed to validate UUID.',
        description: 'A brief title describing the error.',
      }),
    ),
  },
  { description: 'Unauthorized.' },
)

export const Error404Schema = t.Object(
  {
    details: t.Optional(
      t.String({
        example: 'MediaWiki Cargo request succeeded by nothing was returned for the parameters: {}',
        description:
          'A more in-depth description of the issue, including parameters and/or error text when available.',
      }),
    ),
    title: t.Optional(
      t.String({
        example: 'No data was found for the given query.',
        description: 'A brief title describing the error.',
      }),
    ),
  },
  { description: 'Not found.' },
)

export const Error500Schema = t.Object(
  {
    details: t.Optional(
      t.String({
        example: 'Details unknown.',
        description:
          'A more in-depth description of the issue, including parameters and/or error text when available.',
      }),
    ),
    title: t.Optional(
      t.String({
        example: 'API experienced a fatal error.',
        description: 'A brief title describing the error.',
      }),
    ),
  },
  { description: 'Internal server error.' },
)

export const NHArtworkSchema = t.Object({
  art_name: t.Optional(
    t.String({
      example: 'Vitruvian Man',
      description: 'The name of the real-life analog to the artwork.',
    }),
  ),
  art_style: t.Optional(
    t.String({ example: 'Pen and ink on paper', description: 'The art style of the artwork.' }),
  ),
  authenticity: t.Optional(
    t.String({
      example:
        'If there is a coffee stain in the top right corner, it is fake. If there is no stain, it is genuine. The forgery has a key taped to the back of the canvas.',
      description: 'The description of the difference between real and fake, if there is one',
    }),
  ),
  author: t.Optional(
    t.String({
      example: 'Leonardo da Vinci',
      description: 'The author of the real-life analog to the artwork.',
    }),
  ),
  availability: t.Optional(
    t.String({
      example: "Jolly Redd's Treasure Trawler",
      description: 'The availability of the artwork.',
    }),
  ),
  buy: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 4980,
      description: 'The number of Bells the artwork may be purchased for.',
    }),
  ),
  description: t.Optional(
    t.String({
      example:
        'This drawing is based on the &quot;ideal&quot; human-body ratio, as stated in &quot;De architectura.&quot; &quot;De architectura&quot; was a treatise by Vitruvius, an architect from the early 1st century BCE.',
      description: 'The description of the artwork.',
    }),
  ),
  fake_image_url: t.Optional(
    t.String({
      example: 'https://dodo.ac/np/images/1/13/Academic_Painting_%28Forgery%29_NH_Icon.png',
      description: 'Image of the fake artwork, if it exists.',
    }),
  ),
  has_fake: t.Optional(
    t.Boolean({ example: true, description: 'Whether the artwork has a fake or not.' }),
  ),
  image_url: t.Optional(
    t.String({
      example: 'https://dodo.ac/np/images/e/e8/Academic_Painting_NH_Icon.png',
      description: "Image of the real artwork. dodo.ac is Nookipedia's CDN server.",
    }),
  ),
  length: t.Optional(
    t.Number({ format: 'float', example: 1, description: 'The length of the artwork.' }),
  ),
  name: t.Optional(t.String({ example: 'Academic Painting', description: 'Name of the artwork.' })),
  sell: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1245,
      description:
        "The number of Bells the artwork can be sold to Nook's store for, when it is genuine.",
    }),
  ),
  url: t.Optional(
    t.String({
      example: 'https://nookipedia.com/wiki/Academic_Painting',
      description: 'Link to the respective Nookipedia article.',
    }),
  ),
  width: t.Optional(
    t.Number({ format: 'float', example: 1, description: 'The width of the artwork.' }),
  ),
  year: t.Optional(
    t.String({
      example: 'circa 1487',
      description: 'The year that the real-life analog was made.',
    }),
  ),
})

export const NHBugSchema = t.Object({
  catchphrases: t.Optional(
    t.Array(t.String(), {
      example: ["I caught a grasshopper! They're a grass act!"],
      description:
        'An array of possible catchphrases the player says after catching the bug. Most critters have just one, but some can have multiple.',
    }),
  ),
  image_url: t.Optional(
    t.String({
      example: 'https://dodo.ac/np/images/3/37/Grasshopper_NH_Icon.png',
      description: "Image of the bug. dodo.ac is Nookipedia's CDN server.",
    }),
  ),
  location: t.Optional(
    t.String({
      example: 'On the ground',
      description: 'Short descriptor of where the bug can be found.',
    }),
  ),
  name: t.Optional(t.String({ example: 'Grasshopper', description: 'Name of the bug.' })),
  north: t.Optional(
    t.Object(
      {
        availability_array: t.Optional(
          t.Array(t.Object({ months: t.Optional(t.String()), time: t.Optional(t.String()) }), {
            example: [{ months: 'Jul – Sep', time: '8 AM – 5 PM' }],
            description:
              'An array of objects, each object holding a months string and the time the critter is availabile during the specified month(s) in the northern hemisphere. Most critters will have just one object. A small number of critters have variable time availability in which case this array will have multiple objects.',
          }),
        ),
        months: t.Optional(
          t.String({
            example: 'Jul – Sep',
            description:
              'The months the bug is available for in the Northern hemisphere. If all year, value will be `"All year"`.',
          }),
        ),
        months_array: t.Optional(
          t.Array(t.Integer({ maximum: 9007199254740991 }), {
            example: [7, 8, 9],
            description:
              'An array of integers representing the months the bug is available in the Northern hemisphere.',
          }),
        ),
        times_by_month: t.Optional(
          t.Object(
            {
              '1': t.Optional(t.String()),
              '2': t.Optional(t.String()),
              '3': t.Optional(t.String()),
              '4': t.Optional(t.String()),
              '5': t.Optional(t.String()),
              '6': t.Optional(t.String()),
              '7': t.Optional(t.String()),
              '8': t.Optional(t.String()),
              '9': t.Optional(t.String()),
              '10': t.Optional(t.String()),
              '11': t.Optional(t.String()),
              '12': t.Optional(t.String()),
            },
            {
              example: {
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
              description:
                'An object with twelve numerical keys, each representing a month (`"1"` for January, `"2"` for February, etc.). The value is the times the critter is available during that month. If the critter is unavailable in a month, the value will be `"NA"`.',
            },
          ),
        ),
      },
      { description: 'When you can catch the bug in the Northern hemisphere.' },
    ),
  ),
  number: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 19,
      description: 'In-game bug number, marking position in the Critterpedia.',
    }),
  ),
  rarity: t.Optional(
    t.String({
      example: 'Uncommon',
      description:
        'How rare the bug is. Note that this field is currently empty for most bugs as we do not yet know how exactly bug rarities are calculated in the game code.',
    }),
  ),
  render_url: t.Optional(
    t.String({
      example: 'https://dodo.ac/np/images/1/1d/Grasshopper_NH.png',
      description: "Render of the bug. dodo.ac is Nookipedia's CDN server.",
    }),
  ),
  sell_flick: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 240,
      description:
        'The number of Bells the bug can be sold to Flick for. This value is always 1.5x that of `sell_nook`.',
    }),
  ),
  sell_nook: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 160,
      description: "The number of Bells the bug can be sold to Nook's store for.",
    }),
  ),
  south: t.Optional(
    t.Object(
      {
        availability_array: t.Optional(
          t.Array(t.Object({ months: t.Optional(t.String()), time: t.Optional(t.String()) }), {
            example: [{ months: 'Jan – Mar', time: '8 AM – 5 PM' }],
            description:
              'An array of objects, each object holding a months string and the time the critter is availabile during the specified month(s) in the southern hemisphere. Most critters will have just one object. A small number of critters have variable time availability in which case this array will have multiple objects.',
          }),
        ),
        months: t.Optional(
          t.String({
            example: 'Jan – Mar',
            description:
              'The months the bug is available for in the Southern hemisphere. If all year, value will be `"All year"`.',
          }),
        ),
        months_array: t.Optional(
          t.Array(t.Integer({ maximum: 9007199254740991 }), {
            example: [1, 2, 3],
            description:
              'An array of integers representing the months the bug is available in the Southern hemisphere.',
          }),
        ),
        times_by_month: t.Optional(
          t.Object(
            {
              '1': t.Optional(t.String()),
              '2': t.Optional(t.String()),
              '3': t.Optional(t.String()),
              '4': t.Optional(t.String()),
              '5': t.Optional(t.String()),
              '6': t.Optional(t.String()),
              '7': t.Optional(t.String()),
              '8': t.Optional(t.String()),
              '9': t.Optional(t.String()),
              '10': t.Optional(t.String()),
              '11': t.Optional(t.String()),
              '12': t.Optional(t.String()),
            },
            {
              example: {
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
              description:
                'An object with twelve numerical keys, each representing a month (`"1"` for January, `"2"` for February, etc.). The value is the times the critter is available during that month. If the critter is unavailable in a month, the value will be `"NA"`.',
            },
          ),
        ),
      },
      { description: 'When you can catch the bug in the Southern hemisphere.' },
    ),
  ),
  tank_length: t.Optional(
    t.Number({
      format: 'float',
      example: 1,
      description: 'The length of the tank when the bug is placed as a furniture item.',
    }),
  ),
  tank_width: t.Optional(
    t.Number({
      format: 'float',
      example: 1,
      description: 'The width of the tank when the bug is placed as a furniture item.',
    }),
  ),
  total_catch: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description:
        'The total number of bug the player has to have caught before this bug will start spawning.',
    }),
  ),
  url: t.Optional(
    t.String({
      example: 'https://nookipedia.com/wiki/Grasshopper',
      description: 'Link to the respective Nookipedia article.',
    }),
  ),
})

export const NHClothingSchema = t.Object({
  availability: t.Optional(
    t.Array(t.Object({ from: t.Optional(t.String()), note: t.Optional(t.String()) }), {
      example: [{ from: 'Able Sisters', note: '' }],
      description:
        'Where the clothing may be obtained from (could be multiple sources). `from` is a brief description of the source; `note`, when provided, provides additional details.',
    }),
  ),
  buy: t.Optional(
    t.Array(
      t.Object({
        currency: t.Optional(t.String()),
        price: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
      {
        example: [{ currency: 'Bells', price: 490 }],
        description:
          'An array of prices, for when the item may be purchased with Bells, Nook Miles, etc..',
      },
    ),
  ),
  category: t.Optional(
    t.UnionEnum(
      [
        'Tops',
        'Bottoms',
        'Dress-up',
        'Headwear',
        'Accessories',
        'Socks',
        'Shoes',
        'Bags',
        'Umbrellas',
      ],
      {
        example: 'Accessories',
        description: "The category of item as shown in the player's inventory.",
        default: undefined,
      },
    ),
  ),
  label_themes: t.Optional(
    t.Array(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
      {
        example: ['Party'],
        description:
          "The clothing's Label theme(s). This is used for completing the requested outfit theme for [Label](https://nookipedia.com/wiki/Label) when she visits the player's island.",
      },
    ),
  ),
  name: t.Optional(t.String({ example: '3D Glasses', description: 'The name of the clothing.' })),
  notes: t.Optional(
    t.String({
      example: '',
      description:
        'Any additional miscellaneous information about the clothing, such as a name change from a past update.',
    }),
  ),
  seasonality: t.Optional(
    t.String({
      example: 'All year',
      description: 'The time of the year that the clothing is available.',
    }),
  ),
  sell: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 122,
      description: 'The number of Bells the clothing can be sold to the store for.',
    }),
  ),
  styles: t.Optional(
    t.Array(
      t.UnionEnum(['Active', 'Cool', 'Cute', 'Elegant', 'Gorgeous', 'Simple'], {
        default: undefined,
      }),
      {
        example: ['Active'],
        description: "The clothing's style(s). Styles are used for gifting villagers.",
      },
    ),
  ),
  unlocked: t.Optional(
    t.Boolean({
      example: true,
      description:
        "Whether the item is available through legitimate gameplay. Some items are added to the game files in an update, but aren't actually made available until a subsequent update unlocks them.",
    }),
  ),
  url: t.Optional(
    t.String({
      example: 'https://nookipedia.com/wiki/Item:3D_Glasses_(New_Horizons)',
      description: 'Link to the respective Nookipedia article.',
    }),
  ),
  variation_total: t.Optional(
    t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7, 8], {
      example: 2,
      description: 'The total number of variations the clothing has, between 0 and 8.',
      default: undefined,
    }),
  ),
  variations: t.Optional(
    t.Array(
      t.Object({
        colors: t.Optional(
          t.Array(
            t.UnionEnum(
              [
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
              ],
              { default: undefined },
            ),
          ),
        ),
        image_url: t.Optional(t.String()),
        variation: t.Optional(t.String()),
      }),
      {
        example: [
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
        description:
          'An array of objects, each object representing a variation of the clothing. Clothing that has no variations (only one version) will have a single variation object with the image URL and colors, but the `variation` field will be empty. Clothing with multiple variations will have the `variation` fields defined with the name of each variation.',
      },
    ),
  ),
  version_added: t.Optional(
    t.String({
      example: '1.0.0',
      description:
        'The version of *New Horizons* that the item was added. Items that were included at the game\'s launch have version "1.0.0".',
    }),
  ),
  vill_equip: t.Optional(
    t.Boolean({ example: true, description: 'Whether villagers may equip this item.' }),
  ),
})

export const NHEventSchema = t.Object({
  date: t.Optional(
    t.String({ example: '2021-05-01', description: 'The date of the event in YYYY-MM-DD format.' }),
  ),
  event: t.Optional(
    t.String({ example: 'May Day event begins', description: 'The description of the event.' }),
  ),
  type: t.Optional(
    t.UnionEnum(['Event', 'Nook Shopping', 'Recipes', 'Birthday'], {
      example: 'Event',
      description:
        'The type of event. "Event" is a festivity the player can take part in. "Nook Shopping" refers to the [seasonal events](https://nookipedia.com/wiki/Nook_Shopping_seasonal_event) in which exclusive item(s) are available via []Nook Shopping](https://nookipedia.com/wiki/Nook_Shopping). "Recipes" refers to the start or end of certain recipes being available. "Birthday" refers to the birthday of a villager or special character.',
      default: undefined,
    }),
  ),
  url: t.Optional(
    t.String({
      example: 'https://nookipedia.com/wiki/May_Day',
      description: 'Link to the respective Nookipedia article for the event.',
    }),
  ),
})

export const NHFishSchema = t.Object({
  catchphrases: t.Optional(
    t.Array(t.String(), {
      example: ["I caught a cherry salmon! It's the perfect topper for a marlin sundae!"],
      description:
        'An array of possible catchphrases the player says after catching the fish. Most critters have just one, but some can have multiple.',
    }),
  ),
  image_url: t.Optional(
    t.String({
      example: 'https://dodo.ac/np/images/d/db/Cherry_Salmon_NH_Icon.png',
      description: "Image of the fish. dodo.ac is Nookipedia's CDN server.",
    }),
  ),
  location: t.Optional(
    t.String({
      example: 'River (clifftop)',
      description: 'Short descriptor of where the fish can be found.',
    }),
  ),
  name: t.Optional(t.String({ example: 'Cherry Salmon', description: 'Name of the fish.' })),
  north: t.Optional(
    t.Object(
      {
        availability_array: t.Optional(
          t.Array(t.Object({ months: t.Optional(t.String()), time: t.Optional(t.String()) }), {
            example: [
              { months: 'Mar – Jun', time: '4 PM – 9 AM' },
              { months: 'Sep – Nov', time: 'All day' },
            ],
            description:
              'An array of objects, each object holding a months string and the time the critter is availabile during the specified month(s) in the northern hemisphere. Most critters will have just one object. A small number of critters have variable time availability in which case this array will have multiple objects.',
          }),
        ),
        months: t.Optional(
          t.String({
            example: 'Mar – Jun; Sep – Nov',
            description:
              'The months the fish is available for in the Northern hemisphere. If all year, value will be `"All year"`.',
          }),
        ),
        months_array: t.Optional(
          t.Array(t.Integer({ maximum: 9007199254740991 }), {
            example: [3, 4, 5, 6, 9, 10, 11],
            description:
              'An array of integers representing the months the fish is available in the Northern hemisphere.',
          }),
        ),
        times_by_month: t.Optional(
          t.Object(
            {
              '1': t.Optional(t.String()),
              '2': t.Optional(t.String()),
              '3': t.Optional(t.String()),
              '4': t.Optional(t.String()),
              '5': t.Optional(t.String()),
              '6': t.Optional(t.String()),
              '7': t.Optional(t.String()),
              '8': t.Optional(t.String()),
              '9': t.Optional(t.String()),
              '10': t.Optional(t.String()),
              '11': t.Optional(t.String()),
              '12': t.Optional(t.String()),
            },
            {
              example: {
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
              description:
                'An object with twelve numerical keys, each representing a month (`"1"` for January, `"2"` for February, etc.). The value is the times the critter is available during that month. If the critter is unavailable in a month, the value will be `"NA"`.',
            },
          ),
        ),
      },
      { description: 'When you can catch the fish in the Northern hemisphere.' },
    ),
  ),
  number: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 27,
      description: 'In-game fish number, marking position in the Critterpedia.',
    }),
  ),
  rarity: t.Optional(
    t.String({
      example: 'Uncommon',
      description:
        'How rare the fish is. Note that this field is currently empty for most fish as we do not yet know how exactly fish rarities are calculated in the game code.',
    }),
  ),
  render_url: t.Optional(
    t.String({
      example: 'https://dodo.ac/np/images/c/c0/Cherry_Salmon_NH.png',
      description: "Render of the fish. dodo.ac is Nookipedia's CDN server.",
    }),
  ),
  sell_cj: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1500,
      description:
        'The number of Bells the fish can be sold to C.J. for. This value is always 1.5x that of `sell_nook`.',
    }),
  ),
  sell_nook: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1000,
      description: "The number of Bells the fish can be sold to Nook's store for.",
    }),
  ),
  shadow_size: t.Optional(
    t.UnionEnum(
      [
        'X-Small',
        'Small',
        'Medium',
        'Medium w/Fin',
        'Large',
        'Large w/Fin',
        'X-Large',
        'XX-Large',
        'Long',
      ],
      { example: 'Small', description: "The size of the fish's shadow.", default: undefined },
    ),
  ),
  south: t.Optional(
    t.Object(
      {
        availability_array: t.Optional(
          t.Array(t.Object({ months: t.Optional(t.String()), time: t.Optional(t.String()) }), {
            example: [
              { months: 'Sep – Dec', time: '4 PM – 9 AM' },
              { months: 'Mar – May', time: 'All day' },
            ],
            description:
              'An array of objects, each object holding a months string and the time the critter is availabile during the specified month(s) in the southern hemisphere. Most critters will have just one object. A small number of critters have variable time availability in which case this array will have multiple objects.',
          }),
        ),
        months: t.Optional(
          t.String({
            example: 'Mar – May; Sep – Dec',
            description:
              'The months the fish is available for in the Southern hemisphere. If all year, value will be `"All year"`.',
          }),
        ),
        months_array: t.Optional(
          t.Array(t.Integer({ maximum: 9007199254740991 }), {
            example: [3, 4, 5, 9, 10, 11, 12],
            description:
              'An array of integers representing the months the fish is available in the Southern hemisphere.',
          }),
        ),
        times_by_month: t.Optional(
          t.Object(
            {
              '1': t.Optional(t.String()),
              '4': t.Optional(t.String()),
              '5': t.Optional(t.String()),
              '6': t.Optional(t.String()),
              '7': t.Optional(t.String()),
              '8': t.Optional(t.String()),
              '9': t.Optional(t.String()),
              '10': t.Optional(t.String()),
              '11': t.Optional(t.String()),
              '12': t.Optional(t.String()),
              "2'": t.Optional(t.String()),
              "3'": t.Optional(t.String()),
            },
            {
              example: {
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
              description:
                'An object with twelve numerical keys, each representing a month (`"1"` for January, `"2"` for February, etc.). The value is the times the critter is available during that month. If the critter is unavailable in a month, the value will be `"NA"`.',
            },
          ),
        ),
      },
      { description: 'When you can catch the fish in the Southern hemisphere.' },
    ),
  ),
  tank_length: t.Optional(
    t.Number({
      format: 'float',
      example: 1,
      description: 'The length of the tank when the fish is placed as a furniture item.',
    }),
  ),
  tank_width: t.Optional(
    t.Number({
      format: 'float',
      example: 1,
      description: 'The width of the tank when the fish is placed as a furniture item.',
    }),
  ),
  total_catch: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 100,
      description:
        'The total number of fish the player has to have caught before this fish will start spawning.',
    }),
  ),
  url: t.Optional(
    t.String({
      example: 'https://nookipedia.com/wiki/Cherry Salmon',
      description: 'Link to the respective Nookipedia article.',
    }),
  ),
})

export const NHFossilGroupSchema = t.Object({
  description: t.Optional(
    t.String({
      example:
        'Ahem. Yes. The Spinosaurus was a very large, carnivorous dinosaur, roughly the size of a T. Rex. Unlike its more famous cousin, however, Spinosaurus seems to have spent a great deal of time in water. Similar to modern crocodiles, this creature lived on a diet of fish AND land-dwelling animals. Personally, I am simply relieved that it did not seek FLYING prey.',
      description: 'A description of the fossil group.',
    }),
  ),
  name: t.Optional(
    t.String({ example: 'Spinosaurus', description: 'The name of the fossil group.' }),
  ),
  room: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 2,
      description: "The room where the fossil group can be found in the museum's fossil section.",
    }),
  ),
  url: t.Optional(
    t.String({
      example: 'https://nookipedia.com/wiki/Spinosaurus',
      description: 'Link to the respective Nookipedia article.',
    }),
  ),
})

export const NHFossilGroupWithIndividualFossilsSchema = t.Object({
  description: t.Optional(
    t.String({
      example:
        'Ahem. Yes. The Spinosaurus was a very large, carnivorous dinosaur, roughly the size of a T. Rex. Unlike its more famous cousin, however, Spinosaurus seems to have spent a great deal of time in water. Similar to modern crocodiles, this creature lived on a diet of fish AND land-dwelling animals. Personally, I am simply relieved that it did not seek FLYING prey.',
      description: 'A description of the fossil group.',
    }),
  ),
  fossils: t.Optional(
    t.Array(
      t.Object({
        colors: t.Optional(
          t.Array(
            t.UnionEnum(
              [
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
              ],
              { default: undefined },
            ),
          ),
        ),
        fossil_group: t.Optional(t.String()),
        hha_base: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        image_url: t.Optional(t.String()),
        interactable: t.Optional(t.Boolean()),
        length: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        name: t.Optional(t.String({ example: 'Spino Skull' })),
        sell: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        url: t.Optional(t.String()),
        width: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
      {
        example: [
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
        description:
          'An array of objects, each object representing a fossil that belongs to the given group.',
      },
    ),
  ),
  matched: t.Optional(
    t.Object({
      name: t.Optional(
        t.String({
          example: 'Spino Skull',
          description: 'The name of the fossil or fossil group that matched the given query.',
        }),
      ),
      type: t.Optional(
        t.String({
          example: 'individual',
          description:
            'If the query given was a fossil group, `group` would be returned. Otherwise, `individual` is returned.',
        }),
      ),
    }),
  ),
  name: t.Optional(
    t.String({ example: 'Spinosaurus', description: 'The name of the fossil group.' }),
  ),
  room: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 2,
      description: "The room where the fossil group can be found in the museum's fossil section.",
    }),
  ),
  url: t.Optional(
    t.String({
      example: 'https://nookipedia.com/wiki/Spinosaurus',
      description: 'Link to the respective Nookipedia article.',
    }),
  ),
})

export const NHFossilGroupWithIndividualFossilsNoMatchedSchema = t.Object({
  description: t.Optional(
    t.String({
      example:
        'Ahem. Yes. The Spinosaurus was a very large, carnivorous dinosaur, roughly the size of a T. Rex. Unlike its more famous cousin, however, Spinosaurus seems to have spent a great deal of time in water. Similar to modern crocodiles, this creature lived on a diet of fish AND land-dwelling animals. Personally, I am simply relieved that it did not seek FLYING prey.',
      description: 'A description of the fossil group.',
    }),
  ),
  fossils: t.Optional(
    t.Array(
      t.Object({
        colors: t.Optional(
          t.Array(
            t.UnionEnum(
              [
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
              ],
              { default: undefined },
            ),
          ),
        ),
        fossil_group: t.Optional(t.String()),
        hha_base: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        image_url: t.Optional(t.String()),
        interactable: t.Optional(t.Boolean()),
        length: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        name: t.Optional(t.String({ example: 'Spino Skull' })),
        sell: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        url: t.Optional(t.String()),
        width: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
      {
        example: [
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
        description:
          'An array of objects, each object representing a fossil that belongs to the given group.',
      },
    ),
  ),
  name: t.Optional(
    t.String({ example: 'Spinosaurus', description: 'The name of the fossil group.' }),
  ),
  room: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 2,
      description: "The room where the fossil group can be found in the museum's fossil section.",
    }),
  ),
  url: t.Optional(
    t.String({
      example: 'https://nookipedia.com/wiki/Spinosaurus',
      description: 'Link to the respective Nookipedia article.',
    }),
  ),
})

export const NHFurnitureSchema = t.Object({
  availability: t.Optional(
    t.Array(t.Object({ from: t.Optional(t.String()), note: t.Optional(t.String()) }), {
      example: [{ from: "Nook's Cranny (Upgraded)", note: '' }],
      description:
        'Where the furniture may be obtained from (could be multiple sources). `from` is a brief description of the source; `note`, when provided, provides additional details.',
    }),
  ),
  buy: t.Optional(
    t.Array(
      t.Object({
        currency: t.Optional(t.String()),
        price: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
      {
        example: [{ currency: 'Bells', price: 31000 }],
        description:
          'An array of prices, for when the item may be purchased with Bells, Nook Miles, etc..',
      },
    ),
  ),
  category: t.Optional(
    t.UnionEnum(['Housewares', 'Miscellaneous', 'Wall-mounted'], {
      example: 'Housewares',
      description: "The category of item as shown in the player's inventory.",
      default: undefined,
    }),
  ),
  custom_body_part: t.Optional(
    t.String({
      example: '',
      description:
        'If the item has variations, this is the name of the furniture part that changes. For example, for many bamboo items, the custom body part is "Bamboo" as the bamboo color is able to be customized.',
    }),
  ),
  custom_kit_type: t.Optional(
    t.String({
      example: '',
      description:
        'The item that needs to be consumed to customize this item. The vast majority are "Customization Kit", but a small selection of items will require a different item, such as items in the Spooky Series requireing pumpkins.',
    }),
  ),
  custom_kits: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description:
        'The number of `custom_kit_type`s (e.g. Customization Kits) that are needed to customize this item. Value is 0 if the item is not customizable.',
    }),
  ),
  custom_pattern_part: t.Optional(
    t.String({
      example: '',
      description:
        'If the item\'s pattern can be customized, this is the name of the furniture part that can have a pattern applied to it. For example, for the Baby Chair, the custom pattern part is "Cushion" as the cushion on the chair may have a pattern applied.',
    }),
  ),
  customizable: t.Optional(
    t.Boolean({
      example: false,
      description: 'Whether or not the item is customizable via a crafting table.',
    }),
  ),
  door_decor: t.Optional(
    t.Boolean({
      example: false,
      description: "Whether this item may be placed on the exterior door of the player's house.",
    }),
  ),
  functions: t.Optional(
    t.Array(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
      {
        example: ['Dresser'],
        description:
          'A list of functionalities (if any) that the item has. For example, furniture that items can be placed on topof will have "Table" as a function..',
      },
    ),
  ),
  grid_length: t.Optional(
    t.Number({
      format: 'float',
      example: 1,
      description: 'The number of lengthwise grid spaces this item takes up.',
    }),
  ),
  grid_width: t.Optional(
    t.Number({
      format: 'float',
      example: 2,
      description: 'The number of widthwise grid spaces this item takes up.',
    }),
  ),
  height: t.Optional(
    t.Number({
      format: 'float',
      example: 15.98677,
      description:
        'The height of the object. One in-game block is 10 units tall, while the player is 15.1324 units tall.',
    }),
  ),
  hha_base: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 251,
      description:
        "The base value that the item provides to a player's Happy Home Academy score when placed in their home.",
    }),
  ),
  hha_category: t.Optional(
    t.String({
      example: 'Dresser',
      description:
        'The HHA category the item is a part of, if any. If the item does not have an HHA category, this will be an empty string.',
    }),
  ),
  item_series: t.Optional(
    t.String({
      example: 'Antique',
      description:
        'The [furniture series](https://nookipedia.com/wiki/Series_(furniture)) the item is a part of, if any. A series is a collection of furniture and interior items, all with the same theme. If the item is not part of a series, this will be an empty string.',
    }),
  ),
  item_set: t.Optional(
    t.String({
      example: '',
      description:
        'The [furniture set](https://nookipedia.com/wiki/Set) the item is a part of, if any. A set is a smaller collection of related furniture items. If the item is not part of a set, this will be an empty string.',
    }),
  ),
  lucky: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Whether or not the item is lucky. Lucky items give a 777-point HHA bonus. Some items are only counted as lucky in certain seasons, as indicated by the `lucky_season` field.',
    }),
  ),
  lucky_season: t.Optional(
    t.UnionEnum(['', 'All year', 'Spring', 'Summer', 'Autumn', 'Winter'], {
      example: '',
      description:
        'The season in which the item is lucky (or "All year" if lucky throughout the entire year). Items that are not lucky will have this field as an empty string.',
      default: undefined,
    }),
  ),
  name: t.Optional(
    t.String({ example: 'Antique Vanity', description: 'The name of the furniture.' }),
  ),
  notes: t.Optional(
    t.String({
      example: '',
      description:
        'Any additional miscellaneous information about the item, such as a name change from a past update.',
    }),
  ),
  pattern_total: t.Optional(
    t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7, 8], {
      example: 0,
      description:
        'The number of default patterns available to customize the item with, between 0 and 8. For items with customizable patterns, the player may also customize with patterns of their own.',
      default: undefined,
    }),
  ),
  sell: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 7750,
      description: "The number of Bells the item can be sold to Nook's store for.",
    }),
  ),
  tag: t.Optional(
    t.String({
      example: 'Dresser',
      description:
        'The tag of an item, if any, which denotes a specific use or relation to an event. Tags are determined by Nintendo. Examples include "Chair", "Musical Instrument", and "Mario". If the item does not have a tag, this will be an empty string.',
    }),
  ),
  themes: t.Optional(
    t.Array(t.String(), {
      example: ['Living Room', 'Expensive'],
      description:
        'A list of [themes](https://nookipedia.com/wiki/Theme_(furniture)) (if any) that the item belongs to.',
    }),
  ),
  unlocked: t.Optional(
    t.Boolean({
      example: true,
      description:
        "Whether the item is available through legitimate gameplay. Some items are added to the game files in an update, but aren't actually made available until a subsequent update unlocks them.",
    }),
  ),
  url: t.Optional(
    t.String({
      example: 'https://nookipedia.com/wiki/Item:Antique_Vanity_(New_Horizons)',
      description: 'Link to the respective Nookipedia article.',
    }),
  ),
  variation_total: t.Optional(
    t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7, 8], {
      example: 3,
      description: 'The number of variations, between 0 and 8.',
      default: undefined,
    }),
  ),
  variations: t.Optional(
    t.Array(
      t.Object({
        colors: t.Optional(
          t.Array(
            t.UnionEnum(
              [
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
              ],
              { default: undefined },
            ),
          ),
        ),
        image_url: t.Optional(t.String()),
        pattern: t.Optional(t.String()),
        variation: t.Optional(t.String()),
      }),
      {
        example: [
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
        description:
          'An array of objects, each object representing a variation of the furniture. Furniture that has no variations (only one version) will have a single variation object with the image URL and colors, but the `variation` or `pattern` fields will be empty strings. Furniture with multiple variations will have the `variation` and/or `pattern` fields defined depending on whether the furniture varies by body variety, pattern, or both.',
      },
    ),
  ),
  version_added: t.Optional(
    t.String({
      example: '1.0.0',
      description:
        'The version of *New Horizons* that the item was added. Items that were included at the game\'s launch have version "1.0.0".',
    }),
  ),
})

export const NHIndividualFossilSchema = t.Object({
  colors: t.Optional(
    t.Array(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
      { example: ['Brown'] },
    ),
  ),
  fossil_group: t.Optional(
    t.String({
      example: 'Spinosaurus',
      description: 'The name of the group that the fossil belongs to.',
    }),
  ),
  hha_base: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 87,
      description:
        "The base value that the item provides to a player's Happy Home Academy score when placed in their home.",
    }),
  ),
  image_url: t.Optional(
    t.String({
      example: 'https://dodo.ac/np/images/7/7b/Spino_Skull_NH_Icon.png',
      description: "Image of the fossil's icon. dodo.ac is Nookipedia's CDN server.",
    }),
  ),
  interactable: t.Optional(
    t.Boolean({ example: false, description: 'Whether or not the item can be interacted with.' }),
  ),
  length: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 2, description: 'The length of the fossil.' }),
  ),
  name: t.Optional(t.String({ example: 'Spino Skull', description: 'The name of the fossil.' })),
  sell: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 4000,
      description: "The number of bells the item can be sold to Nook's store for.",
    }),
  ),
  url: t.Optional(
    t.String({
      example: 'https://nookipedia.com/wiki/Spinosaurus',
      description: 'Link to the respective Nookipedia article.',
    }),
  ),
  width: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 2, description: 'The width of the fossil.' }),
  ),
})

export const NHInteriorSchema = t.Object({
  availability: t.Optional(
    t.Array(t.Object({ from: t.Optional(t.String()), note: t.Optional(t.String()) }), {
      example: [{ from: "Nook's", note: '' }],
      description:
        'Where the clothing may be obtained from (could be multiple sources). `from` is a brief description of the source; `note`, when provided, provides additional details.',
    }),
  ),
  buy: t.Optional(
    t.Array(
      t.Object({
        currency: t.Optional(t.String()),
        price: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
      {
        example: [{ currency: 'Bells', price: 1560 }],
        description:
          'An array of prices, for when the interior may be purchased with Bells, Nook Miles, etc..',
      },
    ),
  ),
  category: t.Optional(
    t.UnionEnum(['Floors', 'Wallpaper', 'Rugs'], {
      example: 'Wallpaper',
      description: "The category of item as shown in the player's inventory.",
      default: undefined,
    }),
  ),
  colors: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { example: ['White', 'Colorful'], description: '(WIP)', default: undefined },
    ),
  ),
  grid_length: t.Optional(
    t.Number({
      format: 'float',
      example: 1,
      description: 'The number of lengthwise grid spaces this item takes up.',
    }),
  ),
  grid_width: t.Optional(
    t.Number({
      format: 'float',
      example: 2,
      description: 'The number of widthwise grid spaces this item takes up.',
    }),
  ),
  hha_base: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description:
        "The base value that the item provides to a player's Happy Home Academy score when placed in their home.",
    }),
  ),
  hha_category: t.Optional(
    t.String({
      example: 'Dresser',
      description:
        'The HHA category the item is a part of, if any. If the item does not have an HHA category, this will be an empty string.',
    }),
  ),
  image_url: t.Optional(
    t.String({
      example: 'https://dodo.ac/np/images/2/2d/Abstract_Wall_NH_Icon.png',
      description: "Image of the interior. dodo.ac is Nookipedia's CDN server.",
    }),
  ),
  item_series: t.Optional(
    t.String({
      example: '',
      description:
        'The [furniture series](https://nookipedia.com/wiki/Series_(furniture)) the item is a part of, if any. A series is a collection of furniture and interior items, all with the same theme. If the item is not part of a series, this will be an empty string.',
    }),
  ),
  item_set: t.Optional(
    t.String({
      example: '',
      description:
        'The [furniture set](https://nookipedia.com/wiki/Set) the item is a part of, if any. A set is a smaller collection of related furniture items. If the item is not part of a set, this will be an empty string.',
    }),
  ),
  name: t.Optional(
    t.String({ example: 'Abstract Wall', description: 'The name of the interior.' }),
  ),
  notes: t.Optional(
    t.String({
      example: '',
      description:
        'Any additional miscellaneous information about the item, such as a name change from a past update.',
    }),
  ),
  sell: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 200,
      description: "The number of Bells the interior can be sold to Nook's store for.",
    }),
  ),
  tag: t.Optional(
    t.String({
      example: 'Dresser',
      description:
        'The tag of an item, if any, which denotes a specific use or relation to an event. Tags are determined by Nintendo. Examples include "Chair", "Musical Instrument", and "Mario". If the item does not have a tag, this will be an empty string.',
    }),
  ),
  themes: t.Optional(
    t.Array(t.String(), {
      example: ['Shop', 'Facility'],
      description:
        'A list of [themes](https://nookipedia.com/wiki/Theme_(furniture)) (if any) that the item belongs to.',
    }),
  ),
  unlocked: t.Optional(
    t.Boolean({
      example: true,
      description:
        "Whether the item is available through legitimate gameplay. Some items are added to the game files in an update, but aren't actually made available until a subsequent update unlocks them.",
    }),
  ),
  url: t.Optional(
    t.String({
      example: 'https://nookipedia.com/wiki/Item:Abstract_Wall_(New_Horizons)',
      description: 'Link to the respective Nookipedia article.',
    }),
  ),
  version_added: t.Optional(
    t.String({
      example: '1.0.0',
      description:
        'The version of *New Horizons* that the item was added. Items that were included at the game\'s launch have version "1.0.0".',
    }),
  ),
})

export const NHItemSchema = t.Object({
  availability: t.Optional(
    t.Array(t.Object({ from: t.Optional(t.String()), note: t.Optional(t.String()) }), {
      example: [{ from: "Nook's", note: '' }],
      description:
        'Where the clothing may be obtained from (could be multiple sources). `from` is a brief description of the source; `note`, when provided, provides additional details.',
    }),
  ),
  buy: t.Optional(
    t.Array(
      t.Object({
        currency: t.Optional(t.String()),
        price: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
      {
        example: [{ currency: 'Bells', price: 280 }],
        description:
          'An array of prices, for when the interior may be purchased with Bells, Nook Miles, etc..',
      },
    ),
  ),
  edible: t.Optional(
    t.Boolean({ example: false, description: 'Whether the item is edible or not.' }),
  ),
  hha_base: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description:
        "The base value that the item provides to a player's Happy Home Academy score when placed in their home.",
    }),
  ),
  image_url: t.Optional(
    t.String({
      example: 'https://dodo.ac/np/images/9/9f/Acorn_NH_Icon.png',
      description: "Image of the interior. dodo.ac is Nookipedia's CDN server.",
    }),
  ),
  is_fence: t.Optional(
    t.Boolean({ example: false, description: 'Whether or not the item is a fence or not.' }),
  ),
  material_name_sort: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 0, description: '(WIP)' }),
  ),
  material_seasonality: t.Optional(t.String({ example: 'Autumn', description: '(WIP)' })),
  material_seasonality_sort: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 3, description: '(WIP)' }),
  ),
  material_sort: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 3, description: '(WIP)' }),
  ),
  material_type: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { example: 'Tree', description: '(WIP)', default: undefined },
    ),
  ),
  name: t.Optional(t.String({ example: 'Acorn', description: 'The name of the item.' })),
  notes: t.Optional(
    t.String({
      example: '',
      description:
        'Any additional miscellaneous information about the item, such as a name change from a past update.',
    }),
  ),
  plant_type: t.Optional(
    t.UnionEnum(['', 'Pumpkin', 'Flower', 'Bush', 'Tree'], {
      example: '',
      description: '(WIP)',
      default: undefined,
    }),
  ),
  sell: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 200,
      description: "The number of bells the item can be sold to Nook's store for.",
    }),
  ),
  stack: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 30,
      description: 'How much the item can stack up to in a single inventory slot.',
    }),
  ),
  unlocked: t.Optional(
    t.Boolean({
      example: true,
      description:
        "Whether the item is available through legitimate gameplay. Some items are added to the game files in an update, but aren't actually made available until a subsequent update unlocks them.",
    }),
  ),
  url: t.Optional(
    t.String({
      example: 'https://nookipedia.com/wiki/Item:Acorn_(New_Horizons)',
      description: 'Link to the respective Nookipedia article.',
    }),
  ),
  version_added: t.Optional(
    t.String({
      example: '1.0.0',
      description:
        'The version of *New Horizons* that the item was added. Items that were included at the game\'s launch have version "1.0.0".',
    }),
  ),
})

export const NHPhotoSchema = t.Object({
  availability: t.Optional(
    t.Array(t.Object({ from: t.Optional(t.String()), note: t.Optional(t.String()) }), {
      example: [{ from: 'Friendship', note: '' }],
      description:
        'Where the photo may be obtained from (could be multiple sources). `from` is a brief description of the source; `note`, when provided, provides additional details.',
    }),
  ),
  buy: t.Optional(
    t.Array(
      t.Object({
        currency: t.Optional(t.String()),
        price: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
      {
        example: [],
        description:
          'An array of prices, for when the item may be purchased with Bells, Nook Miles, etc..',
      },
    ),
  ),
  category: t.Optional(
    t.UnionEnum(['Photos', 'Posters'], {
      example: 'Accessories',
      description: "The category of item as shown in the player's inventory.",
      default: undefined,
    }),
  ),
  custom_body_part: t.Optional(
    t.String({
      example: 'Frame',
      description:
        'If the item has variations, this is the name of the furniture part that changes. For example, for many bamboo items, the custom body part is "Bamboo" as the bamboo color is able to be customized.',
    }),
  ),
  custom_kits: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description:
        'The number of `custom_kit_type`s (e.g. Customization Kits) that are needed to customize this item. Value is 0 if the item is not customizable.',
    }),
  ),
  customizable: t.Optional(
    t.Boolean({
      example: false,
      description: 'Whether or not the item is customizable via a crafting table.',
    }),
  ),
  grid_length: t.Optional(
    t.Number({
      format: 'float',
      example: 1,
      description: 'The number of lengthwise grid spaces this item takes up.',
    }),
  ),
  grid_width: t.Optional(
    t.Number({
      format: 'float',
      example: 2,
      description: 'The number of widthwise grid spaces this item takes up.',
    }),
  ),
  interactable: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Whether or not the item can be interacted with. This field is true for all photos and false for all posters.',
    }),
  ),
  name: t.Optional(t.String({ example: "Admiral's Photo", description: 'The name of the photo.' })),
  sell: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 10,
      description: 'The number of Bells the photo can be sold to the store for.',
    }),
  ),
  unlocked: t.Optional(
    t.Boolean({
      example: true,
      description:
        "Whether the item is available through legitimate gameplay. Some items are added to the game files in an update, but aren't actually made available until a subsequent update unlocks them.",
    }),
  ),
  url: t.Optional(
    t.String({
      example: "https://nookipedia.com/wiki/Item:Admiral's_Photo_(New_Horizons)",
      description: 'Link to the respective Nookipedia article.',
    }),
  ),
  variations: t.Optional(
    t.Array(
      t.Object({
        colors: t.Optional(
          t.Array(
            t.UnionEnum(
              [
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
              ],
              { default: undefined },
            ),
          ),
        ),
        image_url: t.Optional(t.String()),
        variation: t.Optional(t.String()),
      }),
      {
        example: [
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
        description:
          'An array of objects, each object representing a variation of the photo or poster. Items that has no variations (only one version) will have a single variation object with the image URL and colors, but the `variation` field will be empty. Items with multiple variations will have the `variation` fields defined with the name of each variation.',
      },
    ),
  ),
  version_added: t.Optional(
    t.String({
      example: '1.0.0',
      description:
        'The version of *New Horizons* that the item was added. Items that were included at the game\'s launch have version "1.0.0".',
    }),
  ),
})

export const NHRecipeSchema = t.Object({
  availability: t.Optional(
    t.Array(t.Object({ from: t.Optional(t.String()), note: t.Optional(t.String()) }), {
      example: [
        {
          from: 'Tom Nook',
          note: "Obtained through Tom Nook's DIY Workshop at the beginning of the game.",
        },
        { from: "Nook's Cranny", note: '' },
      ],
      description:
        'Where the recipe may be obtained from. `from` is a brief description of the source; `note`, when provided, provides additional details.',
    }),
  ),
  buy: t.Optional(
    t.Array(
      t.Object({
        currency: t.Optional(t.String()),
        price: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
      {
        example: [{ currency: 'Bells', price: 280 }],
        description:
          'An array of prices, for when the recipe may be purchased with Bells, Nook Miles, etc. The majority of recipes cannot be bought (in which case this array will be empty).',
      },
    ),
  ),
  image_url: t.Optional(
    t.String({
      example: 'https://dodo.ac/np/images/a/ac/Flimsy_Axe_NH_DIY_Icon.png',
      description: "Image of the item the recipe crafts. dodo.ac is Nookipedia's CDN server.",
    }),
  ),
  materials: t.Optional(
    t.Array(
      t.Object({
        count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        name: t.Optional(t.String()),
      }),
      {
        example: [
          { count: 5, name: 'Tree Branch' },
          { count: 1, name: 'Stone' },
        ],
        description: 'The list of materials required to craft the item.',
      },
    ),
  ),
  name: t.Optional(t.String({ example: 'Flimsy Axe', description: 'The name of the recipe.' })),
  recipes_to_unlock: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description: 'How many recipes the player has to have learned to unlock this one.',
    }),
  ),
  sell: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 200,
      description: "The number of Bells the sea creature can be sold to Nook's store for.",
    }),
  ),
  serial_id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 100,
      description: 'The unique in-game ID of the recipe.',
    }),
  ),
  url: t.Optional(
    t.String({
      example: 'https://nookipedia.com/wiki/Item:Flimsy_Axe_(New_Horizons)',
      description: 'Link to the respective Nookipedia article.',
    }),
  ),
})

export const NHSeaCreatureSchema = t.Object({
  catchphrases: t.Optional(
    t.Array(t.String(), {
      example: ['I got an octopus! It can give four hugs at once!'],
      description:
        'An array of possible catchphrases the player says after catching the sea creature. Most critters have just one, but some can have multiple.',
    }),
  ),
  image_url: t.Optional(
    t.String({
      example: 'https://dodo.ac/np/images/5/58/Octopus_NH_Icon.png',
      description: "Image of the sea creature. dodo.ac is Nookipedia's CDN server.",
    }),
  ),
  name: t.Optional(t.String({ example: 'Octopus', description: 'Name of the sea creature.' })),
  north: t.Optional(
    t.Object(
      {
        availability_array: t.Optional(
          t.Array(t.Object({ months: t.Optional(t.String()), time: t.Optional(t.String()) }), {
            example: [{ months: 'All year', time: 'All day' }],
            description:
              'An array of objects, each object holding a months string and the time the critter is availabile during the specified month(s) in the northern hemisphere. Most critters will have just one object. A small number of critters have variable time availability in which case this array will have multiple objects.',
          }),
        ),
        months: t.Optional(
          t.String({
            example: 'Jul – Sep',
            description:
              'The months the sea creature is available for in the Northern hemisphere. If all year, value will be `"All year"`.',
          }),
        ),
        months_array: t.Optional(
          t.Array(t.Integer({ maximum: 9007199254740991 }), {
            example: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
            description:
              'An array of integers representing the months the sea creature is available in the Northern hemisphere.',
          }),
        ),
        times_by_month: t.Optional(
          t.Object(
            {
              '1': t.Optional(t.String()),
              '2': t.Optional(t.String()),
              '3': t.Optional(t.String()),
              '4': t.Optional(t.String()),
              '5': t.Optional(t.String()),
              '6': t.Optional(t.String()),
              '7': t.Optional(t.String()),
              '8': t.Optional(t.String()),
              '9': t.Optional(t.String()),
              '10': t.Optional(t.String()),
              '11': t.Optional(t.String()),
              '12': t.Optional(t.String()),
            },
            {
              example: {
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
              description:
                'An object with twelve numerical keys, each representing a month (`"1"` for January, `"2"` for February, etc.). The value is the times the critter is available during that month. If the critter is unavailable in a month, the value will be `"NA"`.',
            },
          ),
        ),
      },
      { description: 'When you can catch the sea creature in the Northern hemisphere.' },
    ),
  ),
  number: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 20,
      description: 'In-game sea creature number, marking position in the Critterpedia.',
    }),
  ),
  rarity: t.Optional(
    t.String({
      example: 'Uncommon',
      description:
        'How rare the sea creature is. Note that this field is currently empty for most sea creatures as we do not yet know how exactly sea creature rarities are calculated in the game code.',
    }),
  ),
  render_url: t.Optional(
    t.String({
      example: 'https://dodo.ac/np/images/2/27/Octopus_NH.png',
      description: "Render of the sea creature. dodo.ac is Nookipedia's CDN server.",
    }),
  ),
  sell_nook: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 160,
      description: "The number of Bells the sea creature can be sold to Nook's store for.",
    }),
  ),
  shadow_movement: t.Optional(
    t.UnionEnum(['Stationary', 'Very slow', 'Slow', 'Medium', 'Fast', 'Very fast'], {
      example: 'Slow',
      description: 'Short descriptor of where the sea creature can be found.',
      default: undefined,
    }),
  ),
  shadow_size: t.Optional(
    t.UnionEnum(['X-Small', 'Small', 'Medium', 'Large', 'X-Large'], {
      example: 'Medium',
      description: 'Short descriptor of where the sea creature can be found.',
      default: undefined,
    }),
  ),
  south: t.Optional(
    t.Object(
      {
        availability_array: t.Optional(
          t.Array(t.Object({ months: t.Optional(t.String()), time: t.Optional(t.String()) }), {
            example: [{ months: 'All year', time: 'All day' }],
            description:
              'An array of objects, each object holding a months string and the time the critter is availabile during the specified month(s) in the southern hemisphere. Most critters will have just one object. A small number of critters have variable time availability in which case this array will have multiple objects.',
          }),
        ),
        months: t.Optional(
          t.String({
            example: 'Jan – Mar',
            description:
              'The months the sea creature is available for in the Southern hemisphere. If all year, value will be `"All year"`.',
          }),
        ),
        months_array: t.Optional(
          t.Array(t.Integer({ maximum: 9007199254740991 }), {
            example: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
            description:
              'An array of integers representing the months the sea creature is available in the Southern hemisphere.',
          }),
        ),
        times_by_month: t.Optional(
          t.Object(
            {
              '1': t.Optional(t.String()),
              '2': t.Optional(t.String()),
              '3': t.Optional(t.String()),
              '4': t.Optional(t.String()),
              '5': t.Optional(t.String()),
              '6': t.Optional(t.String()),
              '7': t.Optional(t.String()),
              '8': t.Optional(t.String()),
              '9': t.Optional(t.String()),
              '10': t.Optional(t.String()),
              '11': t.Optional(t.String()),
              '12': t.Optional(t.String()),
            },
            {
              example: {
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
              description:
                'An object with twelve numerical keys, each representing a month (`"1"` for January, `"2"` for February, etc.). The value is the times the critter is available during that month. If the critter is unavailable in a month, the value will be `"NA"`.',
            },
          ),
        ),
      },
      { description: 'When you can catch the sea creature in the Southern hemisphere.' },
    ),
  ),
  tank_length: t.Optional(
    t.Number({
      format: 'float',
      multipleOf: 0.1,
      example: 1,
      description: 'The length of the tank when the sea creature is placed as a furniture item.',
    }),
  ),
  tank_width: t.Optional(
    t.Number({
      format: 'float',
      multipleOf: 0.1,
      example: 1,
      description: 'The width of the tank when the sea creature is placed as a furniture item.',
    }),
  ),
  total_catch: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description:
        'The total number of sea creatures the player has to have caught before this sea creature will start spawning.',
    }),
  ),
  url: t.Optional(
    t.String({
      example: 'https://nookipedia.com/wiki/Octopus_(fish)',
      description: 'Link to the respective Nookipedia article.',
    }),
  ),
})

export const NHToolSchema = t.Object({
  availability: t.Optional(
    t.Array(t.Object({ from: t.Optional(t.String()), note: t.Optional(t.String()) }), {
      example: [
        { from: "Nook's Cranny", note: '' },
        { from: 'Crafting', note: '' },
      ],
      description:
        'Where the tool may be obtained from (could be multiple sources). `from` is a brief description of the source; `note`, when provided, provides additional details.',
    }),
  ),
  buy: t.Optional(
    t.Array(
      t.Object({
        currency: t.Optional(t.String()),
        price: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
      {
        example: [{ price: 2550 }, { currency: 'Bells' }],
        description:
          'An array of prices, for when the item may be purchased with Bells, Nook Miles, etc..',
      },
    ),
  ),
  custom_body_part: t.Optional(
    t.String({
      example: '',
      description:
        'If the item has variations, this is the name of the furniture part that changes. For example, for many bamboo items, the custom body part is "Bamboo" as the bamboo color is able to be customized.',
    }),
  ),
  custom_kits: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description:
        'The number of `custom_kit_type`s (e.g. Customization Kits) that are needed to customize this item. Value is 0 if the item is not customizable.',
    }),
  ),
  customizable: t.Optional(
    t.Boolean({
      example: false,
      description: 'Whether or not the item is customizable via a crafting table.',
    }),
  ),
  hha_base: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description:
        "The base value that the item provides to a player's Happy Home Academy score when placed in their home.",
    }),
  ),
  name: t.Optional(t.String({ example: 'Axe', description: 'The name of the tool.' })),
  notes: t.Optional(
    t.String({
      example: '',
      description:
        'Any additional miscellaneous information about the item, such as a name change from a past update.',
    }),
  ),
  sell: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 625,
      description: 'The number of bells the tool can be sold to the store for.',
    }),
  ),
  unlocked: t.Optional(
    t.Boolean({
      example: true,
      description:
        "Whether the item is available through legitimate gameplay. Some items are added to the game files in an update, but aren't actually made available until a subsequent update unlocks them.",
    }),
  ),
  url: t.Optional(
    t.String({
      example: 'https://nookipedia.com/wiki/Item:Axe_(New_Horizons)',
      description: 'Link the the respective Nookipedia article.',
    }),
  ),
  uses: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 100,
      description: 'How many times the tool can be used before breaking.',
    }),
  ),
  variations: t.Optional(
    t.Array(t.Object({ image_url: t.Optional(t.String()), variation: t.Optional(t.String()) }), {
      example: [{ image_url: 'https://dodo.ac/np/images/f/fa/Axe_NH_Icon.png', variation: '' }],
      description:
        'An array of objects, each object representing a variation of the tool. Tools that has no variations (only one version) will have a single variation object with the image URL and colors, but the `variation` field will be empty. Tools with multiple variations will have the `variation` fields defined with the name of each variation.',
    }),
  ),
  version_added: t.Optional(
    t.String({
      example: '1.0.0',
      description:
        'The version of *New Horizons* that the item was added. Items that were included at the game\'s launch have version "1.0.0".',
    }),
  ),
})

export const VillagerSchema = t.Object({
  alt_name: t.Optional(
    t.String({
      example: '',
      description:
        'A previous name for the villager. A very small number of villagers changed names between earlier games, such as Sally being known as Hazel in the original game.',
    }),
  ),
  appearances: t.Optional(
    t.Array(
      t.UnionEnum(['DNM', 'AC', 'E_PLUS', 'WW', 'CF', 'NL', 'WA', 'NH', 'FILM', 'HHD', 'PC'], {
        default: undefined,
      }),
      {
        example: ['DNM', 'AC', 'E_PLUS', 'WW', 'CF', 'NL', 'WA', 'NH', 'HHD', 'PC'],
        description:
          'List of official media the villager appeared in. `DNM` is *Doubutsu no Mori* for the Nintendo 64 (Japan-exclusive); `AC` is *Animal Crossing* for GameCube; `E_PLUS` is *Doubutsu no Mori e+* for GameCube (expanded port of AC, Japan-exclusive); `WW` is *Wild World* for the DS; `CF` is *City Folk* for Wii; `NL` is *New Leaf* for 3DS; `WA` is *Welcome amiibo*, the *New Leaf* expansion; `NH` is *New Horizons* for Switch; `FILM` is the *Doubutsu no Mori* Japan-exclusive film; `HHD` is *Happy Home Designer* for the Wii; and `PC` is *Pocket Camp* for mobile.',
      },
    ),
  ),
  birthday_day: t.Optional(
    t.String({
      example: '13',
      description:
        "Birthday day of the villager. Note that villager birthdays were not introduced until *Wild World*. For villagers who didn't appear in *Wild World* or any later games, this field will be an empty string.",
    }),
  ),
  birthday_month: t.Optional(
    t.String({
      example: 'February',
      description:
        "Birthday month of the villager. Note that villager birthdays were not introduced until *Wild World*. For villagers who didn't appear in *Wild World* or any later games, this field will be an empty string.",
    }),
  ),
  clothing: t.Optional(
    t.String({
      example: 'Simple Parka',
      description:
        "The villager's default clothing. This will be the clothing from the latest game (i.e. if the villager had varying phrases between *Wild World* and *New Horizons*, this will be the *New Horizons* clothing).",
    }),
  ),
  debut: t.Optional(
    t.UnionEnum(['DNM', 'AC', 'E_PLUS', 'WW', 'CF', 'NL', 'WA', 'NH', 'FILM', 'HHD', 'PC'], {
      example: 'DNM',
      description:
        'The first *Animal Crossing* game the villager appeared in. `DNM` is *Doubutsu no Mori* for the Nintendo 64 (Japan-exclusive); `AC` is *Animal Crossing* for GameCube; `E_PLUS` is *Doubutsu no Mori e+* for GameCube (expanded port of AC, Japan-exclusive); `WW` is *Wild World* for the DS; `CF` is *City Folk* for Wii; `NL` is *New Leaf* for 3DS; `WA` is *Welcome amiibo*, the *New Leaf* expansion; `NH` is *New Horizons* for Switch; `FILM` is the *Doubutsu no Mori* Japan-exclusive film; `HHD` is *Happy Home Designer* for the Wii; and `PC` is *Pocket Camp* for mobile.',
      default: undefined,
    }),
  ),
  gender: t.Optional(
    t.UnionEnum(['Male', 'Female'], {
      example: 'Male',
      description: 'Gender of the villager. In *Animal Crossing*, only male and female are used.',
      default: undefined,
    }),
  ),
  id: t.Optional(
    t.String({
      example: 'flg01',
      description:
        "The game's internal identifier for the villager. Not all villagers have IDs; villagers who appeared in any game including or after *Wild World* have a consistent ID between games.",
    }),
  ),
  image_url: t.Optional(
    t.String({
      example: 'https://dodo.ac/np/images/9/94/Ribbot_NH.png',
      description:
        "Image of the villager from the latest game the villager appeared in. dodo.ac is Nookipedia's CDN server.",
    }),
  ),
  islander: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Whether the villager was an island in *Animal Crossing* for GameCube. Only a small number of villagers (36) were islanders.',
    }),
  ),
  name: t.Optional(t.String({ example: 'Ribbot', description: 'Name of the villager.' })),
  nh_details: t.Optional(
    t.Object(
      {
        catchphrase: t.Optional(
          t.String({
            example: 'zzrrbbit',
            description: 'The default phrase a villager will use when speaking to the player.',
          }),
        ),
        clothing: t.Optional(
          t.String({
            example: 'Simple Parka',
            description: 'The default clothing that the villager wears.',
          }),
        ),
        clothing_variation: t.Optional(
          t.String({
            example: 'Light Blue',
            description: 'The variation of the clothing (usually a color).',
          }),
        ),
        fav_colors: t.Optional(
          t.Array(t.String(), {
            example: ['Blue', 'Aqua'],
            description:
              "The villager's favorite colors (giving the villager a gift with one of their favorite colors increases friendship points).",
          }),
        ),
        fav_styles: t.Optional(
          t.Array(t.String(), {
            example: ['Simple', 'Active'],
            description: "The villager's favorite clothing styles.",
          }),
        ),
        hobby: t.Optional(
          t.UnionEnum(['Education', 'Fashion', 'Fitness', 'Music', 'Nature', 'Play'], {
            example: 'Fitness',
            description:
              "The villager's primary hobby, which determines most of the activities they will do around the island (e.g. education villagers will frequently read books and visit the museum). Learn more at https://nookipedia.com/wiki/Hobbies",
            default: undefined,
          }),
        ),
        house_exterior_url: t.Optional(
          t.String({
            example: 'https://dodo.ac/np/images/4/42/House_of_Ribbot_NH_Model.png',
            description:
              "A rendered model of the villager's house exterior. Note that this is not an official Nintendo asset, but a render based of the in-game model.",
          }),
        ),
        house_flooring: t.Optional(
          t.String({
            example: 'Future-Tech Flooring',
            description: "The flooring in the villager's house.",
          }),
        ),
        house_interior_url: t.Optional(
          t.String({
            example: 'https://dodo.ac/np/images/8/86/House_of_Ribbot_NH.png',
            description: "A screenshot of the villager's house interior.",
          }),
        ),
        house_music: t.Optional(
          t.String({
            example: 'K.K. Technopop',
            description: "The music in the villager's house.",
          }),
        ),
        house_music_note: t.Optional(
          t.String({
            example: '',
            description:
              'Any notes about the villager\'s music. If populated, this is usually "Does not contain a stereo initially", meaning that the villager\'s house will not play music unless provided with a stereo.',
          }),
        ),
        house_wallpaper: t.Optional(
          t.String({
            example: 'Circuit-Board Wall',
            description: "The wallpaper in the villager's house.",
          }),
        ),
        icon_url: t.Optional(
          t.String({
            example: 'https://dodo.ac/np/images/8/87/Ribbot_NH_Villager_Icon.png',
            description:
              "The villager's icon of their head. See https://nookipedia.com/wiki/Category:New_Horizons_character_icons for full list.",
          }),
        ),
        image_url: t.Optional(
          t.String({
            example: 'https://dodo.ac/np/images/9/94/Ribbot_NH.png',
            description: 'Image of the villager from *New Horizons*.',
          }),
        ),
        photo_url: t.Optional(
          t.String({
            example: 'https://dodo.ac/np/images/0/03/RibbotPicACNH.png',
            description:
              "The villager's photo, received by the player after attaining a certain friendship level. See https://nookipedia.com/wiki/Category:New_Horizons_pictures for full list.",
          }),
        ),
        quote: t.Optional(
          t.String({
            example: 'Never rest, never rust.',
            description: "The villager's quote, as found on the back of their in-game photo.",
          }),
        ),
        'sub-personality': t.Optional(
          t.UnionEnum(['A', 'B'], {
            example: 'B',
            description:
              'Each personality in *New Horizons* has two sub-personalities, currently referred to as just A and B. The effect of a sub-personality is currently unknown.',
            default: undefined,
          }),
        ),
      },
      {
        description:
          'An object that holds villager data specific to *New Horizons*. If the villager does not appear in *New Horizons*, this field will be set to null.',
      },
    ),
  ),
  personality: t.Optional(
    t.UnionEnum(['Cranky', 'Jock', 'Lazy', 'Normal', 'Peppy', 'Sisterly', 'Smug', 'Snooty'], {
      example: 'Jock',
      description:
        "The villager's personality. Note that there are no official in-game personality names; these are names that are commonly used by the community. In the case of 'sisterly', other common names include 'big sis' and 'uchi'.",
      default: undefined,
    }),
  ),
  phrase: t.Optional(
    t.String({
      example: 'zzrrbbit',
      description:
        "The villager's default phrase they use throughout conversation. This will be the phrase from the latest game (i.e. if the villager had varying phrases between *Wild World* and *New Horizons*, this will be the *New Horizons* quote).",
    }),
  ),
  prev_phrases: t.Optional(
    t.Array(t.String(), {
      example: ['toady'],
      description: 'Any phrases used in previous *Animal Crossing* installations. May be empty.',
    }),
  ),
  quote: t.Optional(
    t.String({
      example: 'Never rest, never rust.',
      description:
        "The villager's quote as it appears on the back of their in-game portrait item. This will be the quote from the latest game (i.e. if the villager had varying quotes between *Wild World* and *New Horizons*, this will be the *New Horizons* quote). For villagers from older games that do not have a quote, this field will be an empty string.",
    }),
  ),
  sign: t.Optional(
    t.UnionEnum(
      [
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
      ],
      {
        example: 'Aquarius',
        description: "The villager's astrological star sign.",
        default: undefined,
      },
    ),
  ),
  species: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { example: 'Frog', description: "The villager's species.", default: undefined },
    ),
  ),
  text_color: t.Optional(
    t.String({
      example: '5e5e5e',
      description:
        "The HTML color code of the text of the villager's name badge that appears above their dialogue box when spoken to in-game. Note that to date, only *New Horizons* villagers have this field populated.",
    }),
  ),
  title_color: t.Optional(
    t.String({
      example: 'bfbfbf',
      description:
        "The HTML color code of the background of the villager's name badge that appears above their dialogue box when spoken to in-game. Note that to date, only *New Horizons* villagers have this field populated. This field may be useful for styling, such as the accent color for a Discord embed.",
    }),
  ),
  url: t.Optional(
    t.String({
      example: 'https://nookipedia.com/wiki/Ribbot',
      description: 'Link to the respective Nookipedia article.',
    }),
  ),
})
