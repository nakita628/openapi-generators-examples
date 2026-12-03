import { Type, type Static } from 'typebox'

export const Error400Schema = Type.Object(
  {
    details: Type.Optional(
      Type.String({
        description:
          'A more in-depth description of the issue, including parameters and/or error text when available.',
        examples: ['Provided month filter jonuary was not recognized as a valid month.'],
      }),
    ),
    title: Type.Optional(
      Type.String({
        description: 'A brief title describing the error.',
        examples: ['Failed to identify the provided month filter.'],
      }),
    ),
  },
  { ref: 'Error400', description: 'Bad request (often an invalid input).' },
)

export type Error400 = Static<typeof Error400Schema>

export const Error401Schema = Type.Object(
  {
    details: Type.Optional(
      Type.String({
        description:
          'A more in-depth description of the issue, including parameters and/or error text when available.',
        examples: ['UUID is either missing or invalid; or, unspecified server occured.'],
      }),
    ),
    title: Type.Optional(
      Type.String({
        description: 'A brief title describing the error.',
        examples: ['Failed to validate UUID.'],
      }),
    ),
  },
  { ref: 'Error401', description: 'Unauthorized.' },
)

export type Error401 = Static<typeof Error401Schema>

export const Error404Schema = Type.Object(
  {
    details: Type.Optional(
      Type.String({
        description:
          'A more in-depth description of the issue, including parameters and/or error text when available.',
        examples: [
          'MediaWiki Cargo request succeeded by nothing was returned for the parameters: {}',
        ],
      }),
    ),
    title: Type.Optional(
      Type.String({
        description: 'A brief title describing the error.',
        examples: ['No data was found for the given query.'],
      }),
    ),
  },
  { ref: 'Error404', description: 'Not found.' },
)

export type Error404 = Static<typeof Error404Schema>

export const Error500Schema = Type.Object(
  {
    details: Type.Optional(
      Type.String({
        description:
          'A more in-depth description of the issue, including parameters and/or error text when available.',
        examples: ['Details unknown.'],
      }),
    ),
    title: Type.Optional(
      Type.String({
        description: 'A brief title describing the error.',
        examples: ['API experienced a fatal error.'],
      }),
    ),
  },
  { ref: 'Error500', description: 'Internal server error.' },
)

export type Error500 = Static<typeof Error500Schema>

export const NHArtworkSchema = Type.Object(
  {
    art_name: Type.Optional(
      Type.String({
        description: 'The name of the real-life analog to the artwork.',
        examples: ['Vitruvian Man'],
      }),
    ),
    art_style: Type.Optional(
      Type.String({
        description: 'The art style of the artwork.',
        examples: ['Pen and ink on paper'],
      }),
    ),
    authenticity: Type.Optional(
      Type.String({
        description: 'The description of the difference between real and fake, if there is one',
        examples: [
          'If there is a coffee stain in the top right corner, it is fake. If there is no stain, it is genuine. The forgery has a key taped to the back of the canvas.',
        ],
      }),
    ),
    author: Type.Optional(
      Type.String({
        description: 'The author of the real-life analog to the artwork.',
        examples: ['Leonardo da Vinci'],
      }),
    ),
    availability: Type.Optional(
      Type.String({
        description: 'The availability of the artwork.',
        examples: ["Jolly Redd's Treasure Trawler"],
      }),
    ),
    buy: Type.Optional(
      Type.Integer({
        description: 'The number of Bells the artwork may be purchased for.',
        examples: [4980],
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'The description of the artwork.',
        examples: [
          'This drawing is based on the &quot;ideal&quot; human-body ratio, as stated in &quot;De architectura.&quot; &quot;De architectura&quot; was a treatise by Vitruvius, an architect from the early 1st century BCE.',
        ],
      }),
    ),
    fake_image_url: Type.Optional(
      Type.String({
        description: 'Image of the fake artwork, if it exists.',
        examples: ['https://dodo.ac/np/images/1/13/Academic_Painting_%28Forgery%29_NH_Icon.png'],
      }),
    ),
    has_fake: Type.Optional(
      Type.Boolean({ description: 'Whether the artwork has a fake or not.', examples: [true] }),
    ),
    image_url: Type.Optional(
      Type.String({
        description: "Image of the real artwork. dodo.ac is Nookipedia's CDN server.",
        examples: ['https://dodo.ac/np/images/e/e8/Academic_Painting_NH_Icon.png'],
      }),
    ),
    length: Type.Optional(
      Type.Number({ description: 'The length of the artwork.', examples: [1] }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Name of the artwork.', examples: ['Academic Painting'] }),
    ),
    sell: Type.Optional(
      Type.Integer({
        description:
          "The number of Bells the artwork can be sold to Nook's store for, when it is genuine.",
        examples: [1245],
      }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'Link to the respective Nookipedia article.',
        examples: ['https://nookipedia.com/wiki/Academic_Painting'],
      }),
    ),
    width: Type.Optional(Type.Number({ description: 'The width of the artwork.', examples: [1] })),
    year: Type.Optional(
      Type.String({
        description: 'The year that the real-life analog was made.',
        examples: ['circa 1487'],
      }),
    ),
  },
  { ref: 'NHArtwork' },
)

export type NHArtwork = Static<typeof NHArtworkSchema>

export const NHBugSchema = Type.Object(
  {
    catchphrases: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'An array of possible catchphrases the player says after catching the bug. Most critters have just one, but some can have multiple.',
        examples: [["I caught a grasshopper! They're a grass act!"]],
      }),
    ),
    image_url: Type.Optional(
      Type.String({
        description: "Image of the bug. dodo.ac is Nookipedia's CDN server.",
        examples: ['https://dodo.ac/np/images/3/37/Grasshopper_NH_Icon.png'],
      }),
    ),
    location: Type.Optional(
      Type.String({
        description: 'Short descriptor of where the bug can be found.',
        examples: ['On the ground'],
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Name of the bug.', examples: ['Grasshopper'] }),
    ),
    north: Type.Optional(
      Type.Object(
        {
          availability_array: Type.Optional(
            Type.Array(
              Type.Object({
                months: Type.Optional(Type.String()),
                time: Type.Optional(Type.String()),
              }),
              {
                description:
                  'An array of objects, each object holding a months string and the time the critter is availabile during the specified month(s) in the northern hemisphere. Most critters will have just one object. A small number of critters have variable time availability in which case this array will have multiple objects.',
                examples: [[{ months: 'Jul – Sep', time: '8 AM – 5 PM' }]],
              },
            ),
          ),
          months: Type.Optional(
            Type.String({
              description:
                'The months the bug is available for in the Northern hemisphere. If all year, value will be `"All year"`.',
              examples: ['Jul – Sep'],
            }),
          ),
          months_array: Type.Optional(
            Type.Array(Type.Integer(), {
              description:
                'An array of integers representing the months the bug is available in the Northern hemisphere.',
              examples: [[7, 8, 9]],
            }),
          ),
          times_by_month: Type.Optional(
            Type.Object(
              {
                '1': Type.Optional(Type.String()),
                '2': Type.Optional(Type.String()),
                '3': Type.Optional(Type.String()),
                '4': Type.Optional(Type.String()),
                '5': Type.Optional(Type.String()),
                '6': Type.Optional(Type.String()),
                '7': Type.Optional(Type.String()),
                '8': Type.Optional(Type.String()),
                '9': Type.Optional(Type.String()),
                '10': Type.Optional(Type.String()),
                '11': Type.Optional(Type.String()),
                '12': Type.Optional(Type.String()),
              },
              {
                description:
                  'An object with twelve numerical keys, each representing a month (`"1"` for January, `"2"` for February, etc.). The value is the times the critter is available during that month. If the critter is unavailable in a month, the value will be `"NA"`.',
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
              },
            ),
          ),
        },
        { description: 'When you can catch the bug in the Northern hemisphere.' },
      ),
    ),
    number: Type.Optional(
      Type.Integer({
        description: 'In-game bug number, marking position in the Critterpedia.',
        examples: [19],
      }),
    ),
    rarity: Type.Optional(
      Type.String({
        description:
          'How rare the bug is. Note that this field is currently empty for most bugs as we do not yet know how exactly bug rarities are calculated in the game code.',
        examples: ['Uncommon'],
      }),
    ),
    render_url: Type.Optional(
      Type.String({
        description: "Render of the bug. dodo.ac is Nookipedia's CDN server.",
        examples: ['https://dodo.ac/np/images/1/1d/Grasshopper_NH.png'],
      }),
    ),
    sell_flick: Type.Optional(
      Type.Integer({
        description:
          'The number of Bells the bug can be sold to Flick for. This value is always 1.5x that of `sell_nook`.',
        examples: [240],
      }),
    ),
    sell_nook: Type.Optional(
      Type.Integer({
        description: "The number of Bells the bug can be sold to Nook's store for.",
        examples: [160],
      }),
    ),
    south: Type.Optional(
      Type.Object(
        {
          availability_array: Type.Optional(
            Type.Array(
              Type.Object({
                months: Type.Optional(Type.String()),
                time: Type.Optional(Type.String()),
              }),
              {
                description:
                  'An array of objects, each object holding a months string and the time the critter is availabile during the specified month(s) in the southern hemisphere. Most critters will have just one object. A small number of critters have variable time availability in which case this array will have multiple objects.',
                examples: [[{ months: 'Jan – Mar', time: '8 AM – 5 PM' }]],
              },
            ),
          ),
          months: Type.Optional(
            Type.String({
              description:
                'The months the bug is available for in the Southern hemisphere. If all year, value will be `"All year"`.',
              examples: ['Jan – Mar'],
            }),
          ),
          months_array: Type.Optional(
            Type.Array(Type.Integer(), {
              description:
                'An array of integers representing the months the bug is available in the Southern hemisphere.',
              examples: [[1, 2, 3]],
            }),
          ),
          times_by_month: Type.Optional(
            Type.Object(
              {
                '1': Type.Optional(Type.String()),
                '2': Type.Optional(Type.String()),
                '3': Type.Optional(Type.String()),
                '4': Type.Optional(Type.String()),
                '5': Type.Optional(Type.String()),
                '6': Type.Optional(Type.String()),
                '7': Type.Optional(Type.String()),
                '8': Type.Optional(Type.String()),
                '9': Type.Optional(Type.String()),
                '10': Type.Optional(Type.String()),
                '11': Type.Optional(Type.String()),
                '12': Type.Optional(Type.String()),
              },
              {
                description:
                  'An object with twelve numerical keys, each representing a month (`"1"` for January, `"2"` for February, etc.). The value is the times the critter is available during that month. If the critter is unavailable in a month, the value will be `"NA"`.',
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
              },
            ),
          ),
        },
        { description: 'When you can catch the bug in the Southern hemisphere.' },
      ),
    ),
    tank_length: Type.Optional(
      Type.Number({
        description: 'The length of the tank when the bug is placed as a furniture item.',
        examples: [1],
      }),
    ),
    tank_width: Type.Optional(
      Type.Number({
        description: 'The width of the tank when the bug is placed as a furniture item.',
        examples: [1],
      }),
    ),
    total_catch: Type.Optional(
      Type.Integer({
        description:
          'The total number of bug the player has to have caught before this bug will start spawning.',
        examples: [0],
      }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'Link to the respective Nookipedia article.',
        examples: ['https://nookipedia.com/wiki/Grasshopper'],
      }),
    ),
  },
  { ref: 'NHBug' },
)

