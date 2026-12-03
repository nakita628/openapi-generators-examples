import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const Error400Schema = z
  .object({
    details: z
      .string()
      .meta({
        description:
          'A more in-depth description of the issue, including parameters and/or error text when available.',
        examples: ['Provided month filter jonuary was not recognized as a valid month.'],
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description: 'A brief title describing the error.',
        examples: ['Failed to identify the provided month filter.'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Bad request (often an invalid input).' })

export type Error400 = z.infer<typeof Error400Schema>

export const Error401Schema = z
  .object({
    details: z
      .string()
      .meta({
        description:
          'A more in-depth description of the issue, including parameters and/or error text when available.',
        examples: ['UUID is either missing or invalid; or, unspecified server occured.'],
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description: 'A brief title describing the error.',
        examples: ['Failed to validate UUID.'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Unauthorized.' })

export type Error401 = z.infer<typeof Error401Schema>

export const Error404Schema = z
  .object({
    details: z
      .string()
      .meta({
        description:
          'A more in-depth description of the issue, including parameters and/or error text when available.',
        examples: [
          'MediaWiki Cargo request succeeded by nothing was returned for the parameters: {}',
        ],
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description: 'A brief title describing the error.',
        examples: ['No data was found for the given query.'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Not found.' })

export type Error404 = z.infer<typeof Error404Schema>

export const Error500Schema = z
  .object({
    details: z
      .string()
      .meta({
        description:
          'A more in-depth description of the issue, including parameters and/or error text when available.',
        examples: ['Details unknown.'],
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description: 'A brief title describing the error.',
        examples: ['API experienced a fatal error.'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Internal server error.' })

export type Error500 = z.infer<typeof Error500Schema>

export const NHArtworkSchema = z.object({
  art_name: z
    .string()
    .meta({
      description: 'The name of the real-life analog to the artwork.',
      examples: ['Vitruvian Man'],
    })
    .exactOptional(),
  art_style: z
    .string()
    .meta({ description: 'The art style of the artwork.', examples: ['Pen and ink on paper'] })
    .exactOptional(),
  authenticity: z
    .string()
    .meta({
      description: 'The description of the difference between real and fake, if there is one',
      examples: [
        'If there is a coffee stain in the top right corner, it is fake. If there is no stain, it is genuine. The forgery has a key taped to the back of the canvas.',
      ],
    })
    .exactOptional(),
  author: z
    .string()
    .meta({
      description: 'The author of the real-life analog to the artwork.',
      examples: ['Leonardo da Vinci'],
    })
    .exactOptional(),
  availability: z
    .string()
    .meta({
      description: 'The availability of the artwork.',
      examples: ["Jolly Redd's Treasure Trawler"],
    })
    .exactOptional(),
  buy: z
    .int()
    .meta({
      description: 'The number of Bells the artwork may be purchased for.',
      examples: [4980],
    })
    .exactOptional(),
  description: z
    .string()
    .meta({
      description: 'The description of the artwork.',
      examples: [
        'This drawing is based on the &quot;ideal&quot; human-body ratio, as stated in &quot;De architectura.&quot; &quot;De architectura&quot; was a treatise by Vitruvius, an architect from the early 1st century BCE.',
      ],
    })
    .exactOptional(),
  fake_image_url: z
    .string()
    .meta({
      description: 'Image of the fake artwork, if it exists.',
      examples: ['https://dodo.ac/np/images/1/13/Academic_Painting_%28Forgery%29_NH_Icon.png'],
    })
    .exactOptional(),
  has_fake: z
    .boolean()
    .meta({ description: 'Whether the artwork has a fake or not.', examples: [true] })
    .exactOptional(),
  image_url: z
    .string()
    .meta({
      description: "Image of the real artwork. dodo.ac is Nookipedia's CDN server.",
      examples: ['https://dodo.ac/np/images/e/e8/Academic_Painting_NH_Icon.png'],
    })
    .exactOptional(),
  length: z
    .float32()
    .meta({ description: 'The length of the artwork.', examples: [1] })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'Name of the artwork.', examples: ['Academic Painting'] })
    .exactOptional(),
  sell: z
    .int()
    .meta({
      description:
        "The number of Bells the artwork can be sold to Nook's store for, when it is genuine.",
      examples: [1245],
    })
    .exactOptional(),
  url: z
    .string()
    .meta({
      description: 'Link to the respective Nookipedia article.',
      examples: ['https://nookipedia.com/wiki/Academic_Painting'],
    })
    .exactOptional(),
  width: z
    .float32()
    .meta({ description: 'The width of the artwork.', examples: [1] })
    .exactOptional(),
  year: z
    .string()
    .meta({ description: 'The year that the real-life analog was made.', examples: ['circa 1487'] })
    .exactOptional(),
})

export type NHArtwork = z.infer<typeof NHArtworkSchema>

export const NHBugSchema = z.object({
  catchphrases: z
    .array(z.string())
    .meta({
      description:
        'An array of possible catchphrases the player says after catching the bug. Most critters have just one, but some can have multiple.',
      examples: [["I caught a grasshopper! They're a grass act!"]],
    })
    .exactOptional(),
  image_url: z
    .string()
    .meta({
      description: "Image of the bug. dodo.ac is Nookipedia's CDN server.",
      examples: ['https://dodo.ac/np/images/3/37/Grasshopper_NH_Icon.png'],
    })
    .exactOptional(),
  location: z
    .string()
    .meta({
      description: 'Short descriptor of where the bug can be found.',
      examples: ['On the ground'],
    })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'Name of the bug.', examples: ['Grasshopper'] })
    .exactOptional(),
  north: z
    .object({
      availability_array: z
        .array(z.object({ months: z.string().exactOptional(), time: z.string().exactOptional() }))
        .meta({
          description:
            'An array of objects, each object holding a months string and the time the critter is availabile during the specified month(s) in the northern hemisphere. Most critters will have just one object. A small number of critters have variable time availability in which case this array will have multiple objects.',
          examples: [[{ months: 'Jul – Sep', time: '8 AM – 5 PM' }]],
        })
        .exactOptional(),
      months: z
        .string()
        .meta({
          description:
            'The months the bug is available for in the Northern hemisphere. If all year, value will be `"All year"`.',
          examples: ['Jul – Sep'],
        })
        .exactOptional(),
      months_array: z
        .array(z.int())
        .meta({
          description:
            'An array of integers representing the months the bug is available in the Northern hemisphere.',
          examples: [[7, 8, 9]],
        })
        .exactOptional(),
      times_by_month: z
        .object({
          '1': z.string().exactOptional(),
          '2': z.string().exactOptional(),
          '3': z.string().exactOptional(),
          '4': z.string().exactOptional(),
          '5': z.string().exactOptional(),
          '6': z.string().exactOptional(),
          '7': z.string().exactOptional(),
          '8': z.string().exactOptional(),
          '9': z.string().exactOptional(),
          '10': z.string().exactOptional(),
          '11': z.string().exactOptional(),
          '12': z.string().exactOptional(),
        })
        .meta({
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
        })
        .exactOptional(),
    })
    .meta({ description: 'When you can catch the bug in the Northern hemisphere.' })
    .exactOptional(),
  number: z
    .int()
    .meta({
      description: 'In-game bug number, marking position in the Critterpedia.',
      examples: [19],
    })
    .exactOptional(),
  rarity: z
    .string()
    .meta({
      description:
        'How rare the bug is. Note that this field is currently empty for most bugs as we do not yet know how exactly bug rarities are calculated in the game code.',
      examples: ['Uncommon'],
    })
    .exactOptional(),
  render_url: z
    .string()
    .meta({
      description: "Render of the bug. dodo.ac is Nookipedia's CDN server.",
      examples: ['https://dodo.ac/np/images/1/1d/Grasshopper_NH.png'],
    })
    .exactOptional(),
  sell_flick: z
    .int()
    .meta({
      description:
        'The number of Bells the bug can be sold to Flick for. This value is always 1.5x that of `sell_nook`.',
      examples: [240],
    })
    .exactOptional(),
  sell_nook: z
    .int()
    .meta({
      description: "The number of Bells the bug can be sold to Nook's store for.",
      examples: [160],
    })
    .exactOptional(),
  south: z
    .object({
      availability_array: z
        .array(z.object({ months: z.string().exactOptional(), time: z.string().exactOptional() }))
        .meta({
          description:
            'An array of objects, each object holding a months string and the time the critter is availabile during the specified month(s) in the southern hemisphere. Most critters will have just one object. A small number of critters have variable time availability in which case this array will have multiple objects.',
          examples: [[{ months: 'Jan – Mar', time: '8 AM – 5 PM' }]],
        })
        .exactOptional(),
      months: z
        .string()
        .meta({
          description:
            'The months the bug is available for in the Southern hemisphere. If all year, value will be `"All year"`.',
          examples: ['Jan – Mar'],
        })
        .exactOptional(),
      months_array: z
        .array(z.int())
        .meta({
          description:
            'An array of integers representing the months the bug is available in the Southern hemisphere.',
          examples: [[1, 2, 3]],
        })
        .exactOptional(),
      times_by_month: z
        .object({
          '1': z.string().exactOptional(),
          '2': z.string().exactOptional(),
          '3': z.string().exactOptional(),
          '4': z.string().exactOptional(),
          '5': z.string().exactOptional(),
          '6': z.string().exactOptional(),
          '7': z.string().exactOptional(),
          '8': z.string().exactOptional(),
          '9': z.string().exactOptional(),
          '10': z.string().exactOptional(),
          '11': z.string().exactOptional(),
          '12': z.string().exactOptional(),
        })
        .meta({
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
        })
        .exactOptional(),
    })
    .meta({ description: 'When you can catch the bug in the Southern hemisphere.' })
    .exactOptional(),
  tank_length: z
    .float32()
    .meta({
      description: 'The length of the tank when the bug is placed as a furniture item.',
      examples: [1],
    })
    .exactOptional(),
  tank_width: z
    .float32()
    .meta({
      description: 'The width of the tank when the bug is placed as a furniture item.',
      examples: [1],
    })
    .exactOptional(),
  total_catch: z
    .int()
    .meta({
      description:
        'The total number of bug the player has to have caught before this bug will start spawning.',
      examples: [0],
    })
    .exactOptional(),
  url: z
    .string()
    .meta({
      description: 'Link to the respective Nookipedia article.',
      examples: ['https://nookipedia.com/wiki/Grasshopper'],
    })
    .exactOptional(),
})

export type NHBug = z.infer<typeof NHBugSchema>

export const NHClothingSchema = z.object({
  availability: z
    .array(z.object({ from: z.string().exactOptional(), note: z.string().exactOptional() }))
    .meta({
      description:
        'Where the clothing may be obtained from (could be multiple sources). `from` is a brief description of the source; `note`, when provided, provides additional details.',
      examples: [[{ from: 'Able Sisters', note: '' }]],
    })
    .exactOptional(),
  buy: z
    .array(z.object({ currency: z.string().exactOptional(), price: z.int().exactOptional() }))
    .meta({
      description:
        'An array of prices, for when the item may be purchased with Bells, Nook Miles, etc..',
      examples: [[{ currency: 'Bells', price: 490 }]],
    })
    .exactOptional(),
  category: z
    .enum([
      'Tops',
      'Bottoms',
      'Dress-up',
      'Headwear',
      'Accessories',
      'Socks',
      'Shoes',
      'Bags',
      'Umbrellas',
    ])
    .meta({
      description: "The category of item as shown in the player's inventory.",
      examples: ['Accessories'],
    })
    .exactOptional(),
  label_themes: z
    .array(
      z.enum([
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
    )
    .meta({
      description:
        "The clothing's Label theme(s). This is used for completing the requested outfit theme for [Label](https://nookipedia.com/wiki/Label) when she visits the player's island.",
      examples: [['Party']],
    })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The name of the clothing.', examples: ['3D Glasses'] })
    .exactOptional(),
  notes: z
    .string()
    .meta({
      description:
        'Any additional miscellaneous information about the clothing, such as a name change from a past update.',
      examples: [''],
    })
    .exactOptional(),
  seasonality: z
    .string()
    .meta({
      description: 'The time of the year that the clothing is available.',
      examples: ['All year'],
    })
    .exactOptional(),
  sell: z
    .int()
    .meta({
      description: 'The number of Bells the clothing can be sold to the store for.',
      examples: [122],
    })
    .exactOptional(),
  styles: z
    .array(z.enum(['Active', 'Cool', 'Cute', 'Elegant', 'Gorgeous', 'Simple']))
    .meta({
      description: "The clothing's style(s). Styles are used for gifting villagers.",
      examples: [['Active']],
    })
    .exactOptional(),
  unlocked: z
    .boolean()
    .meta({
      description:
        "Whether the item is available through legitimate gameplay. Some items are added to the game files in an update, but aren't actually made available until a subsequent update unlocks them.",
      examples: [true],
    })
    .exactOptional(),
  url: z
    .string()
    .meta({
      description: 'Link to the respective Nookipedia article.',
      examples: ['https://nookipedia.com/wiki/Item:3D_Glasses_(New_Horizons)'],
    })
    .exactOptional(),
  variation_total: z
    .union([
      z.literal(0),
      z.literal(1),
      z.literal(2),
      z.literal(3),
      z.literal(4),
      z.literal(5),
      z.literal(6),
      z.literal(7),
      z.literal(8),
    ])
    .meta({
      description: 'The total number of variations the clothing has, between 0 and 8.',
      examples: [2],
    })
    .exactOptional(),
  variations: z
    .array(
      z.object({
        colors: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
        image_url: z.string().exactOptional(),
        variation: z.string().exactOptional(),
      }),
    )
    .meta({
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
    })
    .exactOptional(),
  version_added: z
    .string()
    .meta({
      description:
        'The version of *New Horizons* that the item was added. Items that were included at the game\'s launch have version "1.0.0".',
      examples: ['1.0.0'],
    })
    .exactOptional(),
  vill_equip: z
    .boolean()
    .meta({ description: 'Whether villagers may equip this item.', examples: [true] })
    .exactOptional(),
})

export type NHClothing = z.infer<typeof NHClothingSchema>

export const NHEventSchema = z.object({
  date: z
    .string()
    .meta({ description: 'The date of the event in YYYY-MM-DD format.', examples: ['2021-05-01'] })
    .exactOptional(),
  event: z
    .string()
    .meta({ description: 'The description of the event.', examples: ['May Day event begins'] })
    .exactOptional(),
  type: z
    .enum(['Event', 'Nook Shopping', 'Recipes', 'Birthday'])
    .meta({
      description:
        'The type of event. "Event" is a festivity the player can take part in. "Nook Shopping" refers to the [seasonal events](https://nookipedia.com/wiki/Nook_Shopping_seasonal_event) in which exclusive item(s) are available via []Nook Shopping](https://nookipedia.com/wiki/Nook_Shopping). "Recipes" refers to the start or end of certain recipes being available. "Birthday" refers to the birthday of a villager or special character.',
      examples: ['Event'],
    })
    .exactOptional(),
  url: z
    .string()
    .meta({
      description: 'Link to the respective Nookipedia article for the event.',
      examples: ['https://nookipedia.com/wiki/May_Day'],
    })
    .exactOptional(),
})

export type NHEvent = z.infer<typeof NHEventSchema>

export const NHFishSchema = z.object({
  catchphrases: z
    .array(z.string())
    .meta({
      description:
        'An array of possible catchphrases the player says after catching the fish. Most critters have just one, but some can have multiple.',
      examples: [["I caught a cherry salmon! It's the perfect topper for a marlin sundae!"]],
    })
    .exactOptional(),
  image_url: z
    .string()
    .meta({
      description: "Image of the fish. dodo.ac is Nookipedia's CDN server.",
      examples: ['https://dodo.ac/np/images/d/db/Cherry_Salmon_NH_Icon.png'],
    })
    .exactOptional(),
  location: z
    .string()
    .meta({
      description: 'Short descriptor of where the fish can be found.',
      examples: ['River (clifftop)'],
    })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'Name of the fish.', examples: ['Cherry Salmon'] })
    .exactOptional(),
  north: z
    .object({
      availability_array: z
        .array(z.object({ months: z.string().exactOptional(), time: z.string().exactOptional() }))
        .meta({
          description:
            'An array of objects, each object holding a months string and the time the critter is availabile during the specified month(s) in the northern hemisphere. Most critters will have just one object. A small number of critters have variable time availability in which case this array will have multiple objects.',
          examples: [
            [
              { months: 'Mar – Jun', time: '4 PM – 9 AM' },
              { months: 'Sep – Nov', time: 'All day' },
            ],
          ],
        })
        .exactOptional(),
      months: z
        .string()
        .meta({
          description:
            'The months the fish is available for in the Northern hemisphere. If all year, value will be `"All year"`.',
          examples: ['Mar – Jun; Sep – Nov'],
        })
        .exactOptional(),
      months_array: z
        .array(z.int())
        .meta({
          description:
            'An array of integers representing the months the fish is available in the Northern hemisphere.',
          examples: [[3, 4, 5, 6, 9, 10, 11]],
        })
        .exactOptional(),
      times_by_month: z
        .object({
          '1': z.string().exactOptional(),
          '2': z.string().exactOptional(),
          '3': z.string().exactOptional(),
          '4': z.string().exactOptional(),
          '5': z.string().exactOptional(),
          '6': z.string().exactOptional(),
          '7': z.string().exactOptional(),
          '8': z.string().exactOptional(),
          '9': z.string().exactOptional(),
          '10': z.string().exactOptional(),
          '11': z.string().exactOptional(),
          '12': z.string().exactOptional(),
        })
        .meta({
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
        })
        .exactOptional(),
    })
    .meta({ description: 'When you can catch the fish in the Northern hemisphere.' })
    .exactOptional(),
  number: z
    .int()
    .meta({
      description: 'In-game fish number, marking position in the Critterpedia.',
      examples: [27],
    })
    .exactOptional(),
  rarity: z
    .string()
    .meta({
      description:
        'How rare the fish is. Note that this field is currently empty for most fish as we do not yet know how exactly fish rarities are calculated in the game code.',
      examples: ['Uncommon'],
    })
    .exactOptional(),
  render_url: z
    .string()
    .meta({
      description: "Render of the fish. dodo.ac is Nookipedia's CDN server.",
      examples: ['https://dodo.ac/np/images/c/c0/Cherry_Salmon_NH.png'],
    })
    .exactOptional(),
  sell_cj: z
    .int()
    .meta({
      description:
        'The number of Bells the fish can be sold to C.J. for. This value is always 1.5x that of `sell_nook`.',
      examples: [1500],
    })
    .exactOptional(),
  sell_nook: z
    .int()
    .meta({
      description: "The number of Bells the fish can be sold to Nook's store for.",
      examples: [1000],
    })
    .exactOptional(),
  shadow_size: z
    .enum([
      'X-Small',
      'Small',
      'Medium',
      'Medium w/Fin',
      'Large',
      'Large w/Fin',
      'X-Large',
      'XX-Large',
      'Long',
    ])
    .meta({ description: "The size of the fish's shadow.", examples: ['Small'] })
    .exactOptional(),
  south: z
    .object({
      availability_array: z
        .array(z.object({ months: z.string().exactOptional(), time: z.string().exactOptional() }))
        .meta({
          description:
            'An array of objects, each object holding a months string and the time the critter is availabile during the specified month(s) in the southern hemisphere. Most critters will have just one object. A small number of critters have variable time availability in which case this array will have multiple objects.',
          examples: [
            [
              { months: 'Sep – Dec', time: '4 PM – 9 AM' },
              { months: 'Mar – May', time: 'All day' },
            ],
          ],
        })
        .exactOptional(),
      months: z
        .string()
        .meta({
          description:
            'The months the fish is available for in the Southern hemisphere. If all year, value will be `"All year"`.',
          examples: ['Mar – May; Sep – Dec'],
        })
        .exactOptional(),
      months_array: z
        .array(z.int())
        .meta({
          description:
            'An array of integers representing the months the fish is available in the Southern hemisphere.',
          examples: [[3, 4, 5, 9, 10, 11, 12]],
        })
        .exactOptional(),
      times_by_month: z
        .object({
          '1': z.string().exactOptional(),
          '4': z.string().exactOptional(),
          '5': z.string().exactOptional(),
          '6': z.string().exactOptional(),
          '7': z.string().exactOptional(),
          '8': z.string().exactOptional(),
          '9': z.string().exactOptional(),
          '10': z.string().exactOptional(),
          '11': z.string().exactOptional(),
          '12': z.string().exactOptional(),
          "2'": z.string().exactOptional(),
          "3'": z.string().exactOptional(),
        })
        .meta({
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
        })
        .exactOptional(),
    })
    .meta({ description: 'When you can catch the fish in the Southern hemisphere.' })
    .exactOptional(),
  tank_length: z
    .float32()
    .meta({
      description: 'The length of the tank when the fish is placed as a furniture item.',
      examples: [1],
    })
    .exactOptional(),
  tank_width: z
    .float32()
    .meta({
      description: 'The width of the tank when the fish is placed as a furniture item.',
      examples: [1],
    })
    .exactOptional(),
  total_catch: z
    .int()
    .meta({
      description:
        'The total number of fish the player has to have caught before this fish will start spawning.',
      examples: [100],
    })
    .exactOptional(),
  url: z
    .string()
    .meta({
      description: 'Link to the respective Nookipedia article.',
      examples: ['https://nookipedia.com/wiki/Cherry Salmon'],
    })
    .exactOptional(),
})

export type NHFish = z.infer<typeof NHFishSchema>

export const NHFossilGroupSchema = z.object({
  description: z
    .string()
    .meta({
      description: 'A description of the fossil group.',
      examples: [
        'Ahem. Yes. The Spinosaurus was a very large, carnivorous dinosaur, roughly the size of a T. Rex. Unlike its more famous cousin, however, Spinosaurus seems to have spent a great deal of time in water. Similar to modern crocodiles, this creature lived on a diet of fish AND land-dwelling animals. Personally, I am simply relieved that it did not seek FLYING prey.',
      ],
    })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The name of the fossil group.', examples: ['Spinosaurus'] })
    .exactOptional(),
  room: z
    .int()
    .meta({
      description: "The room where the fossil group can be found in the museum's fossil section.",
      examples: [2],
    })
    .exactOptional(),
  url: z
    .string()
    .meta({
      description: 'Link to the respective Nookipedia article.',
      examples: ['https://nookipedia.com/wiki/Spinosaurus'],
    })
    .exactOptional(),
})

export type NHFossilGroup = z.infer<typeof NHFossilGroupSchema>

export const NHFossilGroupWithIndividualFossilsSchema = z.object({
  description: z
    .string()
    .meta({
      description: 'A description of the fossil group.',
      examples: [
        'Ahem. Yes. The Spinosaurus was a very large, carnivorous dinosaur, roughly the size of a T. Rex. Unlike its more famous cousin, however, Spinosaurus seems to have spent a great deal of time in water. Similar to modern crocodiles, this creature lived on a diet of fish AND land-dwelling animals. Personally, I am simply relieved that it did not seek FLYING prey.',
      ],
    })
    .exactOptional(),
  fossils: z
    .array(
      z.object({
        colors: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
        fossil_group: z.string().exactOptional(),
        hha_base: z.int().exactOptional(),
        image_url: z.string().exactOptional(),
        interactable: z.boolean().exactOptional(),
        length: z.int().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Spino Skull'] })
          .exactOptional(),
        sell: z.int().exactOptional(),
        url: z.string().exactOptional(),
        width: z.int().exactOptional(),
      }),
    )
    .meta({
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
    })
    .exactOptional(),
  matched: z
    .object({
      name: z
        .string()
        .meta({
          description: 'The name of the fossil or fossil group that matched the given query.',
          examples: ['Spino Skull'],
        })
        .exactOptional(),
      type: z
        .string()
        .meta({
          description:
            'If the query given was a fossil group, `group` would be returned. Otherwise, `individual` is returned.',
          examples: ['individual'],
        })
        .exactOptional(),
    })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The name of the fossil group.', examples: ['Spinosaurus'] })
    .exactOptional(),
  room: z
    .int()
    .meta({
      description: "The room where the fossil group can be found in the museum's fossil section.",
      examples: [2],
    })
    .exactOptional(),
  url: z
    .string()
    .meta({
      description: 'Link to the respective Nookipedia article.',
      examples: ['https://nookipedia.com/wiki/Spinosaurus'],
    })
    .exactOptional(),
})

export type NHFossilGroupWithIndividualFossils = z.infer<
  typeof NHFossilGroupWithIndividualFossilsSchema
>

export const NHFossilGroupWithIndividualFossilsNoMatchedSchema = z.object({
  description: z
    .string()
    .meta({
      description: 'A description of the fossil group.',
      examples: [
        'Ahem. Yes. The Spinosaurus was a very large, carnivorous dinosaur, roughly the size of a T. Rex. Unlike its more famous cousin, however, Spinosaurus seems to have spent a great deal of time in water. Similar to modern crocodiles, this creature lived on a diet of fish AND land-dwelling animals. Personally, I am simply relieved that it did not seek FLYING prey.',
      ],
    })
    .exactOptional(),
  fossils: z
    .array(
      z.object({
        colors: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
        fossil_group: z.string().exactOptional(),
        hha_base: z.int().exactOptional(),
        image_url: z.string().exactOptional(),
        interactable: z.boolean().exactOptional(),
        length: z.int().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Spino Skull'] })
          .exactOptional(),
        sell: z.int().exactOptional(),
        url: z.string().exactOptional(),
        width: z.int().exactOptional(),
      }),
    )
    .meta({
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
    })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The name of the fossil group.', examples: ['Spinosaurus'] })
    .exactOptional(),
  room: z
    .int()
    .meta({
      description: "The room where the fossil group can be found in the museum's fossil section.",
      examples: [2],
    })
    .exactOptional(),
  url: z
    .string()
    .meta({
      description: 'Link to the respective Nookipedia article.',
      examples: ['https://nookipedia.com/wiki/Spinosaurus'],
    })
    .exactOptional(),
})

export type NHFossilGroupWithIndividualFossilsNoMatched = z.infer<
  typeof NHFossilGroupWithIndividualFossilsNoMatchedSchema
>

export const NHFurnitureSchema = z.object({
  availability: z
    .array(z.object({ from: z.string().exactOptional(), note: z.string().exactOptional() }))
    .meta({
      description:
        'Where the furniture may be obtained from (could be multiple sources). `from` is a brief description of the source; `note`, when provided, provides additional details.',
      examples: [[{ from: "Nook's Cranny (Upgraded)", note: '' }]],
    })
    .exactOptional(),
  buy: z
    .array(z.object({ currency: z.string().exactOptional(), price: z.int().exactOptional() }))
    .meta({
      description:
        'An array of prices, for when the item may be purchased with Bells, Nook Miles, etc..',
      examples: [[{ currency: 'Bells', price: 31000 }]],
    })
    .exactOptional(),
  category: z
    .enum(['Housewares', 'Miscellaneous', 'Wall-mounted'])
    .meta({
      description: "The category of item as shown in the player's inventory.",
      examples: ['Housewares'],
    })
    .exactOptional(),
  custom_body_part: z
    .string()
    .meta({
      description:
        'If the item has variations, this is the name of the furniture part that changes. For example, for many bamboo items, the custom body part is "Bamboo" as the bamboo color is able to be customized.',
      examples: [''],
    })
    .exactOptional(),
  custom_kit_type: z
    .string()
    .meta({
      description:
        'The item that needs to be consumed to customize this item. The vast majority are "Customization Kit", but a small selection of items will require a different item, such as items in the Spooky Series requireing pumpkins.',
      examples: [''],
    })
    .exactOptional(),
  custom_kits: z
    .int()
    .meta({
      description:
        'The number of `custom_kit_type`s (e.g. Customization Kits) that are needed to customize this item. Value is 0 if the item is not customizable.',
      examples: [0],
    })
    .exactOptional(),
  custom_pattern_part: z
    .string()
    .meta({
      description:
        'If the item\'s pattern can be customized, this is the name of the furniture part that can have a pattern applied to it. For example, for the Baby Chair, the custom pattern part is "Cushion" as the cushion on the chair may have a pattern applied.',
      examples: [''],
    })
    .exactOptional(),
  customizable: z
    .boolean()
    .meta({
      description: 'Whether or not the item is customizable via a crafting table.',
      examples: [false],
    })
    .exactOptional(),
  door_decor: z
    .boolean()
    .meta({
      description: "Whether this item may be placed on the exterior door of the player's house.",
      examples: [false],
    })
    .exactOptional(),
  functions: z
    .array(
      z.enum([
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
    )
    .meta({
      description:
        'A list of functionalities (if any) that the item has. For example, furniture that items can be placed on topof will have "Table" as a function..',
      examples: [['Dresser']],
    })
    .exactOptional(),
  grid_length: z
    .float32()
    .meta({
      description: 'The number of lengthwise grid spaces this item takes up.',
      examples: [1],
    })
    .exactOptional(),
  grid_width: z
    .float32()
    .meta({ description: 'The number of widthwise grid spaces this item takes up.', examples: [2] })
    .exactOptional(),
  height: z
    .float32()
    .meta({
      description:
        'The height of the object. One in-game block is 10 units tall, while the player is 15.1324 units tall.',
      examples: [15.98677],
    })
    .exactOptional(),
  hha_base: z
    .int()
    .meta({
      description:
        "The base value that the item provides to a player's Happy Home Academy score when placed in their home.",
      examples: [251],
    })
    .exactOptional(),
  hha_category: z
    .string()
    .meta({
      description:
        'The HHA category the item is a part of, if any. If the item does not have an HHA category, this will be an empty string.',
      examples: ['Dresser'],
    })
    .exactOptional(),
  item_series: z
    .string()
    .meta({
      description:
        'The [furniture series](https://nookipedia.com/wiki/Series_(furniture)) the item is a part of, if any. A series is a collection of furniture and interior items, all with the same theme. If the item is not part of a series, this will be an empty string.',
      examples: ['Antique'],
    })
    .exactOptional(),
  item_set: z
    .string()
    .meta({
      description:
        'The [furniture set](https://nookipedia.com/wiki/Set) the item is a part of, if any. A set is a smaller collection of related furniture items. If the item is not part of a set, this will be an empty string.',
      examples: [''],
    })
    .exactOptional(),
  lucky: z
    .boolean()
    .meta({
      description:
        'Whether or not the item is lucky. Lucky items give a 777-point HHA bonus. Some items are only counted as lucky in certain seasons, as indicated by the `lucky_season` field.',
      examples: [false],
    })
    .exactOptional(),
  lucky_season: z
    .enum(['', 'All year', 'Spring', 'Summer', 'Autumn', 'Winter'])
    .meta({
      description:
        'The season in which the item is lucky (or "All year" if lucky throughout the entire year). Items that are not lucky will have this field as an empty string.',
      examples: [''],
    })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The name of the furniture.', examples: ['Antique Vanity'] })
    .exactOptional(),
  notes: z
    .string()
    .meta({
      description:
        'Any additional miscellaneous information about the item, such as a name change from a past update.',
      examples: [''],
    })
    .exactOptional(),
  pattern_total: z
    .union([
      z.literal(0),
      z.literal(1),
      z.literal(2),
      z.literal(3),
      z.literal(4),
      z.literal(5),
      z.literal(6),
      z.literal(7),
      z.literal(8),
    ])
    .meta({
      description:
        'The number of default patterns available to customize the item with, between 0 and 8. For items with customizable patterns, the player may also customize with patterns of their own.',
      examples: [0],
    })
    .exactOptional(),
  sell: z
    .int()
    .meta({
      description: "The number of Bells the item can be sold to Nook's store for.",
      examples: [7750],
    })
    .exactOptional(),
  tag: z
    .string()
    .meta({
      description:
        'The tag of an item, if any, which denotes a specific use or relation to an event. Tags are determined by Nintendo. Examples include "Chair", "Musical Instrument", and "Mario". If the item does not have a tag, this will be an empty string.',
      examples: ['Dresser'],
    })
    .exactOptional(),
  themes: z
    .array(z.string())
    .meta({
      description:
        'A list of [themes](https://nookipedia.com/wiki/Theme_(furniture)) (if any) that the item belongs to.',
      examples: [['Living Room', 'Expensive']],
    })
    .exactOptional(),
  unlocked: z
    .boolean()
    .meta({
      description:
        "Whether the item is available through legitimate gameplay. Some items are added to the game files in an update, but aren't actually made available until a subsequent update unlocks them.",
      examples: [true],
    })
    .exactOptional(),
  url: z
    .string()
    .meta({
      description: 'Link to the respective Nookipedia article.',
      examples: ['https://nookipedia.com/wiki/Item:Antique_Vanity_(New_Horizons)'],
    })
    .exactOptional(),
  variation_total: z
    .union([
      z.literal(0),
      z.literal(1),
      z.literal(2),
      z.literal(3),
      z.literal(4),
      z.literal(5),
      z.literal(6),
      z.literal(7),
      z.literal(8),
    ])
    .meta({ description: 'The number of variations, between 0 and 8.', examples: [3] })
    .exactOptional(),
  variations: z
    .array(
      z.object({
        colors: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
        image_url: z.string().exactOptional(),
        pattern: z.string().exactOptional(),
        variation: z.string().exactOptional(),
      }),
    )
    .meta({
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
    })
    .exactOptional(),
  version_added: z
    .string()
    .meta({
      description:
        'The version of *New Horizons* that the item was added. Items that were included at the game\'s launch have version "1.0.0".',
      examples: ['1.0.0'],
    })
    .exactOptional(),
})

export type NHFurniture = z.infer<typeof NHFurnitureSchema>

export const NHIndividualFossilSchema = z.object({
  colors: z
    .array(
      z.enum([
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
    )
    .meta({ examples: [['Brown']] })
    .exactOptional(),
  fossil_group: z
    .string()
    .meta({
      description: 'The name of the group that the fossil belongs to.',
      examples: ['Spinosaurus'],
    })
    .exactOptional(),
  hha_base: z
    .int()
    .meta({
      description:
        "The base value that the item provides to a player's Happy Home Academy score when placed in their home.",
      examples: [87],
    })
    .exactOptional(),
  image_url: z
    .string()
    .meta({
      description: "Image of the fossil's icon. dodo.ac is Nookipedia's CDN server.",
      examples: ['https://dodo.ac/np/images/7/7b/Spino_Skull_NH_Icon.png'],
    })
    .exactOptional(),
  interactable: z
    .boolean()
    .meta({ description: 'Whether or not the item can be interacted with.', examples: [false] })
    .exactOptional(),
  length: z
    .int()
    .meta({ description: 'The length of the fossil.', examples: [2] })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The name of the fossil.', examples: ['Spino Skull'] })
    .exactOptional(),
  sell: z
    .int()
    .meta({
      description: "The number of bells the item can be sold to Nook's store for.",
      examples: [4000],
    })
    .exactOptional(),
  url: z
    .string()
    .meta({
      description: 'Link to the respective Nookipedia article.',
      examples: ['https://nookipedia.com/wiki/Spinosaurus'],
    })
    .exactOptional(),
  width: z
    .int()
    .meta({ description: 'The width of the fossil.', examples: [2] })
    .exactOptional(),
})

export type NHIndividualFossil = z.infer<typeof NHIndividualFossilSchema>

export const NHInteriorSchema = z.object({
  availability: z
    .array(z.object({ from: z.string().exactOptional(), note: z.string().exactOptional() }))
    .meta({
      description:
        'Where the clothing may be obtained from (could be multiple sources). `from` is a brief description of the source; `note`, when provided, provides additional details.',
      examples: [[{ from: "Nook's", note: '' }]],
    })
    .exactOptional(),
  buy: z
    .array(z.object({ currency: z.string().exactOptional(), price: z.int().exactOptional() }))
    .meta({
      description:
        'An array of prices, for when the interior may be purchased with Bells, Nook Miles, etc..',
      examples: [[{ currency: 'Bells', price: 1560 }]],
    })
    .exactOptional(),
  category: z
    .enum(['Floors', 'Wallpaper', 'Rugs'])
    .meta({
      description: "The category of item as shown in the player's inventory.",
      examples: ['Wallpaper'],
    })
    .exactOptional(),
  colors: z
    .enum([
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
    ])
    .meta({ description: '(WIP)', examples: [['White', 'Colorful']] })
    .exactOptional(),
  grid_length: z
    .float32()
    .meta({
      description: 'The number of lengthwise grid spaces this item takes up.',
      examples: [1],
    })
    .exactOptional(),
  grid_width: z
    .float32()
    .meta({ description: 'The number of widthwise grid spaces this item takes up.', examples: [2] })
    .exactOptional(),
  hha_base: z
    .int()
    .meta({
      description:
        "The base value that the item provides to a player's Happy Home Academy score when placed in their home.",
      examples: [0],
    })
    .exactOptional(),
  hha_category: z
    .string()
    .meta({
      description:
        'The HHA category the item is a part of, if any. If the item does not have an HHA category, this will be an empty string.',
      examples: ['Dresser'],
    })
    .exactOptional(),
  image_url: z
    .string()
    .meta({
      description: "Image of the interior. dodo.ac is Nookipedia's CDN server.",
      examples: ['https://dodo.ac/np/images/2/2d/Abstract_Wall_NH_Icon.png'],
    })
    .exactOptional(),
  item_series: z
    .string()
    .meta({
      description:
        'The [furniture series](https://nookipedia.com/wiki/Series_(furniture)) the item is a part of, if any. A series is a collection of furniture and interior items, all with the same theme. If the item is not part of a series, this will be an empty string.',
      examples: [''],
    })
    .exactOptional(),
  item_set: z
    .string()
    .meta({
      description:
        'The [furniture set](https://nookipedia.com/wiki/Set) the item is a part of, if any. A set is a smaller collection of related furniture items. If the item is not part of a set, this will be an empty string.',
      examples: [''],
    })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The name of the interior.', examples: ['Abstract Wall'] })
    .exactOptional(),
  notes: z
    .string()
    .meta({
      description:
        'Any additional miscellaneous information about the item, such as a name change from a past update.',
      examples: [''],
    })
    .exactOptional(),
  sell: z
    .int()
    .meta({
      description: "The number of Bells the interior can be sold to Nook's store for.",
      examples: [200],
    })
    .exactOptional(),
  tag: z
    .string()
    .meta({
      description:
        'The tag of an item, if any, which denotes a specific use or relation to an event. Tags are determined by Nintendo. Examples include "Chair", "Musical Instrument", and "Mario". If the item does not have a tag, this will be an empty string.',
      examples: ['Dresser'],
    })
    .exactOptional(),
  themes: z
    .array(z.string())
    .meta({
      description:
        'A list of [themes](https://nookipedia.com/wiki/Theme_(furniture)) (if any) that the item belongs to.',
      examples: [['Shop', 'Facility']],
    })
    .exactOptional(),
  unlocked: z
    .boolean()
    .meta({
      description:
        "Whether the item is available through legitimate gameplay. Some items are added to the game files in an update, but aren't actually made available until a subsequent update unlocks them.",
      examples: [true],
    })
    .exactOptional(),
  url: z
    .string()
    .meta({
      description: 'Link to the respective Nookipedia article.',
      examples: ['https://nookipedia.com/wiki/Item:Abstract_Wall_(New_Horizons)'],
    })
    .exactOptional(),
  version_added: z
    .string()
    .meta({
      description:
        'The version of *New Horizons* that the item was added. Items that were included at the game\'s launch have version "1.0.0".',
      examples: ['1.0.0'],
    })
    .exactOptional(),
})

export type NHInterior = z.infer<typeof NHInteriorSchema>

export const NHItemSchema = z.object({
  availability: z
    .array(z.object({ from: z.string().exactOptional(), note: z.string().exactOptional() }))
    .meta({
      description:
        'Where the clothing may be obtained from (could be multiple sources). `from` is a brief description of the source; `note`, when provided, provides additional details.',
      examples: [[{ from: "Nook's", note: '' }]],
    })
    .exactOptional(),
  buy: z
    .array(z.object({ currency: z.string().exactOptional(), price: z.int().exactOptional() }))
    .meta({
      description:
        'An array of prices, for when the interior may be purchased with Bells, Nook Miles, etc..',
      examples: [[{ currency: 'Bells', price: 280 }]],
    })
    .exactOptional(),
  edible: z
    .boolean()
    .meta({ description: 'Whether the item is edible or not.', examples: [false] })
    .exactOptional(),
  hha_base: z
    .int()
    .meta({
      description:
        "The base value that the item provides to a player's Happy Home Academy score when placed in their home.",
      examples: [0],
    })
    .exactOptional(),
  image_url: z
    .string()
    .meta({
      description: "Image of the interior. dodo.ac is Nookipedia's CDN server.",
      examples: ['https://dodo.ac/np/images/9/9f/Acorn_NH_Icon.png'],
    })
    .exactOptional(),
  is_fence: z
    .boolean()
    .meta({ description: 'Whether or not the item is a fence or not.', examples: [false] })
    .exactOptional(),
  material_name_sort: z
    .int()
    .meta({ description: '(WIP)', examples: [0] })
    .exactOptional(),
  material_seasonality: z
    .string()
    .meta({ description: '(WIP)', examples: ['Autumn'] })
    .exactOptional(),
  material_seasonality_sort: z
    .int()
    .meta({ description: '(WIP)', examples: [3] })
    .exactOptional(),
  material_sort: z
    .int()
    .meta({ description: '(WIP)', examples: [3] })
    .exactOptional(),
  material_type: z
    .enum([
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
    ])
    .meta({ description: '(WIP)', examples: ['Tree'] })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The name of the item.', examples: ['Acorn'] })
    .exactOptional(),
  notes: z
    .string()
    .meta({
      description:
        'Any additional miscellaneous information about the item, such as a name change from a past update.',
      examples: [''],
    })
    .exactOptional(),
  plant_type: z
    .enum(['', 'Pumpkin', 'Flower', 'Bush', 'Tree'])
    .meta({ description: '(WIP)', examples: [''] })
    .exactOptional(),
  sell: z
    .int()
    .meta({
      description: "The number of bells the item can be sold to Nook's store for.",
      examples: [200],
    })
    .exactOptional(),
  stack: z
    .int()
    .meta({
      description: 'How much the item can stack up to in a single inventory slot.',
      examples: [30],
    })
    .exactOptional(),
  unlocked: z
    .boolean()
    .meta({
      description:
        "Whether the item is available through legitimate gameplay. Some items are added to the game files in an update, but aren't actually made available until a subsequent update unlocks them.",
      examples: [true],
    })
    .exactOptional(),
  url: z
    .string()
    .meta({
      description: 'Link to the respective Nookipedia article.',
      examples: ['https://nookipedia.com/wiki/Item:Acorn_(New_Horizons)'],
    })
    .exactOptional(),
  version_added: z
    .string()
    .meta({
      description:
        'The version of *New Horizons* that the item was added. Items that were included at the game\'s launch have version "1.0.0".',
      examples: ['1.0.0'],
    })
    .exactOptional(),
})

export type NHItem = z.infer<typeof NHItemSchema>

export const NHPhotoSchema = z.object({
  availability: z
    .array(z.object({ from: z.string().exactOptional(), note: z.string().exactOptional() }))
    .meta({
      description:
        'Where the photo may be obtained from (could be multiple sources). `from` is a brief description of the source; `note`, when provided, provides additional details.',
      examples: [[{ from: 'Friendship', note: '' }]],
    })
    .exactOptional(),
  buy: z
    .array(z.object({ currency: z.string().exactOptional(), price: z.int().exactOptional() }))
    .meta({
      description:
        'An array of prices, for when the item may be purchased with Bells, Nook Miles, etc..',
      examples: [[]],
    })
    .exactOptional(),
  category: z
    .enum(['Photos', 'Posters'])
    .meta({
      description: "The category of item as shown in the player's inventory.",
      examples: ['Accessories'],
    })
    .exactOptional(),
  custom_body_part: z
    .string()
    .meta({
      description:
        'If the item has variations, this is the name of the furniture part that changes. For example, for many bamboo items, the custom body part is "Bamboo" as the bamboo color is able to be customized.',
      examples: ['Frame'],
    })
    .exactOptional(),
  custom_kits: z
    .int()
    .meta({
      description:
        'The number of `custom_kit_type`s (e.g. Customization Kits) that are needed to customize this item. Value is 0 if the item is not customizable.',
      examples: [1],
    })
    .exactOptional(),
  customizable: z
    .boolean()
    .meta({
      description: 'Whether or not the item is customizable via a crafting table.',
      examples: [false],
    })
    .exactOptional(),
  grid_length: z
    .float32()
    .meta({
      description: 'The number of lengthwise grid spaces this item takes up.',
      examples: [1],
    })
    .exactOptional(),
  grid_width: z
    .float32()
    .meta({ description: 'The number of widthwise grid spaces this item takes up.', examples: [2] })
    .exactOptional(),
  interactable: z
    .boolean()
    .meta({
      description:
        'Whether or not the item can be interacted with. This field is true for all photos and false for all posters.',
      examples: [true],
    })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The name of the photo.', examples: ["Admiral's Photo"] })
    .exactOptional(),
  sell: z
    .int()
    .meta({
      description: 'The number of Bells the photo can be sold to the store for.',
      examples: [10],
    })
    .exactOptional(),
  unlocked: z
    .boolean()
    .meta({
      description:
        "Whether the item is available through legitimate gameplay. Some items are added to the game files in an update, but aren't actually made available until a subsequent update unlocks them.",
      examples: [true],
    })
    .exactOptional(),
  url: z
    .string()
    .meta({
      description: 'Link to the respective Nookipedia article.',
      examples: ["https://nookipedia.com/wiki/Item:Admiral's_Photo_(New_Horizons)"],
    })
    .exactOptional(),
  variations: z
    .array(
      z.object({
        colors: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
        image_url: z.string().exactOptional(),
        variation: z.string().exactOptional(),
      }),
    )
    .meta({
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
    })
    .exactOptional(),
  version_added: z
    .string()
    .meta({
      description:
        'The version of *New Horizons* that the item was added. Items that were included at the game\'s launch have version "1.0.0".',
      examples: ['1.0.0'],
    })
    .exactOptional(),
})

export type NHPhoto = z.infer<typeof NHPhotoSchema>

export const NHRecipeSchema = z.object({
  availability: z
    .array(z.object({ from: z.string().exactOptional(), note: z.string().exactOptional() }))
    .meta({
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
    })
    .exactOptional(),
  buy: z
    .array(z.object({ currency: z.string().exactOptional(), price: z.int().exactOptional() }))
    .meta({
      description:
        'An array of prices, for when the recipe may be purchased with Bells, Nook Miles, etc. The majority of recipes cannot be bought (in which case this array will be empty).',
      examples: [[{ currency: 'Bells', price: 280 }]],
    })
    .exactOptional(),
  image_url: z
    .string()
    .meta({
      description: "Image of the item the recipe crafts. dodo.ac is Nookipedia's CDN server.",
      examples: ['https://dodo.ac/np/images/a/ac/Flimsy_Axe_NH_DIY_Icon.png'],
    })
    .exactOptional(),
  materials: z
    .array(z.object({ count: z.int().exactOptional(), name: z.string().exactOptional() }))
    .meta({
      description: 'The list of materials required to craft the item.',
      examples: [
        [
          { count: 5, name: 'Tree Branch' },
          { count: 1, name: 'Stone' },
        ],
      ],
    })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The name of the recipe.', examples: ['Flimsy Axe'] })
    .exactOptional(),
  recipes_to_unlock: z
    .int()
    .meta({
      description: 'How many recipes the player has to have learned to unlock this one.',
      examples: [0],
    })
    .exactOptional(),
  sell: z
    .int()
    .meta({
      description: "The number of Bells the sea creature can be sold to Nook's store for.",
      examples: [200],
    })
    .exactOptional(),
  serial_id: z
    .int()
    .meta({ description: 'The unique in-game ID of the recipe.', examples: [100] })
    .exactOptional(),
  url: z
    .string()
    .meta({
      description: 'Link to the respective Nookipedia article.',
      examples: ['https://nookipedia.com/wiki/Item:Flimsy_Axe_(New_Horizons)'],
    })
    .exactOptional(),
})

export type NHRecipe = z.infer<typeof NHRecipeSchema>

export const NHSeaCreatureSchema = z.object({
  catchphrases: z
    .array(z.string())
    .meta({
      description:
        'An array of possible catchphrases the player says after catching the sea creature. Most critters have just one, but some can have multiple.',
      examples: [['I got an octopus! It can give four hugs at once!']],
    })
    .exactOptional(),
  image_url: z
    .string()
    .meta({
      description: "Image of the sea creature. dodo.ac is Nookipedia's CDN server.",
      examples: ['https://dodo.ac/np/images/5/58/Octopus_NH_Icon.png'],
    })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'Name of the sea creature.', examples: ['Octopus'] })
    .exactOptional(),
  north: z
    .object({
      availability_array: z
        .array(z.object({ months: z.string().exactOptional(), time: z.string().exactOptional() }))
        .meta({
          description:
            'An array of objects, each object holding a months string and the time the critter is availabile during the specified month(s) in the northern hemisphere. Most critters will have just one object. A small number of critters have variable time availability in which case this array will have multiple objects.',
          examples: [[{ months: 'All year', time: 'All day' }]],
        })
        .exactOptional(),
      months: z
        .string()
        .meta({
          description:
            'The months the sea creature is available for in the Northern hemisphere. If all year, value will be `"All year"`.',
          examples: ['Jul – Sep'],
        })
        .exactOptional(),
      months_array: z
        .array(z.int())
        .meta({
          description:
            'An array of integers representing the months the sea creature is available in the Northern hemisphere.',
          examples: [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]],
        })
        .exactOptional(),
      times_by_month: z
        .object({
          '1': z.string().exactOptional(),
          '2': z.string().exactOptional(),
          '3': z.string().exactOptional(),
          '4': z.string().exactOptional(),
          '5': z.string().exactOptional(),
          '6': z.string().exactOptional(),
          '7': z.string().exactOptional(),
          '8': z.string().exactOptional(),
          '9': z.string().exactOptional(),
          '10': z.string().exactOptional(),
          '11': z.string().exactOptional(),
          '12': z.string().exactOptional(),
        })
        .meta({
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
        })
        .exactOptional(),
    })
    .meta({ description: 'When you can catch the sea creature in the Northern hemisphere.' })
    .exactOptional(),
  number: z
    .int()
    .meta({
      description: 'In-game sea creature number, marking position in the Critterpedia.',
      examples: [20],
    })
    .exactOptional(),
  rarity: z
    .string()
    .meta({
      description:
        'How rare the sea creature is. Note that this field is currently empty for most sea creatures as we do not yet know how exactly sea creature rarities are calculated in the game code.',
      examples: ['Uncommon'],
    })
    .exactOptional(),
  render_url: z
    .string()
    .meta({
      description: "Render of the sea creature. dodo.ac is Nookipedia's CDN server.",
      examples: ['https://dodo.ac/np/images/2/27/Octopus_NH.png'],
    })
    .exactOptional(),
  sell_nook: z
    .int()
    .meta({
      description: "The number of Bells the sea creature can be sold to Nook's store for.",
      examples: [160],
    })
    .exactOptional(),
  shadow_movement: z
    .enum(['Stationary', 'Very slow', 'Slow', 'Medium', 'Fast', 'Very fast'])
    .meta({
      description: 'Short descriptor of where the sea creature can be found.',
      examples: ['Slow'],
    })
    .exactOptional(),
  shadow_size: z
    .enum(['X-Small', 'Small', 'Medium', 'Large', 'X-Large'])
    .meta({
      description: 'Short descriptor of where the sea creature can be found.',
      examples: ['Medium'],
    })
    .exactOptional(),
  south: z
    .object({
      availability_array: z
        .array(z.object({ months: z.string().exactOptional(), time: z.string().exactOptional() }))
        .meta({
          description:
            'An array of objects, each object holding a months string and the time the critter is availabile during the specified month(s) in the southern hemisphere. Most critters will have just one object. A small number of critters have variable time availability in which case this array will have multiple objects.',
          examples: [[{ months: 'All year', time: 'All day' }]],
        })
        .exactOptional(),
      months: z
        .string()
        .meta({
          description:
            'The months the sea creature is available for in the Southern hemisphere. If all year, value will be `"All year"`.',
          examples: ['Jan – Mar'],
        })
        .exactOptional(),
      months_array: z
        .array(z.int())
        .meta({
          description:
            'An array of integers representing the months the sea creature is available in the Southern hemisphere.',
          examples: [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]],
        })
        .exactOptional(),
      times_by_month: z
        .object({
          '1': z.string().exactOptional(),
          '2': z.string().exactOptional(),
          '3': z.string().exactOptional(),
          '4': z.string().exactOptional(),
          '5': z.string().exactOptional(),
          '6': z.string().exactOptional(),
          '7': z.string().exactOptional(),
          '8': z.string().exactOptional(),
          '9': z.string().exactOptional(),
          '10': z.string().exactOptional(),
          '11': z.string().exactOptional(),
          '12': z.string().exactOptional(),
        })
        .meta({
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
        })
        .exactOptional(),
    })
    .meta({ description: 'When you can catch the sea creature in the Southern hemisphere.' })
    .exactOptional(),
  tank_length: z
    .float32()
    .multipleOf(0.1)
    .meta({
      description: 'The length of the tank when the sea creature is placed as a furniture item.',
      examples: [1],
    })
    .exactOptional(),
  tank_width: z
    .float32()
    .multipleOf(0.1)
    .meta({
      description: 'The width of the tank when the sea creature is placed as a furniture item.',
      examples: [1],
    })
    .exactOptional(),
  total_catch: z
    .int()
    .meta({
      description:
        'The total number of sea creatures the player has to have caught before this sea creature will start spawning.',
      examples: [0],
    })
    .exactOptional(),
  url: z
    .string()
    .meta({
      description: 'Link to the respective Nookipedia article.',
      examples: ['https://nookipedia.com/wiki/Octopus_(fish)'],
    })
    .exactOptional(),
})

export type NHSeaCreature = z.infer<typeof NHSeaCreatureSchema>

export const NHToolSchema = z.object({
  availability: z
    .array(z.object({ from: z.string().exactOptional(), note: z.string().exactOptional() }))
    .meta({
      description:
        'Where the tool may be obtained from (could be multiple sources). `from` is a brief description of the source; `note`, when provided, provides additional details.',
      examples: [
        [
          { from: "Nook's Cranny", note: '' },
          { from: 'Crafting', note: '' },
        ],
      ],
    })
    .exactOptional(),
  buy: z
    .array(z.object({ currency: z.string().exactOptional(), price: z.int().exactOptional() }))
    .meta({
      description:
        'An array of prices, for when the item may be purchased with Bells, Nook Miles, etc..',
      examples: [[{ price: 2550 }, { currency: 'Bells' }]],
    })
    .exactOptional(),
  custom_body_part: z
    .string()
    .meta({
      description:
        'If the item has variations, this is the name of the furniture part that changes. For example, for many bamboo items, the custom body part is "Bamboo" as the bamboo color is able to be customized.',
      examples: [''],
    })
    .exactOptional(),
  custom_kits: z
    .int()
    .meta({
      description:
        'The number of `custom_kit_type`s (e.g. Customization Kits) that are needed to customize this item. Value is 0 if the item is not customizable.',
      examples: [0],
    })
    .exactOptional(),
  customizable: z
    .boolean()
    .meta({
      description: 'Whether or not the item is customizable via a crafting table.',
      examples: [false],
    })
    .exactOptional(),
  hha_base: z
    .int()
    .meta({
      description:
        "The base value that the item provides to a player's Happy Home Academy score when placed in their home.",
      examples: [0],
    })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The name of the tool.', examples: ['Axe'] })
    .exactOptional(),
  notes: z
    .string()
    .meta({
      description:
        'Any additional miscellaneous information about the item, such as a name change from a past update.',
      examples: [''],
    })
    .exactOptional(),
  sell: z
    .int()
    .meta({
      description: 'The number of bells the tool can be sold to the store for.',
      examples: [625],
    })
    .exactOptional(),
  unlocked: z
    .boolean()
    .meta({
      description:
        "Whether the item is available through legitimate gameplay. Some items are added to the game files in an update, but aren't actually made available until a subsequent update unlocks them.",
      examples: [true],
    })
    .exactOptional(),
  url: z
    .string()
    .meta({
      description: 'Link the the respective Nookipedia article.',
      examples: ['https://nookipedia.com/wiki/Item:Axe_(New_Horizons)'],
    })
    .exactOptional(),
  uses: z
    .int()
    .meta({ description: 'How many times the tool can be used before breaking.', examples: [100] })
    .exactOptional(),
  variations: z
    .array(
      z.object({ image_url: z.string().exactOptional(), variation: z.string().exactOptional() }),
    )
    .meta({
      description:
        'An array of objects, each object representing a variation of the tool. Tools that has no variations (only one version) will have a single variation object with the image URL and colors, but the `variation` field will be empty. Tools with multiple variations will have the `variation` fields defined with the name of each variation.',
      examples: [[{ image_url: 'https://dodo.ac/np/images/f/fa/Axe_NH_Icon.png', variation: '' }]],
    })
    .exactOptional(),
  version_added: z
    .string()
    .meta({
      description:
        'The version of *New Horizons* that the item was added. Items that were included at the game\'s launch have version "1.0.0".',
      examples: ['1.0.0'],
    })
    .exactOptional(),
})

export type NHTool = z.infer<typeof NHToolSchema>

export const VillagerSchema = z.object({
  alt_name: z
    .string()
    .meta({
      description:
        'A previous name for the villager. A very small number of villagers changed names between earlier games, such as Sally being known as Hazel in the original game.',
      examples: [''],
    })
    .exactOptional(),
  appearances: z
    .array(z.enum(['DNM', 'AC', 'E_PLUS', 'WW', 'CF', 'NL', 'WA', 'NH', 'FILM', 'HHD', 'PC']))
    .meta({
      description:
        'List of official media the villager appeared in. `DNM` is *Doubutsu no Mori* for the Nintendo 64 (Japan-exclusive); `AC` is *Animal Crossing* for GameCube; `E_PLUS` is *Doubutsu no Mori e+* for GameCube (expanded port of AC, Japan-exclusive); `WW` is *Wild World* for the DS; `CF` is *City Folk* for Wii; `NL` is *New Leaf* for 3DS; `WA` is *Welcome amiibo*, the *New Leaf* expansion; `NH` is *New Horizons* for Switch; `FILM` is the *Doubutsu no Mori* Japan-exclusive film; `HHD` is *Happy Home Designer* for the Wii; and `PC` is *Pocket Camp* for mobile.',
      examples: [['DNM', 'AC', 'E_PLUS', 'WW', 'CF', 'NL', 'WA', 'NH', 'HHD', 'PC']],
    })
    .exactOptional(),
  birthday_day: z
    .string()
    .meta({
      description:
        "Birthday day of the villager. Note that villager birthdays were not introduced until *Wild World*. For villagers who didn't appear in *Wild World* or any later games, this field will be an empty string.",
      examples: ['13'],
    })
    .exactOptional(),
  birthday_month: z
    .string()
    .meta({
      description:
        "Birthday month of the villager. Note that villager birthdays were not introduced until *Wild World*. For villagers who didn't appear in *Wild World* or any later games, this field will be an empty string.",
      examples: ['February'],
    })
    .exactOptional(),
  clothing: z
    .string()
    .meta({
      description:
        "The villager's default clothing. This will be the clothing from the latest game (i.e. if the villager had varying phrases between *Wild World* and *New Horizons*, this will be the *New Horizons* clothing).",
      examples: ['Simple Parka'],
    })
    .exactOptional(),
  debut: z
    .enum(['DNM', 'AC', 'E_PLUS', 'WW', 'CF', 'NL', 'WA', 'NH', 'FILM', 'HHD', 'PC'])
    .meta({
      description:
        'The first *Animal Crossing* game the villager appeared in. `DNM` is *Doubutsu no Mori* for the Nintendo 64 (Japan-exclusive); `AC` is *Animal Crossing* for GameCube; `E_PLUS` is *Doubutsu no Mori e+* for GameCube (expanded port of AC, Japan-exclusive); `WW` is *Wild World* for the DS; `CF` is *City Folk* for Wii; `NL` is *New Leaf* for 3DS; `WA` is *Welcome amiibo*, the *New Leaf* expansion; `NH` is *New Horizons* for Switch; `FILM` is the *Doubutsu no Mori* Japan-exclusive film; `HHD` is *Happy Home Designer* for the Wii; and `PC` is *Pocket Camp* for mobile.',
      examples: ['DNM'],
    })
    .exactOptional(),
  gender: z
    .enum(['Male', 'Female'])
    .meta({
      description: 'Gender of the villager. In *Animal Crossing*, only male and female are used.',
      examples: ['Male'],
    })
    .exactOptional(),
  id: z
    .string()
    .meta({
      description:
        "The game's internal identifier for the villager. Not all villagers have IDs; villagers who appeared in any game including or after *Wild World* have a consistent ID between games.",
      examples: ['flg01'],
    })
    .exactOptional(),
  image_url: z
    .string()
    .meta({
      description:
        "Image of the villager from the latest game the villager appeared in. dodo.ac is Nookipedia's CDN server.",
      examples: ['https://dodo.ac/np/images/9/94/Ribbot_NH.png'],
    })
    .exactOptional(),
  islander: z
    .boolean()
    .meta({
      description:
        'Whether the villager was an island in *Animal Crossing* for GameCube. Only a small number of villagers (36) were islanders.',
      examples: [false],
    })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'Name of the villager.', examples: ['Ribbot'] })
    .exactOptional(),
  nh_details: z
    .object({
      catchphrase: z
        .string()
        .meta({
          description: 'The default phrase a villager will use when speaking to the player.',
          examples: ['zzrrbbit'],
        })
        .exactOptional(),
      clothing: z
        .string()
        .meta({
          description: 'The default clothing that the villager wears.',
          examples: ['Simple Parka'],
        })
        .exactOptional(),
      clothing_variation: z
        .string()
        .meta({
          description: 'The variation of the clothing (usually a color).',
          examples: ['Light Blue'],
        })
        .exactOptional(),
      fav_colors: z
        .array(z.string())
        .meta({
          description:
            "The villager's favorite colors (giving the villager a gift with one of their favorite colors increases friendship points).",
          examples: [['Blue', 'Aqua']],
        })
        .exactOptional(),
      fav_styles: z
        .array(z.string())
        .meta({
          description: "The villager's favorite clothing styles.",
          examples: [['Simple', 'Active']],
        })
        .exactOptional(),
      hobby: z
        .enum(['Education', 'Fashion', 'Fitness', 'Music', 'Nature', 'Play'])
        .meta({
          description:
            "The villager's primary hobby, which determines most of the activities they will do around the island (e.g. education villagers will frequently read books and visit the museum). Learn more at https://nookipedia.com/wiki/Hobbies",
          examples: ['Fitness'],
        })
        .exactOptional(),
      house_exterior_url: z
        .string()
        .meta({
          description:
            "A rendered model of the villager's house exterior. Note that this is not an official Nintendo asset, but a render based of the in-game model.",
          examples: ['https://dodo.ac/np/images/4/42/House_of_Ribbot_NH_Model.png'],
        })
        .exactOptional(),
      house_flooring: z
        .string()
        .meta({
          description: "The flooring in the villager's house.",
          examples: ['Future-Tech Flooring'],
        })
        .exactOptional(),
      house_interior_url: z
        .string()
        .meta({
          description: "A screenshot of the villager's house interior.",
          examples: ['https://dodo.ac/np/images/8/86/House_of_Ribbot_NH.png'],
        })
        .exactOptional(),
      house_music: z
        .string()
        .meta({ description: "The music in the villager's house.", examples: ['K.K. Technopop'] })
        .exactOptional(),
      house_music_note: z
        .string()
        .meta({
          description:
            'Any notes about the villager\'s music. If populated, this is usually "Does not contain a stereo initially", meaning that the villager\'s house will not play music unless provided with a stereo.',
          examples: [''],
        })
        .exactOptional(),
      house_wallpaper: z
        .string()
        .meta({
          description: "The wallpaper in the villager's house.",
          examples: ['Circuit-Board Wall'],
        })
        .exactOptional(),
      icon_url: z
        .string()
        .meta({
          description:
            "The villager's icon of their head. See https://nookipedia.com/wiki/Category:New_Horizons_character_icons for full list.",
          examples: ['https://dodo.ac/np/images/8/87/Ribbot_NH_Villager_Icon.png'],
        })
        .exactOptional(),
      image_url: z
        .string()
        .meta({
          description: 'Image of the villager from *New Horizons*.',
          examples: ['https://dodo.ac/np/images/9/94/Ribbot_NH.png'],
        })
        .exactOptional(),
      photo_url: z
        .string()
        .meta({
          description:
            "The villager's photo, received by the player after attaining a certain friendship level. See https://nookipedia.com/wiki/Category:New_Horizons_pictures for full list.",
          examples: ['https://dodo.ac/np/images/0/03/RibbotPicACNH.png'],
        })
        .exactOptional(),
      quote: z
        .string()
        .meta({
          description: "The villager's quote, as found on the back of their in-game photo.",
          examples: ['Never rest, never rust.'],
        })
        .exactOptional(),
      'sub-personality': z
        .enum(['A', 'B'])
        .meta({
          description:
            'Each personality in *New Horizons* has two sub-personalities, currently referred to as just A and B. The effect of a sub-personality is currently unknown.',
          examples: ['B'],
        })
        .exactOptional(),
    })
    .meta({
      description:
        'An object that holds villager data specific to *New Horizons*. If the villager does not appear in *New Horizons*, this field will be set to null.',
    })
    .exactOptional(),
  personality: z
    .enum(['Cranky', 'Jock', 'Lazy', 'Normal', 'Peppy', 'Sisterly', 'Smug', 'Snooty'])
    .meta({
      description:
        "The villager's personality. Note that there are no official in-game personality names; these are names that are commonly used by the community. In the case of 'sisterly', other common names include 'big sis' and 'uchi'.",
      examples: ['Jock'],
    })
    .exactOptional(),
  phrase: z
    .string()
    .meta({
      description:
        "The villager's default phrase they use throughout conversation. This will be the phrase from the latest game (i.e. if the villager had varying phrases between *Wild World* and *New Horizons*, this will be the *New Horizons* quote).",
      examples: ['zzrrbbit'],
    })
    .exactOptional(),
  prev_phrases: z
    .array(z.string())
    .meta({
      description: 'Any phrases used in previous *Animal Crossing* installations. May be empty.',
      examples: [['toady']],
    })
    .exactOptional(),
  quote: z
    .string()
    .meta({
      description:
        "The villager's quote as it appears on the back of their in-game portrait item. This will be the quote from the latest game (i.e. if the villager had varying quotes between *Wild World* and *New Horizons*, this will be the *New Horizons* quote). For villagers from older games that do not have a quote, this field will be an empty string.",
      examples: ['Never rest, never rust.'],
    })
    .exactOptional(),
  sign: z
    .enum([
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
    ])
    .meta({ description: "The villager's astrological star sign.", examples: ['Aquarius'] })
    .exactOptional(),
  species: z
    .enum([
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
    ])
    .meta({ description: "The villager's species.", examples: ['Frog'] })
    .exactOptional(),
  text_color: z
    .string()
    .meta({
      description:
        "The HTML color code of the text of the villager's name badge that appears above their dialogue box when spoken to in-game. Note that to date, only *New Horizons* villagers have this field populated.",
      examples: ['5e5e5e'],
    })
    .exactOptional(),
  title_color: z
    .string()
    .meta({
      description:
        "The HTML color code of the background of the villager's name badge that appears above their dialogue box when spoken to in-game. Note that to date, only *New Horizons* villagers have this field populated. This field may be useful for styling, such as the accent color for a Discord embed.",
      examples: ['bfbfbf'],
    })
    .exactOptional(),
  url: z
    .string()
    .meta({
      description: 'Link to the respective Nookipedia article.',
      examples: ['https://nookipedia.com/wiki/Ribbot'],
    })
    .exactOptional(),
})

export type Villager = z.infer<typeof VillagerSchema>

export const getNhArtHandler = defineHandler({
  query: z.object({
    hasfake: z.string().exactOptional(),
    excludedetails: z.string().exactOptional(),
    thumbsize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() }),
  response: z.array(NHArtworkSchema),
})

export const getNhArtArtworkHandler = defineHandler({
  param: z.object({ artwork: z.string() }),
  query: z.object({
    thumbsize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() }),
  response: NHArtworkSchema,
})

export const getNhBugsHandler = defineHandler({
  query: z.object({
    month: z.string().exactOptional(),
    excludedetails: z.string().exactOptional(),
    thumbsize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() }),
  response: z.array(NHBugSchema),
})

export const getNhBugsBugHandler = defineHandler({
  param: z.object({ bug: z.string() }),
  query: z.object({
    thumbsize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() }),
  response: NHBugSchema,
})

export const getNhClothingHandler = defineHandler({
  query: z.object({
    category: z
      .enum([
        'Tops',
        'Bottoms',
        'Dress-up',
        'Headwear',
        'Accessories',
        'Socks',
        'Shoes',
        'Bags',
        'Umbrellas',
      ])
      .exactOptional(),
    color: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    style: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['Active', 'Cool', 'Cute', 'Elegant', 'Gorgeous', 'Simple'])),
      )
      .exactOptional(),
    labeltheme: z
      .enum([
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
      ])
      .exactOptional(),
    excludedetails: z.string().exactOptional(),
  }),
  header: z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() }),
  response: z.array(NHClothingSchema),
})

export const getNhClothingClothingHandler = defineHandler({
  param: z.object({ clothing: z.string() }),
  query: z.object({
    thumbsize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() }),
  response: NHClothingSchema,
})

export const getNhEventsHandler = defineHandler({
  query: z.object({
    date: z.string().exactOptional(),
    year: z.string().exactOptional(),
    month: z.string().exactOptional(),
    day: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() }),
  response: z.array(NHEventSchema),
})

export const getNhFishHandler = defineHandler({
  query: z.object({
    month: z.string().exactOptional(),
    excludedetails: z.string().exactOptional(),
    thumbsize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() }),
  response: z.array(NHFishSchema),
})

export const getNhFishFishHandler = defineHandler({
  param: z.object({ fish: z.string() }),
  query: z.object({
    thumbsize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() }),
  response: NHFishSchema,
})

export const getNhFossilsAllHandler = defineHandler({
  query: z.object({
    thumbsize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() }),
  response: z.array(NHFossilGroupWithIndividualFossilsNoMatchedSchema),
})

export const getNhFossilsAllFossilHandler = defineHandler({
  param: z.object({ fossil: z.string() }),
  query: z.object({
    thumbsize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() }),
  response: NHFossilGroupWithIndividualFossilsSchema,
})

export const getNhFossilsGroupsHandler = defineHandler({
  query: z.object({
    thumbsize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() }),
  response: z.array(NHFossilGroupSchema),
})

export const getNhFossilsGroupsFossilGroupHandler = defineHandler({
  param: z.object({ fossil_group: z.string() }),
  query: z.object({
    thumbsize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() }),
  response: NHFossilGroupSchema,
})

export const getNhFossilsIndividualsHandler = defineHandler({
  query: z.object({
    thumbsize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() }),
  response: z.array(NHIndividualFossilSchema),
})

export const getNhFossilsIndividualsFossilHandler = defineHandler({
  param: z.object({ fossil: z.string() }),
  query: z.object({
    thumbsize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() }),
  response: NHIndividualFossilSchema,
})

export const getNhFurnitureHandler = defineHandler({
  query: z.object({
    category: z.enum(['Housewares', 'Miscellaneous', 'Wall-mounted']).exactOptional(),
    color: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    excludedetails: z.string().exactOptional(),
  }),
  header: z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() }),
  response: z.array(NHFurnitureSchema),
})

export const getNhFurnitureFurnitureHandler = defineHandler({
  param: z.object({ furniture: z.string() }),
  query: z.object({
    thumbsize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() }),
  response: NHFurnitureSchema,
})

export const getNhInteriorHandler = defineHandler({
  query: z.object({
    color: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    excludedetails: z.string().exactOptional(),
  }),
  header: z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() }),
  response: z.array(NHInteriorSchema),
})

export const getNhInteriorItemHandler = defineHandler({
  param: z.object({ item: z.string() }),
  query: z.object({
    color: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    thumbsize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() }),
  response: NHInteriorSchema,
})

export const getNhItemsHandler = defineHandler({
  query: z.object({ excludedetails: z.string().exactOptional() }),
  header: z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() }),
  response: z.array(NHItemSchema),
})

export const getNhItemsItemHandler = defineHandler({
  param: z.object({ item: z.string() }),
  query: z.object({
    thumbsize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() }),
  response: NHItemSchema,
})

export const getNhPhotosHandler = defineHandler({
  query: z.object({ excludedetails: z.string().exactOptional() }),
  header: z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() }),
  response: z.array(NHPhotoSchema),
})

export const getNhPhotosItemHandler = defineHandler({
  param: z.object({ item: z.string() }),
  query: z.object({
    thumbsize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() }),
  response: NHPhotoSchema,
})

export const getNhRecipesHandler = defineHandler({
  query: z.object({
    material: z.string().exactOptional(),
    excludedetails: z.string().exactOptional(),
    thumbsize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() }),
  response: z.array(NHRecipeSchema),
})

export const getNhRecipesItemHandler = defineHandler({
  param: z.object({ item: z.string() }),
  query: z.object({
    thumbsize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() }),
  response: NHRecipeSchema,
})

export const getNhSeaHandler = defineHandler({
  query: z.object({
    month: z.string().exactOptional(),
    excludedetails: z.string().exactOptional(),
    thumbsize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() }),
  response: z.array(NHSeaCreatureSchema),
})

export const getNhSeaSeaCreatureHandler = defineHandler({
  param: z.object({ sea_creature: z.string() }),
  query: z.object({
    thumbsize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() }),
  response: NHSeaCreatureSchema,
})

export const getNhToolsHandler = defineHandler({
  query: z.object({ excludedetails: z.string().exactOptional() }),
  header: z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() }),
  response: z.array(NHToolSchema),
})

export const getNhToolsToolHandler = defineHandler({
  param: z.object({ tool: z.string() }),
  query: z.object({
    thumbsize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() }),
  response: NHToolSchema,
})

export const getVillagersHandler = defineHandler({
  query: z.object({
    name: z.string().exactOptional(),
    species: z
      .enum([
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
      ])
      .exactOptional(),
    personality: z
      .enum(['lazy', 'jock', 'cranky', 'smug', 'normal', 'peppy', 'snooty', 'sisterly'])
      .exactOptional(),
    game: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['DNM', 'AC', 'E_PLUS', 'WW', 'CF', 'NL', 'WA', 'NH', 'FILM', 'HHD', 'PC'])),
      )
      .exactOptional(),
    birthmonth: z.string().exactOptional(),
    birthday: z.string().exactOptional(),
    nhdetails: z.string().exactOptional(),
    excludedetails: z.string().exactOptional(),
    thumbsize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() }),
  response: z.array(VillagerSchema),
})