export type NHBug = Static<typeof NHBugSchema>

export const NHClothingSchema = Type.Object(
  {
    availability: Type.Optional(
      Type.Array(
        Type.Object({ from: Type.Optional(Type.String()), note: Type.Optional(Type.String()) }),
        {
          description:
            'Where the clothing may be obtained from (could be multiple sources). `from` is a brief description of the source; `note`, when provided, provides additional details.',
          examples: [[{ from: 'Able Sisters', note: '' }]],
        },
      ),
    ),
    buy: Type.Optional(
      Type.Array(
        Type.Object({
          currency: Type.Optional(Type.String()),
          price: Type.Optional(Type.Integer()),
        }),
        {
          description:
            'An array of prices, for when the item may be purchased with Bells, Nook Miles, etc..',
          examples: [[{ currency: 'Bells', price: 490 }]],
        },
      ),
    ),
    category: Type.Optional(
      Type.Union(
        [
          Type.Literal('Tops'),
          Type.Literal('Bottoms'),
          Type.Literal('Dress-up'),
          Type.Literal('Headwear'),
          Type.Literal('Accessories'),
          Type.Literal('Socks'),
          Type.Literal('Shoes'),
          Type.Literal('Bags'),
          Type.Literal('Umbrellas'),
        ],
        {
          description: "The category of item as shown in the player's inventory.",
          examples: ['Accessories'],
        },
      ),
    ),
    label_themes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('Comfy'),
          Type.Literal('Everyday'),
          Type.Literal('Fairy tale'),
          Type.Literal('Formal'),
          Type.Literal('Goth'),
          Type.Literal('Outdoorsy'),
          Type.Literal('Party'),
          Type.Literal('Sporty'),
          Type.Literal('Theatrical'),
          Type.Literal('Vacation'),
          Type.Literal('Work'),
        ]),
        {
          description:
            "The clothing's Label theme(s). This is used for completing the requested outfit theme for [Label](https://nookipedia.com/wiki/Label) when she visits the player's island.",
          examples: [['Party']],
        },
      ),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the clothing.', examples: ['3D Glasses'] }),
    ),
    notes: Type.Optional(
      Type.String({
        description:
          'Any additional miscellaneous information about the clothing, such as a name change from a past update.',
        examples: [''],
      }),
    ),
    seasonality: Type.Optional(
      Type.String({
        description: 'The time of the year that the clothing is available.',
        examples: ['All year'],
      }),
    ),
    sell: Type.Optional(
      Type.Integer({
        description: 'The number of Bells the clothing can be sold to the store for.',
        examples: [122],
      }),
    ),
    styles: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('Active'),
          Type.Literal('Cool'),
          Type.Literal('Cute'),
          Type.Literal('Elegant'),
          Type.Literal('Gorgeous'),
          Type.Literal('Simple'),
        ]),
        {
          description: "The clothing's style(s). Styles are used for gifting villagers.",
          examples: [['Active']],
        },
      ),
    ),
    unlocked: Type.Optional(
      Type.Boolean({
        description:
          "Whether the item is available through legitimate gameplay. Some items are added to the game files in an update, but aren't actually made available until a subsequent update unlocks them.",
        examples: [true],
      }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'Link to the respective Nookipedia article.',
        examples: ['https://nookipedia.com/wiki/Item:3D_Glasses_(New_Horizons)'],
      }),
    ),
    variation_total: Type.Optional(
      Type.Union(
        [
          Type.Literal(0),
          Type.Literal(1),
          Type.Literal(2),
          Type.Literal(3),
          Type.Literal(4),
          Type.Literal(5),
          Type.Literal(6),
          Type.Literal(7),
          Type.Literal(8),
        ],
        {
          description: 'The total number of variations the clothing has, between 0 and 8.',
          examples: [2],
        },
      ),
    ),
    variations: Type.Optional(
      Type.Array(
        Type.Object({
          colors: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('Aqua'),
                Type.Literal('Beige'),
                Type.Literal('Black'),
                Type.Literal('Blue'),
                Type.Literal('Brown'),
                Type.Literal('Colorful'),
                Type.Literal('Gray'),
                Type.Literal('Green'),
                Type.Literal('Orange'),
                Type.Literal('Pink'),
                Type.Literal('Purple'),
                Type.Literal('Red'),
                Type.Literal('White'),
                Type.Literal('Yellow'),
              ]),
            ),
          ),
          image_url: Type.Optional(Type.String()),
          variation: Type.Optional(Type.String()),
        }),
        {
          description:
            'An array of objects, each object representing a variation of the clothing. Clothing that has no variations (only one version) will have a single variation object with the image URL and colors, but the `variation` field will be empty. Clothing with multiple variations will have the `variation` fields defined with the name of each variation.',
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
        },
      ),
    ),
    version_added: Type.Optional(
      Type.String({
        description:
          'The version of *New Horizons* that the item was added. Items that were included at the game\'s launch have version "1.0.0".',
        examples: ['1.0.0'],
      }),
    ),
    vill_equip: Type.Optional(
      Type.Boolean({ description: 'Whether villagers may equip this item.', examples: [true] }),
    ),
  },
  { ref: 'NHClothing' },
)

export type NHClothing = Static<typeof NHClothingSchema>

export const NHEventSchema = Type.Object(
  {
    date: Type.Optional(
      Type.String({
        description: 'The date of the event in YYYY-MM-DD format.',
        examples: ['2021-05-01'],
      }),
    ),
    event: Type.Optional(
      Type.String({
        description: 'The description of the event.',
        examples: ['May Day event begins'],
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('Event'),
          Type.Literal('Nook Shopping'),
          Type.Literal('Recipes'),
          Type.Literal('Birthday'),
        ],
        {
          description:
            'The type of event. "Event" is a festivity the player can take part in. "Nook Shopping" refers to the [seasonal events](https://nookipedia.com/wiki/Nook_Shopping_seasonal_event) in which exclusive item(s) are available via []Nook Shopping](https://nookipedia.com/wiki/Nook_Shopping). "Recipes" refers to the start or end of certain recipes being available. "Birthday" refers to the birthday of a villager or special character.',
          examples: ['Event'],
        },
      ),
    ),
    url: Type.Optional(
      Type.String({
        description: 'Link to the respective Nookipedia article for the event.',
        examples: ['https://nookipedia.com/wiki/May_Day'],
      }),
    ),
  },
  { ref: 'NHEvent' },
)

export type NHEvent = Static<typeof NHEventSchema>

export const NHFishSchema = Type.Object(
  {
    catchphrases: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'An array of possible catchphrases the player says after catching the fish. Most critters have just one, but some can have multiple.',
        examples: [["I caught a cherry salmon! It's the perfect topper for a marlin sundae!"]],
      }),
    ),
    image_url: Type.Optional(
      Type.String({
        description: "Image of the fish. dodo.ac is Nookipedia's CDN server.",
        examples: ['https://dodo.ac/np/images/d/db/Cherry_Salmon_NH_Icon.png'],
      }),
    ),
    location: Type.Optional(
      Type.String({
        description: 'Short descriptor of where the fish can be found.',
        examples: ['River (clifftop)'],
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Name of the fish.', examples: ['Cherry Salmon'] }),
    ),
    north: Type.Optional(
      Type.Object(
        {
          availability_array: Type.Optional(
            Type.Array(
              Type.Object({
                months: Type.Optional(Type.String()),
                time: Type.Optional(Type.String()),
              }),
              {
                description:
                  'An array of objects, each object holding a months string and the time the critter is availabile during the specified month(s) in the northern hemisphere. Most critters will have just one object. A small number of critters have variable time availability in which case this array will have multiple objects.',
                examples: [
                  [
                    { months: 'Mar – Jun', time: '4 PM – 9 AM' },
                    { months: 'Sep – Nov', time: 'All day' },
                  ],
                ],
              },
            ),
          ),
          months: Type.Optional(
            Type.String({
              description:
                'The months the fish is available for in the Northern hemisphere. If all year, value will be `"All year"`.',
              examples: ['Mar – Jun; Sep – Nov'],
            }),
          ),
          months_array: Type.Optional(
            Type.Array(Type.Integer(), {
              description:
                'An array of integers representing the months the fish is available in the Northern hemisphere.',
              examples: [[3, 4, 5, 6, 9, 10, 11]],
            }),
          ),
          times_by_month: Type.Optional(
            Type.Object(
              {
                '1': Type.Optional(Type.String()),
                '2': Type.Optional(Type.String()),
                '3': Type.Optional(Type.String()),
                '4': Type.Optional(Type.String()),
                '5': Type.Optional(Type.String()),
                '6': Type.Optional(Type.String()),
                '7': Type.Optional(Type.String()),
                '8': Type.Optional(Type.String()),
                '9': Type.Optional(Type.String()),
                '10': Type.Optional(Type.String()),
                '11': Type.Optional(Type.String()),
                '12': Type.Optional(Type.String()),
              },
              {
                description:
                  'An object with twelve numerical keys, each representing a month (`"1"` for January, `"2"` for February, etc.). The value is the times the critter is available during that month. If the critter is unavailable in a month, the value will be `"NA"`.',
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
              },
            ),
          ),
        },
        { description: 'When you can catch the fish in the Northern hemisphere.' },
      ),
    ),
    number: Type.Optional(
      Type.Integer({
        description: 'In-game fish number, marking position in the Critterpedia.',
        examples: [27],
      }),
    ),
    rarity: Type.Optional(
      Type.String({
        description:
          'How rare the fish is. Note that this field is currently empty for most fish as we do not yet know how exactly fish rarities are calculated in the game code.',
        examples: ['Uncommon'],
      }),
    ),
    render_url: Type.Optional(
      Type.String({
        description: "Render of the fish. dodo.ac is Nookipedia's CDN server.",
        examples: ['https://dodo.ac/np/images/c/c0/Cherry_Salmon_NH.png'],
      }),
    ),
    sell_cj: Type.Optional(
      Type.Integer({
        description:
          'The number of Bells the fish can be sold to C.J. for. This value is always 1.5x that of `sell_nook`.',
        examples: [1500],
      }),
    ),
    sell_nook: Type.Optional(
      Type.Integer({
        description: "The number of Bells the fish can be sold to Nook's store for.",
        examples: [1000],
      }),
    ),
    shadow_size: Type.Optional(
      Type.Union(
        [
          Type.Literal('X-Small'),
          Type.Literal('Small'),
          Type.Literal('Medium'),
          Type.Literal('Medium w/Fin'),
          Type.Literal('Large'),
          Type.Literal('Large w/Fin'),
          Type.Literal('X-Large'),
          Type.Literal('XX-Large'),
          Type.Literal('Long'),
        ],
        { description: "The size of the fish's shadow.", examples: ['Small'] },
      ),
    ),
    south: Type.Optional(
      Type.Object(
        {
          availability_array: Type.Optional(
            Type.Array(
              Type.Object({
                months: Type.Optional(Type.String()),
                time: Type.Optional(Type.String()),
              }),
              {
                description:
                  'An array of objects, each object holding a months string and the time the critter is availabile during the specified month(s) in the southern hemisphere. Most critters will have just one object. A small number of critters have variable time availability in which case this array will have multiple objects.',
                examples: [
                  [
                    { months: 'Sep – Dec', time: '4 PM – 9 AM' },
                    { months: 'Mar – May', time: 'All day' },
                  ],
                ],
              },
            ),
          ),
          months: Type.Optional(
            Type.String({
              description:
                'The months the fish is available for in the Southern hemisphere. If all year, value will be `"All year"`.',
              examples: ['Mar – May; Sep – Dec'],
            }),
          ),
          months_array: Type.Optional(
            Type.Array(Type.Integer(), {
              description:
                'An array of integers representing the months the fish is available in the Southern hemisphere.',
              examples: [[3, 4, 5, 9, 10, 11, 12]],
            }),
          ),
          times_by_month: Type.Optional(
            Type.Object(
              {
                '1': Type.Optional(Type.String()),
                '4': Type.Optional(Type.String()),
                '5': Type.Optional(Type.String()),
                '6': Type.Optional(Type.String()),
                '7': Type.Optional(Type.String()),
                '8': Type.Optional(Type.String()),
                '9': Type.Optional(Type.String()),
                '10': Type.Optional(Type.String()),
                '11': Type.Optional(Type.String()),
                '12': Type.Optional(Type.String()),
                "2'": Type.Optional(Type.String()),
                "3'": Type.Optional(Type.String()),
              },
              {
                description:
                  'An object with twelve numerical keys, each representing a month (`"1"` for January, `"2"` for February, etc.). The value is the times the critter is available during that month. If the critter is unavailable in a month, the value will be `"NA"`.',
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
              },
            ),
          ),
        },
        { description: 'When you can catch the fish in the Southern hemisphere.' },
      ),
    ),
    tank_length: Type.Optional(
      Type.Number({
        description: 'The length of the tank when the fish is placed as a furniture item.',
        examples: [1],
      }),
    ),
    tank_width: Type.Optional(
      Type.Number({
        description: 'The width of the tank when the fish is placed as a furniture item.',
        examples: [1],
      }),
    ),
    total_catch: Type.Optional(
      Type.Integer({
        description:
          'The total number of fish the player has to have caught before this fish will start spawning.',
        examples: [100],
      }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'Link to the respective Nookipedia article.',
        examples: ['https://nookipedia.com/wiki/Cherry Salmon'],
      }),
    ),
  },
  { ref: 'NHFish' },
)

export type NHFish = Static<typeof NHFishSchema>

export const NHFossilGroupSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'A description of the fossil group.',
        examples: [
          'Ahem. Yes. The Spinosaurus was a very large, carnivorous dinosaur, roughly the size of a T. Rex. Unlike its more famous cousin, however, Spinosaurus seems to have spent a great deal of time in water. Similar to modern crocodiles, this creature lived on a diet of fish AND land-dwelling animals. Personally, I am simply relieved that it did not seek FLYING prey.',
        ],
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the fossil group.', examples: ['Spinosaurus'] }),
    ),
    room: Type.Optional(
      Type.Integer({
        description: "The room where the fossil group can be found in the museum's fossil section.",
        examples: [2],
      }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'Link to the respective Nookipedia article.',
        examples: ['https://nookipedia.com/wiki/Spinosaurus'],
      }),
    ),
  },
  { ref: 'NHFossilGroup' },
)

export type NHFossilGroup = Static<typeof NHFossilGroupSchema>

export const NHFossilGroupWithIndividualFossilsSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'A description of the fossil group.',
        examples: [
          'Ahem. Yes. The Spinosaurus was a very large, carnivorous dinosaur, roughly the size of a T. Rex. Unlike its more famous cousin, however, Spinosaurus seems to have spent a great deal of time in water. Similar to modern crocodiles, this creature lived on a diet of fish AND land-dwelling animals. Personally, I am simply relieved that it did not seek FLYING prey.',
        ],
      }),
    ),
    fossils: Type.Optional(
      Type.Array(
        Type.Object({
          colors: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('Aqua'),
                Type.Literal('Beige'),
                Type.Literal('Black'),
                Type.Literal('Blue'),
                Type.Literal('Brown'),
                Type.Literal('Colorful'),
                Type.Literal('Gray'),
                Type.Literal('Green'),
                Type.Literal('Orange'),
                Type.Literal('Pink'),
                Type.Literal('Purple'),
                Type.Literal('Red'),
                Type.Literal('White'),
                Type.Literal('Yellow'),
              ]),
            ),
          ),
          fossil_group: Type.Optional(Type.String()),
          hha_base: Type.Optional(Type.Integer()),
          image_url: Type.Optional(Type.String()),
          interactable: Type.Optional(Type.Boolean()),
          length: Type.Optional(Type.Integer()),
          name: Type.Optional(Type.String({ examples: ['Spino Skull'] })),
          sell: Type.Optional(Type.Integer()),
          url: Type.Optional(Type.String()),
          width: Type.Optional(Type.Integer()),
        }),
        {
          description:
            'An array of objects, each object representing a fossil that belongs to the given group.',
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
        },
      ),
    ),
    matched: Type.Optional(
      Type.Object({
        name: Type.Optional(
          Type.String({
            description: 'The name of the fossil or fossil group that matched the given query.',
            examples: ['Spino Skull'],
          }),
        ),
        type: Type.Optional(
          Type.String({
            description:
              'If the query given was a fossil group, `group` would be returned. Otherwise, `individual` is returned.',
            examples: ['individual'],
          }),
        ),
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the fossil group.', examples: ['Spinosaurus'] }),
    ),
    room: Type.Optional(
      Type.Integer({
        description: "The room where the fossil group can be found in the museum's fossil section.",
        examples: [2],
      }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'Link to the respective Nookipedia article.',
        examples: ['https://nookipedia.com/wiki/Spinosaurus'],
      }),
    ),
  },
  { ref: 'NHFossilGroupWithIndividualFossils' },
)

export type NHFossilGroupWithIndividualFossils = Static<
  typeof NHFossilGroupWithIndividualFossilsSchema
>

export const NHFossilGroupWithIndividualFossilsNoMatchedSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'A description of the fossil group.',
        examples: [
          'Ahem. Yes. The Spinosaurus was a very large, carnivorous dinosaur, roughly the size of a T. Rex. Unlike its more famous cousin, however, Spinosaurus seems to have spent a great deal of time in water. Similar to modern crocodiles, this creature lived on a diet of fish AND land-dwelling animals. Personally, I am simply relieved that it did not seek FLYING prey.',
        ],
      }),
    ),
    fossils: Type.Optional(
      Type.Array(
        Type.Object({
          colors: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('Aqua'),
                Type.Literal('Beige'),
                Type.Literal('Black'),
                Type.Literal('Blue'),
                Type.Literal('Brown'),
                Type.Literal('Colorful'),
                Type.Literal('Gray'),
                Type.Literal('Green'),
                Type.Literal('Orange'),
                Type.Literal('Pink'),
                Type.Literal('Purple'),
                Type.Literal('Red'),
                Type.Literal('White'),
                Type.Literal('Yellow'),
              ]),
            ),
          ),
          fossil_group: Type.Optional(Type.String()),
          hha_base: Type.Optional(Type.Integer()),
          image_url: Type.Optional(Type.String()),
          interactable: Type.Optional(Type.Boolean()),
          length: Type.Optional(Type.Integer()),
          name: Type.Optional(Type.String({ examples: ['Spino Skull'] })),
          sell: Type.Optional(Type.Integer()),
          url: Type.Optional(Type.String()),
          width: Type.Optional(Type.Integer()),
        }),
        {
          description:
            'An array of objects, each object representing a fossil that belongs to the given group.',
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
        },
      ),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the fossil group.', examples: ['Spinosaurus'] }),
    ),
    room: Type.Optional(
      Type.Integer({
        description: "The room where the fossil group can be found in the museum's fossil section.",
        examples: [2],
      }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'Link to the respective Nookipedia article.',
        examples: ['https://nookipedia.com/wiki/Spinosaurus'],
      }),
    ),
  },
  { ref: 'NHFossilGroupWithIndividualFossilsNoMatched' },
)

export type NHFossilGroupWithIndividualFossilsNoMatched = Static<
  typeof NHFossilGroupWithIndividualFossilsNoMatchedSchema
>

export const NHFurnitureSchema = Type.Object(
  {
    availability: Type.Optional(
      Type.Array(
        Type.Object({ from: Type.Optional(Type.String()), note: Type.Optional(Type.String()) }),
        {
          description:
            'Where the furniture may be obtained from (could be multiple sources). `from` is a brief description of the source; `note`, when provided, provides additional details.',
          examples: [[{ from: "Nook's Cranny (Upgraded)", note: '' }]],
        },
      ),
    ),
    buy: Type.Optional(
      Type.Array(
        Type.Object({
          currency: Type.Optional(Type.String()),
          price: Type.Optional(Type.Integer()),
        }),
        {
          description:
            'An array of prices, for when the item may be purchased with Bells, Nook Miles, etc..',
          examples: [[{ currency: 'Bells', price: 31000 }]],
        },
      ),
    ),
    category: Type.Optional(
      Type.Union(
        [Type.Literal('Housewares'), Type.Literal('Miscellaneous'), Type.Literal('Wall-mounted')],
        {
          description: "The category of item as shown in the player's inventory.",
          examples: ['Housewares'],
        },
      ),
    ),
    custom_body_part: Type.Optional(
      Type.String({
        description:
          'If the item has variations, this is the name of the furniture part that changes. For example, for many bamboo items, the custom body part is "Bamboo" as the bamboo color is able to be customized.',
        examples: [''],
      }),
    ),
    custom_kit_type: Type.Optional(
      Type.String({
        description:
          'The item that needs to be consumed to customize this item. The vast majority are "Customization Kit", but a small selection of items will require a different item, such as items in the Spooky Series requireing pumpkins.',
        examples: [''],
      }),
    ),
    custom_kits: Type.Optional(
      Type.Integer({
        description:
          'The number of `custom_kit_type`s (e.g. Customization Kits) that are needed to customize this item. Value is 0 if the item is not customizable.',
        examples: [0],
      }),
    ),
    custom_pattern_part: Type.Optional(
      Type.String({
        description:
          'If the item\'s pattern can be customized, this is the name of the furniture part that can have a pattern applied to it. For example, for the Baby Chair, the custom pattern part is "Cushion" as the cushion on the chair may have a pattern applied.',
        examples: [''],
      }),
    ),
    customizable: Type.Optional(
      Type.Boolean({
        description: 'Whether or not the item is customizable via a crafting table.',
        examples: [false],
      }),
    ),
    door_decor: Type.Optional(
      Type.Boolean({
        description: "Whether this item may be placed on the exterior door of the player's house.",
        examples: [false],
      }),
    ),
    functions: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('Trash'),
          Type.Literal('Toilet'),
          Type.Literal('Table'),
          Type.Literal('Storage'),
          Type.Literal('Stereo'),
          Type.Literal('Seating'),
          Type.Literal('Lighting'),
          Type.Literal('Instrument'),
          Type.Literal('Dresser'),
          Type.Literal('Bed'),
          Type.Literal('Audio'),
        ]),
        {
          description:
            'A list of functionalities (if any) that the item has. For example, furniture that items can be placed on topof will have "Table" as a function..',
          examples: [['Dresser']],
        },
      ),
    ),
    grid_length: Type.Optional(
      Type.Number({
        description: 'The number of lengthwise grid spaces this item takes up.',
        examples: [1],
      }),
    ),
    grid_width: Type.Optional(
      Type.Number({
        description: 'The number of widthwise grid spaces this item takes up.',
        examples: [2],
      }),
    ),
    height: Type.Optional(
      Type.Number({
        description:
          'The height of the object. One in-game block is 10 units tall, while the player is 15.1324 units tall.',
        examples: [15.98677],
      }),
    ),
    hha_base: Type.Optional(
      Type.Integer({
        description:
          "The base value that the item provides to a player's Happy Home Academy score when placed in their home.",
        examples: [251],
      }),
    ),
    hha_category: Type.Optional(
      Type.String({
        description:
          'The HHA category the item is a part of, if any. If the item does not have an HHA category, this will be an empty string.',
        examples: ['Dresser'],
      }),
    ),
    item_series: Type.Optional(
      Type.String({
        description:
          'The [furniture series](https://nookipedia.com/wiki/Series_(furniture)) the item is a part of, if any. A series is a collection of furniture and interior items, all with the same theme. If the item is not part of a series, this will be an empty string.',
        examples: ['Antique'],
      }),
    ),
    item_set: Type.Optional(
      Type.String({
        description:
          'The [furniture set](https://nookipedia.com/wiki/Set) the item is a part of, if any. A set is a smaller collection of related furniture items. If the item is not part of a set, this will be an empty string.',
        examples: [''],
      }),
    ),
    lucky: Type.Optional(
      Type.Boolean({
        description:
          'Whether or not the item is lucky. Lucky items give a 777-point HHA bonus. Some items are only counted as lucky in certain seasons, as indicated by the `lucky_season` field.',
        examples: [false],
      }),
    ),
    lucky_season: Type.Optional(
      Type.Union(
        [
          Type.Literal(''),
          Type.Literal('All year'),
          Type.Literal('Spring'),
          Type.Literal('Summer'),
          Type.Literal('Autumn'),
          Type.Literal('Winter'),
        ],
        {
          description:
            'The season in which the item is lucky (or "All year" if lucky throughout the entire year). Items that are not lucky will have this field as an empty string.',
          examples: [''],
        },
      ),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the furniture.', examples: ['Antique Vanity'] }),
    ),
    notes: Type.Optional(
      Type.String({
        description:
          'Any additional miscellaneous information about the item, such as a name change from a past update.',
        examples: [''],
      }),
    ),
    pattern_total: Type.Optional(
      Type.Union(
        [
          Type.Literal(0),
          Type.Literal(1),
          Type.Literal(2),
          Type.Literal(3),
          Type.Literal(4),
          Type.Literal(5),
          Type.Literal(6),
          Type.Literal(7),
          Type.Literal(8),
        ],
        {
          description:
            'The number of default patterns available to customize the item with, between 0 and 8. For items with customizable patterns, the player may also customize with patterns of their own.',
          examples: [0],
        },
      ),
    ),
    sell: Type.Optional(
      Type.Integer({
        description: "The number of Bells the item can be sold to Nook's store for.",
        examples: [7750],
      }),
    ),
    tag: Type.Optional(
      Type.String({
        description:
          'The tag of an item, if any, which denotes a specific use or relation to an event. Tags are determined by Nintendo. Examples include "Chair", "Musical Instrument", and "Mario". If the item does not have a tag, this will be an empty string.',
        examples: ['Dresser'],
      }),
    ),
    themes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of [themes](https://nookipedia.com/wiki/Theme_(furniture)) (if any) that the item belongs to.',
        examples: [['Living Room', 'Expensive']],
      }),
    ),
    unlocked: Type.Optional(
      Type.Boolean({
        description:
          "Whether the item is available through legitimate gameplay. Some items are added to the game files in an update, but aren't actually made available until a subsequent update unlocks them.",
        examples: [true],
      }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'Link to the respective Nookipedia article.',
        examples: ['https://nookipedia.com/wiki/Item:Antique_Vanity_(New_Horizons)'],
      }),
    ),
    variation_total: Type.Optional(
      Type.Union(
        [
          Type.Literal(0),
          Type.Literal(1),
          Type.Literal(2),
          Type.Literal(3),
          Type.Literal(4),
          Type.Literal(5),
          Type.Literal(6),
          Type.Literal(7),
          Type.Literal(8),
        ],
        { description: 'The number of variations, between 0 and 8.', examples: [3] },
      ),
    ),
    variations: Type.Optional(
      Type.Array(
        Type.Object({
          colors: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('Aqua'),
                Type.Literal('Beige'),
                Type.Literal('Black'),
                Type.Literal('Blue'),
                Type.Literal('Brown'),
                Type.Literal('Colorful'),
                Type.Literal('Gray'),
                Type.Literal('Green'),
                Type.Literal('Orange'),
                Type.Literal('Pink'),
                Type.Literal('Purple'),
                Type.Literal('Red'),
                Type.Literal('White'),
                Type.Literal('Yellow'),
              ]),
            ),
          ),
          image_url: Type.Optional(Type.String()),
          pattern: Type.Optional(Type.String()),
          variation: Type.Optional(Type.String()),
        }),
        {
          description:
            'An array of objects, each object representing a variation of the furniture. Furniture that has no variations (only one version) will have a single variation object with the image URL and colors, but the `variation` or `pattern` fields will be empty strings. Furniture with multiple variations will have the `variation` and/or `pattern` fields defined depending on whether the furniture varies by body variety, pattern, or both.',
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
                image_url:
                  'https://dodo.ac/np/images/a/ab/Antique_Vanity_%28Natural%29_NH_Icon.png',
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
        },
      ),
    ),
    version_added: Type.Optional(
      Type.String({
        description:
          'The version of *New Horizons* that the item was added. Items that were included at the game\'s launch have version "1.0.0".',
        examples: ['1.0.0'],
      }),
    ),
  },
  { ref: 'NHFurniture' },
)

export type NHFurniture = Static<typeof NHFurnitureSchema>

export const NHIndividualFossilSchema = Type.Object(
  {
    colors: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('Aqua'),
          Type.Literal('Beige'),
          Type.Literal('Black'),
          Type.Literal('Blue'),
          Type.Literal('Brown'),
          Type.Literal('Colorful'),
          Type.Literal('Gray'),
          Type.Literal('Green'),
          Type.Literal('Orange'),
          Type.Literal('Pink'),
          Type.Literal('Purple'),
          Type.Literal('Red'),
          Type.Literal('White'),
          Type.Literal('Yellow'),
        ]),
        { examples: [['Brown']] },
      ),
    ),
    fossil_group: Type.Optional(
      Type.String({
        description: 'The name of the group that the fossil belongs to.',
        examples: ['Spinosaurus'],
      }),
    ),
    hha_base: Type.Optional(
      Type.Integer({
        description:
          "The base value that the item provides to a player's Happy Home Academy score when placed in their home.",
        examples: [87],
      }),
    ),
    image_url: Type.Optional(
      Type.String({
        description: "Image of the fossil's icon. dodo.ac is Nookipedia's CDN server.",
        examples: ['https://dodo.ac/np/images/7/7b/Spino_Skull_NH_Icon.png'],
      }),
    ),
    interactable: Type.Optional(
      Type.Boolean({
        description: 'Whether or not the item can be interacted with.',
        examples: [false],
      }),
    ),
    length: Type.Optional(
      Type.Integer({ description: 'The length of the fossil.', examples: [2] }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the fossil.', examples: ['Spino Skull'] }),
    ),
    sell: Type.Optional(
      Type.Integer({
        description: "The number of bells the item can be sold to Nook's store for.",
        examples: [4000],
      }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'Link to the respective Nookipedia article.',
        examples: ['https://nookipedia.com/wiki/Spinosaurus'],
      }),
    ),
    width: Type.Optional(Type.Integer({ description: 'The width of the fossil.', examples: [2] })),
  },
  { ref: 'NHIndividualFossil' },
)

export type NHIndividualFossil = Static<typeof NHIndividualFossilSchema>

export const NHInteriorSchema = Type.Object(
  {
    availability: Type.Optional(
      Type.Array(
        Type.Object({ from: Type.Optional(Type.String()), note: Type.Optional(Type.String()) }),
        {
          description:
            'Where the clothing may be obtained from (could be multiple sources). `from` is a brief description of the source; `note`, when provided, provides additional details.',
          examples: [[{ from: "Nook's", note: '' }]],
        },
      ),
    ),
    buy: Type.Optional(
      Type.Array(
        Type.Object({
          currency: Type.Optional(Type.String()),
          price: Type.Optional(Type.Integer()),
        }),
        {
          description:
            'An array of prices, for when the interior may be purchased with Bells, Nook Miles, etc..',
          examples: [[{ currency: 'Bells', price: 1560 }]],
        },
      ),
    ),
    category: Type.Optional(
      Type.Union([Type.Literal('Floors'), Type.Literal('Wallpaper'), Type.Literal('Rugs')], {
        description: "The category of item as shown in the player's inventory.",
        examples: ['Wallpaper'],
      }),
    ),
    colors: Type.Optional(
      Type.Union(
        [
          Type.Literal('Aqua'),
          Type.Literal('Beige'),
          Type.Literal('Black'),
          Type.Literal('Blue'),
          Type.Literal('Brown'),
          Type.Literal('Colorful'),
          Type.Literal('Gray'),
          Type.Literal('Green'),
          Type.Literal('Orange'),
          Type.Literal('Pink'),
          Type.Literal('Purple'),
          Type.Literal('Red'),
          Type.Literal('White'),
          Type.Literal('Yellow'),
        ],
        { description: '(WIP)', examples: [['White', 'Colorful']] },
      ),
    ),
    grid_length: Type.Optional(
      Type.Number({
        description: 'The number of lengthwise grid spaces this item takes up.',
        examples: [1],
      }),
    ),
    grid_width: Type.Optional(
      Type.Number({
        description: 'The number of widthwise grid spaces this item takes up.',
        examples: [2],
      }),
    ),
    hha_base: Type.Optional(
      Type.Integer({
        description:
          "The base value that the item provides to a player's Happy Home Academy score when placed in their home.",
        examples: [0],
      }),
    ),
    hha_category: Type.Optional(
      Type.String({
        description:
          'The HHA category the item is a part of, if any. If the item does not have an HHA category, this will be an empty string.',
        examples: ['Dresser'],
      }),
    ),
    image_url: Type.Optional(
      Type.String({
        description: "Image of the interior. dodo.ac is Nookipedia's CDN server.",
        examples: ['https://dodo.ac/np/images/2/2d/Abstract_Wall_NH_Icon.png'],
      }),
    ),
    item_series: Type.Optional(
      Type.String({
        description:
          'The [furniture series](https://nookipedia.com/wiki/Series_(furniture)) the item is a part of, if any. A series is a collection of furniture and interior items, all with the same theme. If the item is not part of a series, this will be an empty string.',
        examples: [''],
      }),
    ),
    item_set: Type.Optional(
      Type.String({
        description:
          'The [furniture set](https://nookipedia.com/wiki/Set) the item is a part of, if any. A set is a smaller collection of related furniture items. If the item is not part of a set, this will be an empty string.',
        examples: [''],
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the interior.', examples: ['Abstract Wall'] }),
    ),
    notes: Type.Optional(
      Type.String({
        description:
          'Any additional miscellaneous information about the item, such as a name change from a past update.',
        examples: [''],
      }),
    ),
    sell: Type.Optional(
      Type.Integer({
        description: "The number of Bells the interior can be sold to Nook's store for.",
        examples: [200],
      }),
    ),
    tag: Type.Optional(
      Type.String({
        description:
          'The tag of an item, if any, which denotes a specific use or relation to an event. Tags are determined by Nintendo. Examples include "Chair", "Musical Instrument", and "Mario". If the item does not have a tag, this will be an empty string.',
        examples: ['Dresser'],
      }),
    ),
    themes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of [themes](https://nookipedia.com/wiki/Theme_(furniture)) (if any) that the item belongs to.',
        examples: [['Shop', 'Facility']],
      }),
    ),
    unlocked: Type.Optional(
      Type.Boolean({
        description:
          "Whether the item is available through legitimate gameplay. Some items are added to the game files in an update, but aren't actually made available until a subsequent update unlocks them.",
        examples: [true],
      }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'Link to the respective Nookipedia article.',
        examples: ['https://nookipedia.com/wiki/Item:Abstract_Wall_(New_Horizons)'],
      }),
    ),
    version_added: Type.Optional(
      Type.String({
        description:
          'The version of *New Horizons* that the item was added. Items that were included at the game\'s launch have version "1.0.0".',
        examples: ['1.0.0'],
      }),
    ),
  },
  { ref: 'NHInterior' },
)

export type NHInterior = Static<typeof NHInteriorSchema>

export const NHItemSchema = Type.Object(
  {
    availability: Type.Optional(
      Type.Array(
        Type.Object({ from: Type.Optional(Type.String()), note: Type.Optional(Type.String()) }),
        {
          description:
            'Where the clothing may be obtained from (could be multiple sources). `from` is a brief description of the source; `note`, when provided, provides additional details.',
          examples: [[{ from: "Nook's", note: '' }]],
        },
      ),
    ),
    buy: Type.Optional(
      Type.Array(
        Type.Object({
          currency: Type.Optional(Type.String()),
          price: Type.Optional(Type.Integer()),
        }),
        {
          description:
            'An array of prices, for when the interior may be purchased with Bells, Nook Miles, etc..',
          examples: [[{ currency: 'Bells', price: 280 }]],
        },
      ),
    ),
    edible: Type.Optional(
      Type.Boolean({ description: 'Whether the item is edible or not.', examples: [false] }),
    ),
    hha_base: Type.Optional(
      Type.Integer({
        description:
          "The base value that the item provides to a player's Happy Home Academy score when placed in their home.",
        examples: [0],
      }),
    ),
    image_url: Type.Optional(
      Type.String({
        description: "Image of the interior. dodo.ac is Nookipedia's CDN server.",
        examples: ['https://dodo.ac/np/images/9/9f/Acorn_NH_Icon.png'],
      }),
    ),
    is_fence: Type.Optional(
      Type.Boolean({
        description: 'Whether or not the item is a fence or not.',
        examples: [false],
      }),
    ),
    material_name_sort: Type.Optional(Type.Integer({ description: '(WIP)', examples: [0] })),
    material_seasonality: Type.Optional(
      Type.String({ description: '(WIP)', examples: ['Autumn'] }),
    ),
    material_seasonality_sort: Type.Optional(Type.Integer({ description: '(WIP)', examples: [3] })),
    material_sort: Type.Optional(Type.Integer({ description: '(WIP)', examples: [3] })),
    material_type: Type.Optional(
      Type.Union(
        [
          Type.Literal(''),
          Type.Literal('Bamboo'),
          Type.Literal('Mushroom'),
          Type.Literal('Trash'),
          Type.Literal('Wood'),
          Type.Literal('Ore'),
          Type.Literal('Snowflake'),
          Type.Literal('Tree'),
          Type.Literal('Ornament'),
          Type.Literal('Fruit'),
          Type.Literal('Underwater'),
          Type.Literal('Other'),
          Type.Literal('Leaf'),
          Type.Literal('Shell'),
          Type.Literal('Flower'),
          Type.Literal('Star Fragment'),
          Type.Literal('Feather'),
          Type.Literal('Egg'),
          Type.Literal('Plant'),
        ],
        { description: '(WIP)', examples: ['Tree'] },
      ),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the item.', examples: ['Acorn'] })),
    notes: Type.Optional(
      Type.String({
        description:
          'Any additional miscellaneous information about the item, such as a name change from a past update.',
        examples: [''],
      }),
    ),
    plant_type: Type.Optional(
      Type.Union(
        [
          Type.Literal(''),
          Type.Literal('Pumpkin'),
          Type.Literal('Flower'),
          Type.Literal('Bush'),
          Type.Literal('Tree'),
        ],
        { description: '(WIP)', examples: [''] },
      ),
    ),
    sell: Type.Optional(
      Type.Integer({
        description: "The number of bells the item can be sold to Nook's store for.",
        examples: [200],
      }),
    ),
    stack: Type.Optional(
      Type.Integer({
        description: 'How much the item can stack up to in a single inventory slot.',
        examples: [30],
      }),
    ),
    unlocked: Type.Optional(
      Type.Boolean({
        description:
          "Whether the item is available through legitimate gameplay. Some items are added to the game files in an update, but aren't actually made available until a subsequent update unlocks them.",
        examples: [true],
      }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'Link to the respective Nookipedia article.',
        examples: ['https://nookipedia.com/wiki/Item:Acorn_(New_Horizons)'],
      }),
    ),
    version_added: Type.Optional(
      Type.String({
        description:
          'The version of *New Horizons* that the item was added. Items that were included at the game\'s launch have version "1.0.0".',
        examples: ['1.0.0'],
      }),
    ),
  },
  { ref: 'NHItem' },
)

export type NHItem = Static<typeof NHItemSchema>

export const NHPhotoSchema = Type.Object(
  {
    availability: Type.Optional(
      Type.Array(
        Type.Object({ from: Type.Optional(Type.String()), note: Type.Optional(Type.String()) }),
        {
          description:
            'Where the photo may be obtained from (could be multiple sources). `from` is a brief description of the source; `note`, when provided, provides additional details.',
          examples: [[{ from: 'Friendship', note: '' }]],
        },
      ),
    ),
    buy: Type.Optional(
      Type.Array(
        Type.Object({
          currency: Type.Optional(Type.String()),
          price: Type.Optional(Type.Integer()),
        }),
        {
          description:
            'An array of prices, for when the item may be purchased with Bells, Nook Miles, etc..',
          examples: [[]],
        },
      ),
    ),
    category: Type.Optional(
      Type.Union([Type.Literal('Photos'), Type.Literal('Posters')], {
        description: "The category of item as shown in the player's inventory.",
        examples: ['Accessories'],
      }),
    ),
    custom_body_part: Type.Optional(
      Type.String({
        description:
          'If the item has variations, this is the name of the furniture part that changes. For example, for many bamboo items, the custom body part is "Bamboo" as the bamboo color is able to be customized.',
        examples: ['Frame'],
      }),
    ),
    custom_kits: Type.Optional(
      Type.Integer({
        description:
          'The number of `custom_kit_type`s (e.g. Customization Kits) that are needed to customize this item. Value is 0 if the item is not customizable.',
        examples: [1],
      }),
    ),
    customizable: Type.Optional(
      Type.Boolean({
        description: 'Whether or not the item is customizable via a crafting table.',
        examples: [false],
      }),
    ),
    grid_length: Type.Optional(
      Type.Number({
        description: 'The number of lengthwise grid spaces this item takes up.',
        examples: [1],
      }),
    ),
    grid_width: Type.Optional(
      Type.Number({
        description: 'The number of widthwise grid spaces this item takes up.',
        examples: [2],
      }),
    ),
    interactable: Type.Optional(
      Type.Boolean({
        description:
          'Whether or not the item can be interacted with. This field is true for all photos and false for all posters.',
        examples: [true],
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the photo.', examples: ["Admiral's Photo"] }),
    ),
    sell: Type.Optional(
      Type.Integer({
        description: 'The number of Bells the photo can be sold to the store for.',
        examples: [10],
      }),
    ),
    unlocked: Type.Optional(
      Type.Boolean({
        description:
          "Whether the item is available through legitimate gameplay. Some items are added to the game files in an update, but aren't actually made available until a subsequent update unlocks them.",
        examples: [true],
      }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'Link to the respective Nookipedia article.',
        examples: ["https://nookipedia.com/wiki/Item:Admiral's_Photo_(New_Horizons)"],
      }),
    ),
    variations: Type.Optional(
      Type.Array(
        Type.Object({
          colors: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('Aqua'),
                Type.Literal('Beige'),
                Type.Literal('Black'),
                Type.Literal('Blue'),
                Type.Literal('Brown'),
                Type.Literal('Colorful'),
                Type.Literal('Gray'),
                Type.Literal('Green'),
                Type.Literal('Orange'),
                Type.Literal('Pink'),
                Type.Literal('Purple'),
                Type.Literal('Red'),
                Type.Literal('White'),
                Type.Literal('Yellow'),
              ]),
            ),
          ),
          image_url: Type.Optional(Type.String()),
          variation: Type.Optional(Type.String()),
        }),
        {
          description:
            'An array of objects, each object representing a variation of the photo or poster. Items that has no variations (only one version) will have a single variation object with the image URL and colors, but the `variation` field will be empty. Items with multiple variations will have the `variation` fields defined with the name of each variation.',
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
                image_url:
                  'https://dodo.ac/np/images/1/16/Admiral%27s_Photo_%28White%29_NH_Icon.png',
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
                image_url:
                  'https://dodo.ac/np/images/c/cf/Admiral%27s_Photo_%28Gold%29_NH_Icon.png',
                variation: 'Gold',
              },
            ],
          ],
        },
      ),
    ),
    version_added: Type.Optional(
      Type.String({
        description:
          'The version of *New Horizons* that the item was added. Items that were included at the game\'s launch have version "1.0.0".',
        examples: ['1.0.0'],
      }),
    ),
  },
  { ref: 'NHPhoto' },
)

export type NHPhoto = Static<typeof NHPhotoSchema>

export const NHRecipeSchema = Type.Object(
  {
    availability: Type.Optional(
      Type.Array(
        Type.Object({ from: Type.Optional(Type.String()), note: Type.Optional(Type.String()) }),
        {
          description:
            'Where the recipe may be obtained from. `from` is a brief description of the source; `note`, when provided, provides additional details.',
          examples: [
            [
              {
                from: 'Tom Nook',
                note: "Obtained through Tom Nook's DIY Workshop at the beginning of the game.",
              },
              { from: "Nook's Cranny", note: '' },
            ],
          ],
        },
      ),
    ),
    buy: Type.Optional(
      Type.Array(
        Type.Object({
          currency: Type.Optional(Type.String()),
          price: Type.Optional(Type.Integer()),
        }),
        {
          description:
            'An array of prices, for when the recipe may be purchased with Bells, Nook Miles, etc. The majority of recipes cannot be bought (in which case this array will be empty).',
          examples: [[{ currency: 'Bells', price: 280 }]],
        },
      ),
    ),
    image_url: Type.Optional(
      Type.String({
        description: "Image of the item the recipe crafts. dodo.ac is Nookipedia's CDN server.",
        examples: ['https://dodo.ac/np/images/a/ac/Flimsy_Axe_NH_DIY_Icon.png'],
      }),
    ),
    materials: Type.Optional(
      Type.Array(
        Type.Object({ count: Type.Optional(Type.Integer()), name: Type.Optional(Type.String()) }),
        {
          description: 'The list of materials required to craft the item.',
          examples: [
            [
              { count: 5, name: 'Tree Branch' },
              { count: 1, name: 'Stone' },
            ],
          ],
        },
      ),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the recipe.', examples: ['Flimsy Axe'] }),
    ),
    recipes_to_unlock: Type.Optional(
      Type.Integer({
        description: 'How many recipes the player has to have learned to unlock this one.',
        examples: [0],
      }),
    ),
    sell: Type.Optional(
      Type.Integer({
        description: "The number of Bells the sea creature can be sold to Nook's store for.",
        examples: [200],
      }),
    ),
    serial_id: Type.Optional(
      Type.Integer({ description: 'The unique in-game ID of the recipe.', examples: [100] }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'Link to the respective Nookipedia article.',
        examples: ['https://nookipedia.com/wiki/Item:Flimsy_Axe_(New_Horizons)'],
      }),
    ),
  },
  { ref: 'NHRecipe' },
)

export type NHRecipe = Static<typeof NHRecipeSchema>

export const NHSeaCreatureSchema = Type.Object(
  {
    catchphrases: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'An array of possible catchphrases the player says after catching the sea creature. Most critters have just one, but some can have multiple.',
        examples: [['I got an octopus! It can give four hugs at once!']],
      }),
    ),
    image_url: Type.Optional(
      Type.String({
        description: "Image of the sea creature. dodo.ac is Nookipedia's CDN server.",
        examples: ['https://dodo.ac/np/images/5/58/Octopus_NH_Icon.png'],
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Name of the sea creature.', examples: ['Octopus'] }),
    ),
    north: Type.Optional(
      Type.Object(
        {
          availability_array: Type.Optional(
            Type.Array(
              Type.Object({
                months: Type.Optional(Type.String()),
                time: Type.Optional(Type.String()),
              }),
              {
                description:
                  'An array of objects, each object holding a months string and the time the critter is availabile during the specified month(s) in the northern hemisphere. Most critters will have just one object. A small number of critters have variable time availability in which case this array will have multiple objects.',
                examples: [[{ months: 'All year', time: 'All day' }]],
              },
            ),
          ),
          months: Type.Optional(
            Type.String({
              description:
                'The months the sea creature is available for in the Northern hemisphere. If all year, value will be `"All year"`.',
              examples: ['Jul – Sep'],
            }),
          ),
          months_array: Type.Optional(
            Type.Array(Type.Integer(), {
              description:
                'An array of integers representing the months the sea creature is available in the Northern hemisphere.',
              examples: [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]],
            }),
          ),
          times_by_month: Type.Optional(
            Type.Object(
              {
                '1': Type.Optional(Type.String()),
                '2': Type.Optional(Type.String()),
                '3': Type.Optional(Type.String()),
                '4': Type.Optional(Type.String()),
                '5': Type.Optional(Type.String()),
                '6': Type.Optional(Type.String()),
                '7': Type.Optional(Type.String()),
                '8': Type.Optional(Type.String()),
                '9': Type.Optional(Type.String()),
                '10': Type.Optional(Type.String()),
                '11': Type.Optional(Type.String()),
                '12': Type.Optional(Type.String()),
              },
              {
                description:
                  'An object with twelve numerical keys, each representing a month (`"1"` for January, `"2"` for February, etc.). The value is the times the critter is available during that month. If the critter is unavailable in a month, the value will be `"NA"`.',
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
              },
            ),
          ),
        },
        { description: 'When you can catch the sea creature in the Northern hemisphere.' },
      ),
    ),
    number: Type.Optional(
      Type.Integer({
        description: 'In-game sea creature number, marking position in the Critterpedia.',
        examples: [20],
      }),
    ),
    rarity: Type.Optional(
      Type.String({
        description:
          'How rare the sea creature is. Note that this field is currently empty for most sea creatures as we do not yet know how exactly sea creature rarities are calculated in the game code.',
        examples: ['Uncommon'],
      }),
    ),
    render_url: Type.Optional(
      Type.String({
        description: "Render of the sea creature. dodo.ac is Nookipedia's CDN server.",
        examples: ['https://dodo.ac/np/images/2/27/Octopus_NH.png'],
      }),
    ),
    sell_nook: Type.Optional(
      Type.Integer({
        description: "The number of Bells the sea creature can be sold to Nook's store for.",
        examples: [160],
      }),
    ),
    shadow_movement: Type.Optional(
      Type.Union(
        [
          Type.Literal('Stationary'),
          Type.Literal('Very slow'),
          Type.Literal('Slow'),
          Type.Literal('Medium'),
          Type.Literal('Fast'),
          Type.Literal('Very fast'),
        ],
        {
          description: 'Short descriptor of where the sea creature can be found.',
          examples: ['Slow'],
        },
      ),
    ),
    shadow_size: Type.Optional(
      Type.Union(
        [
          Type.Literal('X-Small'),
          Type.Literal('Small'),
          Type.Literal('Medium'),
          Type.Literal('Large'),
          Type.Literal('X-Large'),
        ],
        {
          description: 'Short descriptor of where the sea creature can be found.',
          examples: ['Medium'],
        },
      ),
    ),
    south: Type.Optional(
      Type.Object(
        {
          availability_array: Type.Optional(
            Type.Array(
              Type.Object({
                months: Type.Optional(Type.String()),
                time: Type.Optional(Type.String()),
              }),
              {
                description:
                  'An array of objects, each object holding a months string and the time the critter is availabile during the specified month(s) in the southern hemisphere. Most critters will have just one object. A small number of critters have variable time availability in which case this array will have multiple objects.',
                examples: [[{ months: 'All year', time: 'All day' }]],
              },
            ),
          ),
          months: Type.Optional(
            Type.String({
              description:
                'The months the sea creature is available for in the Southern hemisphere. If all year, value will be `"All year"`.',
              examples: ['Jan – Mar'],
            }),
          ),
          months_array: Type.Optional(
            Type.Array(Type.Integer(), {
              description:
                'An array of integers representing the months the sea creature is available in the Southern hemisphere.',
              examples: [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]],
            }),
          ),
          times_by_month: Type.Optional(
            Type.Object(
              {
                '1': Type.Optional(Type.String()),
                '2': Type.Optional(Type.String()),
                '3': Type.Optional(Type.String()),
                '4': Type.Optional(Type.String()),
                '5': Type.Optional(Type.String()),
                '6': Type.Optional(Type.String()),
                '7': Type.Optional(Type.String()),
                '8': Type.Optional(Type.String()),
                '9': Type.Optional(Type.String()),
                '10': Type.Optional(Type.String()),
                '11': Type.Optional(Type.String()),
                '12': Type.Optional(Type.String()),
              },
              {
                description:
                  'An object with twelve numerical keys, each representing a month (`"1"` for January, `"2"` for February, etc.). The value is the times the critter is available during that month. If the critter is unavailable in a month, the value will be `"NA"`.',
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
              },
            ),
          ),
        },
        { description: 'When you can catch the sea creature in the Southern hemisphere.' },
      ),
    ),
    tank_length: Type.Optional(
      Type.Number({
        multipleOf: 0.1,
        description: 'The length of the tank when the sea creature is placed as a furniture item.',
        examples: [1],
      }),
    ),
    tank_width: Type.Optional(
      Type.Number({
        multipleOf: 0.1,
        description: 'The width of the tank when the sea creature is placed as a furniture item.',
        examples: [1],
      }),
    ),
    total_catch: Type.Optional(
      Type.Integer({
        description:
          'The total number of sea creatures the player has to have caught before this sea creature will start spawning.',
        examples: [0],
      }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'Link to the respective Nookipedia article.',
        examples: ['https://nookipedia.com/wiki/Octopus_(fish)'],
      }),
    ),
  },
  { ref: 'NHSeaCreature' },
)

export type NHSeaCreature = Static<typeof NHSeaCreatureSchema>

export const NHToolSchema = Type.Object(
  {
    availability: Type.Optional(
      Type.Array(
        Type.Object({ from: Type.Optional(Type.String()), note: Type.Optional(Type.String()) }),
        {
          description:
            'Where the tool may be obtained from (could be multiple sources). `from` is a brief description of the source; `note`, when provided, provides additional details.',
          examples: [
            [
              { from: "Nook's Cranny", note: '' },
              { from: 'Crafting', note: '' },
            ],
          ],
        },
      ),
    ),
    buy: Type.Optional(
      Type.Array(
        Type.Object({
          currency: Type.Optional(Type.String()),
          price: Type.Optional(Type.Integer()),
        }),
        {
          description:
            'An array of prices, for when the item may be purchased with Bells, Nook Miles, etc..',
          examples: [[{ price: 2550 }, { currency: 'Bells' }]],
        },
      ),
    ),
    custom_body_part: Type.Optional(
      Type.String({
        description:
          'If the item has variations, this is the name of the furniture part that changes. For example, for many bamboo items, the custom body part is "Bamboo" as the bamboo color is able to be customized.',
        examples: [''],
      }),
    ),
    custom_kits: Type.Optional(
      Type.Integer({
        description:
          'The number of `custom_kit_type`s (e.g. Customization Kits) that are needed to customize this item. Value is 0 if the item is not customizable.',
        examples: [0],
      }),
    ),
    customizable: Type.Optional(
      Type.Boolean({
        description: 'Whether or not the item is customizable via a crafting table.',
        examples: [false],
      }),
    ),
    hha_base: Type.Optional(
      Type.Integer({
        description:
          "The base value that the item provides to a player's Happy Home Academy score when placed in their home.",
        examples: [0],
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the tool.', examples: ['Axe'] })),
    notes: Type.Optional(
      Type.String({
        description:
          'Any additional miscellaneous information about the item, such as a name change from a past update.',
        examples: [''],
      }),
    ),
    sell: Type.Optional(
      Type.Integer({
        description: 'The number of bells the tool can be sold to the store for.',
        examples: [625],
      }),
    ),
    unlocked: Type.Optional(
      Type.Boolean({
        description:
          "Whether the item is available through legitimate gameplay. Some items are added to the game files in an update, but aren't actually made available until a subsequent update unlocks them.",
        examples: [true],
      }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'Link the the respective Nookipedia article.',
        examples: ['https://nookipedia.com/wiki/Item:Axe_(New_Horizons)'],
      }),
    ),
    uses: Type.Optional(
      Type.Integer({
        description: 'How many times the tool can be used before breaking.',
        examples: [100],
      }),
    ),
    variations: Type.Optional(
      Type.Array(
        Type.Object({
          image_url: Type.Optional(Type.String()),
          variation: Type.Optional(Type.String()),
        }),
        {
          description:
            'An array of objects, each object representing a variation of the tool. Tools that has no variations (only one version) will have a single variation object with the image URL and colors, but the `variation` field will be empty. Tools with multiple variations will have the `variation` fields defined with the name of each variation.',
          examples: [
            [{ image_url: 'https://dodo.ac/np/images/f/fa/Axe_NH_Icon.png', variation: '' }],
          ],
        },
      ),
    ),
    version_added: Type.Optional(
      Type.String({
        description:
          'The version of *New Horizons* that the item was added. Items that were included at the game\'s launch have version "1.0.0".',
        examples: ['1.0.0'],
      }),
    ),
  },
  { ref: 'NHTool' },
)

export type NHTool = Static<typeof NHToolSchema>

export const VillagerSchema = Type.Object(
  {
    alt_name: Type.Optional(
      Type.String({
        description:
          'A previous name for the villager. A very small number of villagers changed names between earlier games, such as Sally being known as Hazel in the original game.',
        examples: [''],
      }),
    ),
    appearances: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('DNM'),
          Type.Literal('AC'),
          Type.Literal('E_PLUS'),
          Type.Literal('WW'),
          Type.Literal('CF'),
          Type.Literal('NL'),
          Type.Literal('WA'),
          Type.Literal('NH'),
          Type.Literal('FILM'),
          Type.Literal('HHD'),
          Type.Literal('PC'),
        ]),
        {
          description:
            'List of official media the villager appeared in. `DNM` is *Doubutsu no Mori* for the Nintendo 64 (Japan-exclusive); `AC` is *Animal Crossing* for GameCube; `E_PLUS` is *Doubutsu no Mori e+* for GameCube (expanded port of AC, Japan-exclusive); `WW` is *Wild World* for the DS; `CF` is *City Folk* for Wii; `NL` is *New Leaf* for 3DS; `WA` is *Welcome amiibo*, the *New Leaf* expansion; `NH` is *New Horizons* for Switch; `FILM` is the *Doubutsu no Mori* Japan-exclusive film; `HHD` is *Happy Home Designer* for the Wii; and `PC` is *Pocket Camp* for mobile.',
          examples: [['DNM', 'AC', 'E_PLUS', 'WW', 'CF', 'NL', 'WA', 'NH', 'HHD', 'PC']],
        },
      ),
    ),
    birthday_day: Type.Optional(
      Type.String({
        description:
          "Birthday day of the villager. Note that villager birthdays were not introduced until *Wild World*. For villagers who didn't appear in *Wild World* or any later games, this field will be an empty string.",
        examples: ['13'],
      }),
    ),
    birthday_month: Type.Optional(
      Type.String({
        description:
          "Birthday month of the villager. Note that villager birthdays were not introduced until *Wild World*. For villagers who didn't appear in *Wild World* or any later games, this field will be an empty string.",
        examples: ['February'],
      }),
    ),
    clothing: Type.Optional(
      Type.String({
        description:
          "The villager's default clothing. This will be the clothing from the latest game (i.e. if the villager had varying phrases between *Wild World* and *New Horizons*, this will be the *New Horizons* clothing).",
        examples: ['Simple Parka'],
      }),
    ),
    debut: Type.Optional(
      Type.Union(
        [
          Type.Literal('DNM'),
          Type.Literal('AC'),
          Type.Literal('E_PLUS'),
          Type.Literal('WW'),
          Type.Literal('CF'),
          Type.Literal('NL'),
          Type.Literal('WA'),
          Type.Literal('NH'),
          Type.Literal('FILM'),
          Type.Literal('HHD'),
          Type.Literal('PC'),
        ],
        {
          description:
            'The first *Animal Crossing* game the villager appeared in. `DNM` is *Doubutsu no Mori* for the Nintendo 64 (Japan-exclusive); `AC` is *Animal Crossing* for GameCube; `E_PLUS` is *Doubutsu no Mori e+* for GameCube (expanded port of AC, Japan-exclusive); `WW` is *Wild World* for the DS; `CF` is *City Folk* for Wii; `NL` is *New Leaf* for 3DS; `WA` is *Welcome amiibo*, the *New Leaf* expansion; `NH` is *New Horizons* for Switch; `FILM` is the *Doubutsu no Mori* Japan-exclusive film; `HHD` is *Happy Home Designer* for the Wii; and `PC` is *Pocket Camp* for mobile.',
          examples: ['DNM'],
        },
      ),
    ),
    gender: Type.Optional(
      Type.Union([Type.Literal('Male'), Type.Literal('Female')], {
        description: 'Gender of the villager. In *Animal Crossing*, only male and female are used.',
        examples: ['Male'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          "The game's internal identifier for the villager. Not all villagers have IDs; villagers who appeared in any game including or after *Wild World* have a consistent ID between games.",
        examples: ['flg01'],
      }),
    ),
    image_url: Type.Optional(
      Type.String({
        description:
          "Image of the villager from the latest game the villager appeared in. dodo.ac is Nookipedia's CDN server.",
        examples: ['https://dodo.ac/np/images/9/94/Ribbot_NH.png'],
      }),
    ),
    islander: Type.Optional(
      Type.Boolean({
        description:
          'Whether the villager was an island in *Animal Crossing* for GameCube. Only a small number of villagers (36) were islanders.',
        examples: [false],
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Name of the villager.', examples: ['Ribbot'] }),
    ),
    nh_details: Type.Optional(
      Type.Object(
        {
          catchphrase: Type.Optional(
            Type.String({
              description: 'The default phrase a villager will use when speaking to the player.',
              examples: ['zzrrbbit'],
            }),
          ),
          clothing: Type.Optional(
            Type.String({
              description: 'The default clothing that the villager wears.',
              examples: ['Simple Parka'],
            }),
          ),
          clothing_variation: Type.Optional(
            Type.String({
              description: 'The variation of the clothing (usually a color).',
              examples: ['Light Blue'],
            }),
          ),
          fav_colors: Type.Optional(
            Type.Array(Type.String(), {
              description:
                "The villager's favorite colors (giving the villager a gift with one of their favorite colors increases friendship points).",
              examples: [['Blue', 'Aqua']],
            }),
          ),
          fav_styles: Type.Optional(
            Type.Array(Type.String(), {
              description: "The villager's favorite clothing styles.",
              examples: [['Simple', 'Active']],
            }),
          ),
          hobby: Type.Optional(
            Type.Union(
              [
                Type.Literal('Education'),
                Type.Literal('Fashion'),
                Type.Literal('Fitness'),
                Type.Literal('Music'),
                Type.Literal('Nature'),
                Type.Literal('Play'),
              ],
              {
                description:
                  "The villager's primary hobby, which determines most of the activities they will do around the island (e.g. education villagers will frequently read books and visit the museum). Learn more at https://nookipedia.com/wiki/Hobbies",
                examples: ['Fitness'],
              },
            ),
          ),
          house_exterior_url: Type.Optional(
            Type.String({
              description:
                "A rendered model of the villager's house exterior. Note that this is not an official Nintendo asset, but a render based of the in-game model.",
              examples: ['https://dodo.ac/np/images/4/42/House_of_Ribbot_NH_Model.png'],
            }),
          ),
          house_flooring: Type.Optional(
            Type.String({
              description: "The flooring in the villager's house.",
              examples: ['Future-Tech Flooring'],
            }),
          ),
          house_interior_url: Type.Optional(
            Type.String({
              description: "A screenshot of the villager's house interior.",
              examples: ['https://dodo.ac/np/images/8/86/House_of_Ribbot_NH.png'],
            }),
          ),
          house_music: Type.Optional(
            Type.String({
              description: "The music in the villager's house.",
              examples: ['K.K. Technopop'],
            }),
          ),
          house_music_note: Type.Optional(
            Type.String({
              description:
                'Any notes about the villager\'s music. If populated, this is usually "Does not contain a stereo initially", meaning that the villager\'s house will not play music unless provided with a stereo.',
              examples: [''],
            }),
          ),
          house_wallpaper: Type.Optional(
            Type.String({
              description: "The wallpaper in the villager's house.",
              examples: ['Circuit-Board Wall'],
            }),
          ),
          icon_url: Type.Optional(
            Type.String({
              description:
                "The villager's icon of their head. See https://nookipedia.com/wiki/Category:New_Horizons_character_icons for full list.",
              examples: ['https://dodo.ac/np/images/8/87/Ribbot_NH_Villager_Icon.png'],
            }),
          ),
          image_url: Type.Optional(
            Type.String({
              description: 'Image of the villager from *New Horizons*.',
              examples: ['https://dodo.ac/np/images/9/94/Ribbot_NH.png'],
            }),
          ),
          photo_url: Type.Optional(
            Type.String({
              description:
                "The villager's photo, received by the player after attaining a certain friendship level. See https://nookipedia.com/wiki/Category:New_Horizons_pictures for full list.",
              examples: ['https://dodo.ac/np/images/0/03/RibbotPicACNH.png'],
            }),
          ),
          quote: Type.Optional(
            Type.String({
              description: "The villager's quote, as found on the back of their in-game photo.",
              examples: ['Never rest, never rust.'],
            }),
          ),
          'sub-personality': Type.Optional(
            Type.Union([Type.Literal('A'), Type.Literal('B')], {
              description:
                'Each personality in *New Horizons* has two sub-personalities, currently referred to as just A and B. The effect of a sub-personality is currently unknown.',
              examples: ['B'],
            }),
          ),
        },
        {
          description:
            'An object that holds villager data specific to *New Horizons*. If the villager does not appear in *New Horizons*, this field will be set to null.',
        },
      ),
    ),
    personality: Type.Optional(
      Type.Union(
        [
          Type.Literal('Cranky'),
          Type.Literal('Jock'),
          Type.Literal('Lazy'),
          Type.Literal('Normal'),
          Type.Literal('Peppy'),
          Type.Literal('Sisterly'),
          Type.Literal('Smug'),
          Type.Literal('Snooty'),
        ],
        {
          description:
            "The villager's personality. Note that there are no official in-game personality names; these are names that are commonly used by the community. In the case of 'sisterly', other common names include 'big sis' and 'uchi'.",
          examples: ['Jock'],
        },
      ),
    ),
    phrase: Type.Optional(
      Type.String({
        description:
          "The villager's default phrase they use throughout conversation. This will be the phrase from the latest game (i.e. if the villager had varying phrases between *Wild World* and *New Horizons*, this will be the *New Horizons* quote).",
        examples: ['zzrrbbit'],
      }),
    ),
    prev_phrases: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Any phrases used in previous *Animal Crossing* installations. May be empty.',
        examples: [['toady']],
      }),
    ),
    quote: Type.Optional(
      Type.String({
        description:
          "The villager's quote as it appears on the back of their in-game portrait item. This will be the quote from the latest game (i.e. if the villager had varying quotes between *Wild World* and *New Horizons*, this will be the *New Horizons* quote). For villagers from older games that do not have a quote, this field will be an empty string.",
        examples: ['Never rest, never rust.'],
      }),
    ),
    sign: Type.Optional(
      Type.Union(
        [
          Type.Literal('Aries'),
          Type.Literal('Taurus'),
          Type.Literal('Gemini'),
          Type.Literal('Cancer'),
          Type.Literal('Leo'),
          Type.Literal('Virgo'),
          Type.Literal('Libra'),
          Type.Literal('Scorpio'),
          Type.Literal('Sagittarius'),
          Type.Literal('Capricorn'),
          Type.Literal('Aquarius'),
          Type.Literal('Pisces'),
        ],
        { description: "The villager's astrological star sign.", examples: ['Aquarius'] },
      ),
    ),
    species: Type.Optional(
      Type.Union(
        [
          Type.Literal('Alligator'),
          Type.Literal('Anteater'),
          Type.Literal('Bear'),
          Type.Literal('Bird'),
          Type.Literal('Bull'),
          Type.Literal('Cat'),
          Type.Literal('Cub'),
          Type.Literal('Chicken'),
          Type.Literal('Cow'),
          Type.Literal('Deer'),
          Type.Literal('Dog'),
          Type.Literal('Duck'),
          Type.Literal('Eagle'),
          Type.Literal('Elephant'),
          Type.Literal('Frog'),
          Type.Literal('Goat'),
          Type.Literal('Gorilla'),
          Type.Literal('Hamster'),
          Type.Literal('Hippo'),
          Type.Literal('Horse'),
          Type.Literal('Koala'),
          Type.Literal('Kangaroo'),
          Type.Literal('Lion'),
          Type.Literal('Monkey'),
          Type.Literal('Mouse'),
          Type.Literal('Octopus'),
          Type.Literal('Ostrich'),
          Type.Literal('Penguin'),
          Type.Literal('Pig'),
          Type.Literal('Rabbit'),
          Type.Literal('Rhino'),
          Type.Literal('Sheep'),
          Type.Literal('Squirrel'),
          Type.Literal('Tiger'),
          Type.Literal('Wolf'),
        ],
        { description: "The villager's species.", examples: ['Frog'] },
      ),
    ),
    text_color: Type.Optional(
      Type.String({
        description:
          "The HTML color code of the text of the villager's name badge that appears above their dialogue box when spoken to in-game. Note that to date, only *New Horizons* villagers have this field populated.",
        examples: ['5e5e5e'],
      }),
    ),
    title_color: Type.Optional(
      Type.String({
        description:
          "The HTML color code of the background of the villager's name badge that appears above their dialogue box when spoken to in-game. Note that to date, only *New Horizons* villagers have this field populated. This field may be useful for styling, such as the accent color for a Discord embed.",
        examples: ['bfbfbf'],
      }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'Link to the respective Nookipedia article.',
        examples: ['https://nookipedia.com/wiki/Ribbot'],
      }),
    ),
  },
  { ref: 'Villager' },
)

export type Villager = Static<typeof VillagerSchema>
