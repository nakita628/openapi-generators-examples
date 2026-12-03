import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const Error400Schema = type({
  'details?': type('string').describe(
    'A more in-depth description of the issue, including parameters and/or error text when available.',
  ),
  'title?': type('string').describe('A brief title describing the error.'),
}).describe('Bad request (often an invalid input).')

export type Error400 = typeof Error400Schema.infer

export const Error401Schema = type({
  'details?': type('string').describe(
    'A more in-depth description of the issue, including parameters and/or error text when available.',
  ),
  'title?': type('string').describe('A brief title describing the error.'),
}).describe('Unauthorized.')

export type Error401 = typeof Error401Schema.infer

export const Error404Schema = type({
  'details?': type('string').describe(
    'A more in-depth description of the issue, including parameters and/or error text when available.',
  ),
  'title?': type('string').describe('A brief title describing the error.'),
}).describe('Not found.')

export type Error404 = typeof Error404Schema.infer

export const Error500Schema = type({
  'details?': type('string').describe(
    'A more in-depth description of the issue, including parameters and/or error text when available.',
  ),
  'title?': type('string').describe('A brief title describing the error.'),
}).describe('Internal server error.')

export type Error500 = typeof Error500Schema.infer

export const NHArtworkSchema = type({
  'art_name?': type('string').describe('The name of the real-life analog to the artwork.'),
  'art_style?': type('string').describe('The art style of the artwork.'),
  'authenticity?': type('string').describe(
    'The description of the difference between real and fake, if there is one',
  ),
  'author?': type('string').describe('The author of the real-life analog to the artwork.'),
  'availability?': type('string').describe('The availability of the artwork.'),
  'buy?': type('number.integer').describe('The number of Bells the artwork may be purchased for.'),
  'description?': type('string').describe('The description of the artwork.'),
  'fake_image_url?': type('string').describe('Image of the fake artwork, if it exists.'),
  'has_fake?': type('boolean').describe('Whether the artwork has a fake or not.'),
  'image_url?': type('string').describe(
    "Image of the real artwork. dodo.ac is Nookipedia's CDN server.",
  ),
  'length?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The length of the artwork.'),
  'name?': type('string').describe('Name of the artwork.'),
  'sell?': type('number.integer').describe(
    "The number of Bells the artwork can be sold to Nook's store for, when it is genuine.",
  ),
  'url?': type('string').describe('Link to the respective Nookipedia article.'),
  'width?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The width of the artwork.'),
  'year?': type('string').describe('The year that the real-life analog was made.'),
})

export type NHArtwork = typeof NHArtworkSchema.infer

export const NHBugSchema = type({
  'catchphrases?': type('string[]').describe(
    'An array of possible catchphrases the player says after catching the bug. Most critters have just one, but some can have multiple.',
  ),
  'image_url?': type('string').describe("Image of the bug. dodo.ac is Nookipedia's CDN server."),
  'location?': type('string').describe('Short descriptor of where the bug can be found.'),
  'name?': type('string').describe('Name of the bug.'),
  'north?': type({
    'availability_array?': type(type({ 'months?': 'string', 'time?': 'string' }))
      .array()
      .describe(
        'An array of objects, each object holding a months string and the time the critter is availabile during the specified month(s) in the northern hemisphere. Most critters will have just one object. A small number of critters have variable time availability in which case this array will have multiple objects.',
      ),
    'months?': type('string').describe(
      'The months the bug is available for in the Northern hemisphere. If all year, value will be `"All year"`.',
    ),
    'months_array?': type('number.integer[]').describe(
      'An array of integers representing the months the bug is available in the Northern hemisphere.',
    ),
    'times_by_month?': type({
      '1?': 'string',
      '2?': 'string',
      '3?': 'string',
      '4?': 'string',
      '5?': 'string',
      '6?': 'string',
      '7?': 'string',
      '8?': 'string',
      '9?': 'string',
      '10?': 'string',
      '11?': 'string',
      '12?': 'string',
    }).describe(
      'An object with twelve numerical keys, each representing a month (`"1"` for January, `"2"` for February, etc.). The value is the times the critter is available during that month. If the critter is unavailable in a month, the value will be `"NA"`.',
    ),
  }).describe('When you can catch the bug in the Northern hemisphere.'),
  'number?': type('number.integer').describe(
    'In-game bug number, marking position in the Critterpedia.',
  ),
  'rarity?': type('string').describe(
    'How rare the bug is. Note that this field is currently empty for most bugs as we do not yet know how exactly bug rarities are calculated in the game code.',
  ),
  'render_url?': type('string').describe("Render of the bug. dodo.ac is Nookipedia's CDN server."),
  'sell_flick?': type('number.integer').describe(
    'The number of Bells the bug can be sold to Flick for. This value is always 1.5x that of `sell_nook`.',
  ),
  'sell_nook?': type('number.integer').describe(
    "The number of Bells the bug can be sold to Nook's store for.",
  ),
  'south?': type({
    'availability_array?': type(type({ 'months?': 'string', 'time?': 'string' }))
      .array()
      .describe(
        'An array of objects, each object holding a months string and the time the critter is availabile during the specified month(s) in the southern hemisphere. Most critters will have just one object. A small number of critters have variable time availability in which case this array will have multiple objects.',
      ),
    'months?': type('string').describe(
      'The months the bug is available for in the Southern hemisphere. If all year, value will be `"All year"`.',
    ),
    'months_array?': type('number.integer[]').describe(
      'An array of integers representing the months the bug is available in the Southern hemisphere.',
    ),
    'times_by_month?': type({
      '1?': 'string',
      '2?': 'string',
      '3?': 'string',
      '4?': 'string',
      '5?': 'string',
      '6?': 'string',
      '7?': 'string',
      '8?': 'string',
      '9?': 'string',
      '10?': 'string',
      '11?': 'string',
      '12?': 'string',
    }).describe(
      'An object with twelve numerical keys, each representing a month (`"1"` for January, `"2"` for February, etc.). The value is the times the critter is available during that month. If the critter is unavailable in a month, the value will be `"NA"`.',
    ),
  }).describe('When you can catch the bug in the Southern hemisphere.'),
  'tank_length?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The length of the tank when the bug is placed as a furniture item.'),
  'tank_width?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The width of the tank when the bug is placed as a furniture item.'),
  'total_catch?': type('number.integer').describe(
    'The total number of bug the player has to have caught before this bug will start spawning.',
  ),
  'url?': type('string').describe('Link to the respective Nookipedia article.'),
})

export type NHBug = typeof NHBugSchema.infer

export const NHClothingSchema = type({
  'availability?': type(type({ 'from?': 'string', 'note?': 'string' }))
    .array()
    .describe(
      'Where the clothing may be obtained from (could be multiple sources). `from` is a brief description of the source; `note`, when provided, provides additional details.',
    ),
  'buy?': type(type({ 'currency?': 'string', 'price?': 'number.integer' }))
    .array()
    .describe(
      'An array of prices, for when the item may be purchased with Bells, Nook Miles, etc..',
    ),
  'category?': type(
    "'Tops' | 'Bottoms' | 'Dress-up' | 'Headwear' | 'Accessories' | 'Socks' | 'Shoes' | 'Bags' | 'Umbrellas'",
  ).describe("The category of item as shown in the player's inventory."),
  'label_themes?': type(
    "'Comfy' | 'Everyday' | 'Fairy tale' | 'Formal' | 'Goth' | 'Outdoorsy' | 'Party' | 'Sporty' | 'Theatrical' | 'Vacation' | 'Work'",
  )
    .array()
    .describe(
      "The clothing's Label theme(s). This is used for completing the requested outfit theme for [Label](https://nookipedia.com/wiki/Label) when she visits the player's island.",
    ),
  'name?': type('string').describe('The name of the clothing.'),
  'notes?': type('string').describe(
    'Any additional miscellaneous information about the clothing, such as a name change from a past update.',
  ),
  'seasonality?': type('string').describe('The time of the year that the clothing is available.'),
  'sell?': type('number.integer').describe(
    'The number of Bells the clothing can be sold to the store for.',
  ),
  'styles?': type("'Active' | 'Cool' | 'Cute' | 'Elegant' | 'Gorgeous' | 'Simple'")
    .array()
    .describe("The clothing's style(s). Styles are used for gifting villagers."),
  'unlocked?': type('boolean').describe(
    "Whether the item is available through legitimate gameplay. Some items are added to the game files in an update, but aren't actually made available until a subsequent update unlocks them.",
  ),
  'url?': type('string').describe('Link to the respective Nookipedia article.'),
  'variation_total?': type('0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8').describe(
    'The total number of variations the clothing has, between 0 and 8.',
  ),
  'variations?': type(
    type({
      'colors?': type(
        "'Aqua' | 'Beige' | 'Black' | 'Blue' | 'Brown' | 'Colorful' | 'Gray' | 'Green' | 'Orange' | 'Pink' | 'Purple' | 'Red' | 'White' | 'Yellow'",
      ).array(),
      'image_url?': 'string',
      'variation?': 'string',
    }),
  )
    .array()
    .describe(
      'An array of objects, each object representing a variation of the clothing. Clothing that has no variations (only one version) will have a single variation object with the image URL and colors, but the `variation` field will be empty. Clothing with multiple variations will have the `variation` fields defined with the name of each variation.',
    ),
  'version_added?': type('string').describe(
    'The version of *New Horizons* that the item was added. Items that were included at the game\'s launch have version "1.0.0".',
  ),
  'vill_equip?': type('boolean').describe('Whether villagers may equip this item.'),
})

export type NHClothing = typeof NHClothingSchema.infer

export const NHEventSchema = type({
  'date?': type('string').describe('The date of the event in YYYY-MM-DD format.'),
  'event?': type('string').describe('The description of the event.'),
  'type?': type("'Event' | 'Nook Shopping' | 'Recipes' | 'Birthday'").describe(
    'The type of event. "Event" is a festivity the player can take part in. "Nook Shopping" refers to the [seasonal events](https://nookipedia.com/wiki/Nook_Shopping_seasonal_event) in which exclusive item(s) are available via []Nook Shopping](https://nookipedia.com/wiki/Nook_Shopping). "Recipes" refers to the start or end of certain recipes being available. "Birthday" refers to the birthday of a villager or special character.',
  ),
  'url?': type('string').describe('Link to the respective Nookipedia article for the event.'),
})

export type NHEvent = typeof NHEventSchema.infer

export const NHFishSchema = type({
  'catchphrases?': type('string[]').describe(
    'An array of possible catchphrases the player says after catching the fish. Most critters have just one, but some can have multiple.',
  ),
  'image_url?': type('string').describe("Image of the fish. dodo.ac is Nookipedia's CDN server."),
  'location?': type('string').describe('Short descriptor of where the fish can be found.'),
  'name?': type('string').describe('Name of the fish.'),
  'north?': type({
    'availability_array?': type(type({ 'months?': 'string', 'time?': 'string' }))
      .array()
      .describe(
        'An array of objects, each object holding a months string and the time the critter is availabile during the specified month(s) in the northern hemisphere. Most critters will have just one object. A small number of critters have variable time availability in which case this array will have multiple objects.',
      ),
    'months?': type('string').describe(
      'The months the fish is available for in the Northern hemisphere. If all year, value will be `"All year"`.',
    ),
    'months_array?': type('number.integer[]').describe(
      'An array of integers representing the months the fish is available in the Northern hemisphere.',
    ),
    'times_by_month?': type({
      '1?': 'string',
      '2?': 'string',
      '3?': 'string',
      '4?': 'string',
      '5?': 'string',
      '6?': 'string',
      '7?': 'string',
      '8?': 'string',
      '9?': 'string',
      '10?': 'string',
      '11?': 'string',
      '12?': 'string',
    }).describe(
      'An object with twelve numerical keys, each representing a month (`"1"` for January, `"2"` for February, etc.). The value is the times the critter is available during that month. If the critter is unavailable in a month, the value will be `"NA"`.',
    ),
  }).describe('When you can catch the fish in the Northern hemisphere.'),
  'number?': type('number.integer').describe(
    'In-game fish number, marking position in the Critterpedia.',
  ),
  'rarity?': type('string').describe(
    'How rare the fish is. Note that this field is currently empty for most fish as we do not yet know how exactly fish rarities are calculated in the game code.',
  ),
  'render_url?': type('string').describe("Render of the fish. dodo.ac is Nookipedia's CDN server."),
  'sell_cj?': type('number.integer').describe(
    'The number of Bells the fish can be sold to C.J. for. This value is always 1.5x that of `sell_nook`.',
  ),
  'sell_nook?': type('number.integer').describe(
    "The number of Bells the fish can be sold to Nook's store for.",
  ),
  'shadow_size?': type(
    "'X-Small' | 'Small' | 'Medium' | 'Medium w/Fin' | 'Large' | 'Large w/Fin' | 'X-Large' | 'XX-Large' | 'Long'",
  ).describe("The size of the fish's shadow."),
  'south?': type({
    'availability_array?': type(type({ 'months?': 'string', 'time?': 'string' }))
      .array()
      .describe(
        'An array of objects, each object holding a months string and the time the critter is availabile during the specified month(s) in the southern hemisphere. Most critters will have just one object. A small number of critters have variable time availability in which case this array will have multiple objects.',
      ),
    'months?': type('string').describe(
      'The months the fish is available for in the Southern hemisphere. If all year, value will be `"All year"`.',
    ),
    'months_array?': type('number.integer[]').describe(
      'An array of integers representing the months the fish is available in the Southern hemisphere.',
    ),
    'times_by_month?': type({
      '1?': 'string',
      '4?': 'string',
      '5?': 'string',
      '6?': 'string',
      '7?': 'string',
      '8?': 'string',
      '9?': 'string',
      '10?': 'string',
      '11?': 'string',
      '12?': 'string',
      "2'?": 'string',
      "3'?": 'string',
    }).describe(
      'An object with twelve numerical keys, each representing a month (`"1"` for January, `"2"` for February, etc.). The value is the times the critter is available during that month. If the critter is unavailable in a month, the value will be `"NA"`.',
    ),
  }).describe('When you can catch the fish in the Southern hemisphere.'),
  'tank_length?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The length of the tank when the fish is placed as a furniture item.'),
  'tank_width?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The width of the tank when the fish is placed as a furniture item.'),
  'total_catch?': type('number.integer').describe(
    'The total number of fish the player has to have caught before this fish will start spawning.',
  ),
  'url?': type('string').describe('Link to the respective Nookipedia article.'),
})

export type NHFish = typeof NHFishSchema.infer

export const NHFossilGroupSchema = type({
  'description?': type('string').describe('A description of the fossil group.'),
  'name?': type('string').describe('The name of the fossil group.'),
  'room?': type('number.integer').describe(
    "The room where the fossil group can be found in the museum's fossil section.",
  ),
  'url?': type('string').describe('Link to the respective Nookipedia article.'),
})

export type NHFossilGroup = typeof NHFossilGroupSchema.infer

export const NHFossilGroupWithIndividualFossilsSchema = type({
  'description?': type('string').describe('A description of the fossil group.'),
  'fossils?': type(
    type({
      'colors?': type(
        "'Aqua' | 'Beige' | 'Black' | 'Blue' | 'Brown' | 'Colorful' | 'Gray' | 'Green' | 'Orange' | 'Pink' | 'Purple' | 'Red' | 'White' | 'Yellow'",
      ).array(),
      'fossil_group?': 'string',
      'hha_base?': 'number.integer',
      'image_url?': 'string',
      'interactable?': 'boolean',
      'length?': 'number.integer',
      'name?': 'string',
      'sell?': 'number.integer',
      'url?': 'string',
      'width?': 'number.integer',
    }),
  )
    .array()
    .describe(
      'An array of objects, each object representing a fossil that belongs to the given group.',
    ),
  'matched?': type({
    'name?': type('string').describe(
      'The name of the fossil or fossil group that matched the given query.',
    ),
    'type?': type('string').describe(
      'If the query given was a fossil group, `group` would be returned. Otherwise, `individual` is returned.',
    ),
  }),
  'name?': type('string').describe('The name of the fossil group.'),
  'room?': type('number.integer').describe(
    "The room where the fossil group can be found in the museum's fossil section.",
  ),
  'url?': type('string').describe('Link to the respective Nookipedia article.'),
})

export type NHFossilGroupWithIndividualFossils =
  typeof NHFossilGroupWithIndividualFossilsSchema.infer

export const NHFossilGroupWithIndividualFossilsNoMatchedSchema = type({
  'description?': type('string').describe('A description of the fossil group.'),
  'fossils?': type(
    type({
      'colors?': type(
        "'Aqua' | 'Beige' | 'Black' | 'Blue' | 'Brown' | 'Colorful' | 'Gray' | 'Green' | 'Orange' | 'Pink' | 'Purple' | 'Red' | 'White' | 'Yellow'",
      ).array(),
      'fossil_group?': 'string',
      'hha_base?': 'number.integer',
      'image_url?': 'string',
      'interactable?': 'boolean',
      'length?': 'number.integer',
      'name?': 'string',
      'sell?': 'number.integer',
      'url?': 'string',
      'width?': 'number.integer',
    }),
  )
    .array()
    .describe(
      'An array of objects, each object representing a fossil that belongs to the given group.',
    ),
  'name?': type('string').describe('The name of the fossil group.'),
  'room?': type('number.integer').describe(
    "The room where the fossil group can be found in the museum's fossil section.",
  ),
  'url?': type('string').describe('Link to the respective Nookipedia article.'),
})

export type NHFossilGroupWithIndividualFossilsNoMatched =
  typeof NHFossilGroupWithIndividualFossilsNoMatchedSchema.infer

export const NHFurnitureSchema = type({
  'availability?': type(type({ 'from?': 'string', 'note?': 'string' }))
    .array()
    .describe(
      'Where the furniture may be obtained from (could be multiple sources). `from` is a brief description of the source; `note`, when provided, provides additional details.',
    ),
  'buy?': type(type({ 'currency?': 'string', 'price?': 'number.integer' }))
    .array()
    .describe(
      'An array of prices, for when the item may be purchased with Bells, Nook Miles, etc..',
    ),
  'category?': type("'Housewares' | 'Miscellaneous' | 'Wall-mounted'").describe(
    "The category of item as shown in the player's inventory.",
  ),
  'custom_body_part?': type('string').describe(
    'If the item has variations, this is the name of the furniture part that changes. For example, for many bamboo items, the custom body part is "Bamboo" as the bamboo color is able to be customized.',
  ),
  'custom_kit_type?': type('string').describe(
    'The item that needs to be consumed to customize this item. The vast majority are "Customization Kit", but a small selection of items will require a different item, such as items in the Spooky Series requireing pumpkins.',
  ),
  'custom_kits?': type('number.integer').describe(
    'The number of `custom_kit_type`s (e.g. Customization Kits) that are needed to customize this item. Value is 0 if the item is not customizable.',
  ),
  'custom_pattern_part?': type('string').describe(
    'If the item\'s pattern can be customized, this is the name of the furniture part that can have a pattern applied to it. For example, for the Baby Chair, the custom pattern part is "Cushion" as the cushion on the chair may have a pattern applied.',
  ),
  'customizable?': type('boolean').describe(
    'Whether or not the item is customizable via a crafting table.',
  ),
  'door_decor?': type('boolean').describe(
    "Whether this item may be placed on the exterior door of the player's house.",
  ),
  'functions?': type(
    "'Trash' | 'Toilet' | 'Table' | 'Storage' | 'Stereo' | 'Seating' | 'Lighting' | 'Instrument' | 'Dresser' | 'Bed' | 'Audio'",
  )
    .array()
    .describe(
      'A list of functionalities (if any) that the item has. For example, furniture that items can be placed on topof will have "Table" as a function..',
    ),
  'grid_length?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The number of lengthwise grid spaces this item takes up.'),
  'grid_width?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The number of widthwise grid spaces this item takes up.'),
  'height?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The height of the object. One in-game block is 10 units tall, while the player is 15.1324 units tall.',
    ),
  'hha_base?': type('number.integer').describe(
    "The base value that the item provides to a player's Happy Home Academy score when placed in their home.",
  ),
  'hha_category?': type('string').describe(
    'The HHA category the item is a part of, if any. If the item does not have an HHA category, this will be an empty string.',
  ),
  'item_series?': type('string').describe(
    'The [furniture series](https://nookipedia.com/wiki/Series_(furniture)) the item is a part of, if any. A series is a collection of furniture and interior items, all with the same theme. If the item is not part of a series, this will be an empty string.',
  ),
  'item_set?': type('string').describe(
    'The [furniture set](https://nookipedia.com/wiki/Set) the item is a part of, if any. A set is a smaller collection of related furniture items. If the item is not part of a set, this will be an empty string.',
  ),
  'lucky?': type('boolean').describe(
    'Whether or not the item is lucky. Lucky items give a 777-point HHA bonus. Some items are only counted as lucky in certain seasons, as indicated by the `lucky_season` field.',
  ),
  'lucky_season?': type("'' | 'All year' | 'Spring' | 'Summer' | 'Autumn' | 'Winter'").describe(
    'The season in which the item is lucky (or "All year" if lucky throughout the entire year). Items that are not lucky will have this field as an empty string.',
  ),
  'name?': type('string').describe('The name of the furniture.'),
  'notes?': type('string').describe(
    'Any additional miscellaneous information about the item, such as a name change from a past update.',
  ),
  'pattern_total?': type('0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8').describe(
    'The number of default patterns available to customize the item with, between 0 and 8. For items with customizable patterns, the player may also customize with patterns of their own.',
  ),
  'sell?': type('number.integer').describe(
    "The number of Bells the item can be sold to Nook's store for.",
  ),
  'tag?': type('string').describe(
    'The tag of an item, if any, which denotes a specific use or relation to an event. Tags are determined by Nintendo. Examples include "Chair", "Musical Instrument", and "Mario". If the item does not have a tag, this will be an empty string.',
  ),
  'themes?': type('string[]').describe(
    'A list of [themes](https://nookipedia.com/wiki/Theme_(furniture)) (if any) that the item belongs to.',
  ),
  'unlocked?': type('boolean').describe(
    "Whether the item is available through legitimate gameplay. Some items are added to the game files in an update, but aren't actually made available until a subsequent update unlocks them.",
  ),
  'url?': type('string').describe('Link to the respective Nookipedia article.'),
  'variation_total?': type('0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8').describe(
    'The number of variations, between 0 and 8.',
  ),
  'variations?': type(
    type({
      'colors?': type(
        "'Aqua' | 'Beige' | 'Black' | 'Blue' | 'Brown' | 'Colorful' | 'Gray' | 'Green' | 'Orange' | 'Pink' | 'Purple' | 'Red' | 'White' | 'Yellow'",
      ).array(),
      'image_url?': 'string',
      'pattern?': 'string',
      'variation?': 'string',
    }),
  )
    .array()
    .describe(
      'An array of objects, each object representing a variation of the furniture. Furniture that has no variations (only one version) will have a single variation object with the image URL and colors, but the `variation` or `pattern` fields will be empty strings. Furniture with multiple variations will have the `variation` and/or `pattern` fields defined depending on whether the furniture varies by body variety, pattern, or both.',
    ),
  'version_added?': type('string').describe(
    'The version of *New Horizons* that the item was added. Items that were included at the game\'s launch have version "1.0.0".',
  ),
})

export type NHFurniture = typeof NHFurnitureSchema.infer

export const NHIndividualFossilSchema = type({
  'colors?': type(
    "'Aqua' | 'Beige' | 'Black' | 'Blue' | 'Brown' | 'Colorful' | 'Gray' | 'Green' | 'Orange' | 'Pink' | 'Purple' | 'Red' | 'White' | 'Yellow'",
  ).array(),
  'fossil_group?': type('string').describe('The name of the group that the fossil belongs to.'),
  'hha_base?': type('number.integer').describe(
    "The base value that the item provides to a player's Happy Home Academy score when placed in their home.",
  ),
  'image_url?': type('string').describe(
    "Image of the fossil's icon. dodo.ac is Nookipedia's CDN server.",
  ),
  'interactable?': type('boolean').describe('Whether or not the item can be interacted with.'),
  'length?': type('number.integer').describe('The length of the fossil.'),
  'name?': type('string').describe('The name of the fossil.'),
  'sell?': type('number.integer').describe(
    "The number of bells the item can be sold to Nook's store for.",
  ),
  'url?': type('string').describe('Link to the respective Nookipedia article.'),
  'width?': type('number.integer').describe('The width of the fossil.'),
})

export type NHIndividualFossil = typeof NHIndividualFossilSchema.infer

export const NHInteriorSchema = type({
  'availability?': type(type({ 'from?': 'string', 'note?': 'string' }))
    .array()
    .describe(
      'Where the clothing may be obtained from (could be multiple sources). `from` is a brief description of the source; `note`, when provided, provides additional details.',
    ),
  'buy?': type(type({ 'currency?': 'string', 'price?': 'number.integer' }))
    .array()
    .describe(
      'An array of prices, for when the interior may be purchased with Bells, Nook Miles, etc..',
    ),
  'category?': type("'Floors' | 'Wallpaper' | 'Rugs'").describe(
    "The category of item as shown in the player's inventory.",
  ),
  'colors?': type(
    "'Aqua' | 'Beige' | 'Black' | 'Blue' | 'Brown' | 'Colorful' | 'Gray' | 'Green' | 'Orange' | 'Pink' | 'Purple' | 'Red' | 'White' | 'Yellow'",
  ).describe('(WIP)'),
  'grid_length?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The number of lengthwise grid spaces this item takes up.'),
  'grid_width?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The number of widthwise grid spaces this item takes up.'),
  'hha_base?': type('number.integer').describe(
    "The base value that the item provides to a player's Happy Home Academy score when placed in their home.",
  ),
  'hha_category?': type('string').describe(
    'The HHA category the item is a part of, if any. If the item does not have an HHA category, this will be an empty string.',
  ),
  'image_url?': type('string').describe(
    "Image of the interior. dodo.ac is Nookipedia's CDN server.",
  ),
  'item_series?': type('string').describe(
    'The [furniture series](https://nookipedia.com/wiki/Series_(furniture)) the item is a part of, if any. A series is a collection of furniture and interior items, all with the same theme. If the item is not part of a series, this will be an empty string.',
  ),
  'item_set?': type('string').describe(
    'The [furniture set](https://nookipedia.com/wiki/Set) the item is a part of, if any. A set is a smaller collection of related furniture items. If the item is not part of a set, this will be an empty string.',
  ),
  'name?': type('string').describe('The name of the interior.'),
  'notes?': type('string').describe(
    'Any additional miscellaneous information about the item, such as a name change from a past update.',
  ),
  'sell?': type('number.integer').describe(
    "The number of Bells the interior can be sold to Nook's store for.",
  ),
  'tag?': type('string').describe(
    'The tag of an item, if any, which denotes a specific use or relation to an event. Tags are determined by Nintendo. Examples include "Chair", "Musical Instrument", and "Mario". If the item does not have a tag, this will be an empty string.',
  ),
  'themes?': type('string[]').describe(
    'A list of [themes](https://nookipedia.com/wiki/Theme_(furniture)) (if any) that the item belongs to.',
  ),
  'unlocked?': type('boolean').describe(
    "Whether the item is available through legitimate gameplay. Some items are added to the game files in an update, but aren't actually made available until a subsequent update unlocks them.",
  ),
  'url?': type('string').describe('Link to the respective Nookipedia article.'),
  'version_added?': type('string').describe(
    'The version of *New Horizons* that the item was added. Items that were included at the game\'s launch have version "1.0.0".',
  ),
})

export type NHInterior = typeof NHInteriorSchema.infer

export const NHItemSchema = type({
  'availability?': type(type({ 'from?': 'string', 'note?': 'string' }))
    .array()
    .describe(
      'Where the clothing may be obtained from (could be multiple sources). `from` is a brief description of the source; `note`, when provided, provides additional details.',
    ),
  'buy?': type(type({ 'currency?': 'string', 'price?': 'number.integer' }))
    .array()
    .describe(
      'An array of prices, for when the interior may be purchased with Bells, Nook Miles, etc..',
    ),
  'edible?': type('boolean').describe('Whether the item is edible or not.'),
  'hha_base?': type('number.integer').describe(
    "The base value that the item provides to a player's Happy Home Academy score when placed in their home.",
  ),
  'image_url?': type('string').describe(
    "Image of the interior. dodo.ac is Nookipedia's CDN server.",
  ),
  'is_fence?': type('boolean').describe('Whether or not the item is a fence or not.'),
  'material_name_sort?': type('number.integer').describe('(WIP)'),
  'material_seasonality?': type('string').describe('(WIP)'),
  'material_seasonality_sort?': type('number.integer').describe('(WIP)'),
  'material_sort?': type('number.integer').describe('(WIP)'),
  'material_type?': type
    .enumerated(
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
    )
    .describe('(WIP)'),
  'name?': type('string').describe('The name of the item.'),
  'notes?': type('string').describe(
    'Any additional miscellaneous information about the item, such as a name change from a past update.',
  ),
  'plant_type?': type("'' | 'Pumpkin' | 'Flower' | 'Bush' | 'Tree'").describe('(WIP)'),
  'sell?': type('number.integer').describe(
    "The number of bells the item can be sold to Nook's store for.",
  ),
  'stack?': type('number.integer').describe(
    'How much the item can stack up to in a single inventory slot.',
  ),
  'unlocked?': type('boolean').describe(
    "Whether the item is available through legitimate gameplay. Some items are added to the game files in an update, but aren't actually made available until a subsequent update unlocks them.",
  ),
  'url?': type('string').describe('Link to the respective Nookipedia article.'),
  'version_added?': type('string').describe(
    'The version of *New Horizons* that the item was added. Items that were included at the game\'s launch have version "1.0.0".',
  ),
})

export type NHItem = typeof NHItemSchema.infer

export const NHPhotoSchema = type({
  'availability?': type(type({ 'from?': 'string', 'note?': 'string' }))
    .array()
    .describe(
      'Where the photo may be obtained from (could be multiple sources). `from` is a brief description of the source; `note`, when provided, provides additional details.',
    ),
  'buy?': type(type({ 'currency?': 'string', 'price?': 'number.integer' }))
    .array()
    .describe(
      'An array of prices, for when the item may be purchased with Bells, Nook Miles, etc..',
    ),
  'category?': type("'Photos' | 'Posters'").describe(
    "The category of item as shown in the player's inventory.",
  ),
  'custom_body_part?': type('string').describe(
    'If the item has variations, this is the name of the furniture part that changes. For example, for many bamboo items, the custom body part is "Bamboo" as the bamboo color is able to be customized.',
  ),
  'custom_kits?': type('number.integer').describe(
    'The number of `custom_kit_type`s (e.g. Customization Kits) that are needed to customize this item. Value is 0 if the item is not customizable.',
  ),
  'customizable?': type('boolean').describe(
    'Whether or not the item is customizable via a crafting table.',
  ),
  'grid_length?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The number of lengthwise grid spaces this item takes up.'),
  'grid_width?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The number of widthwise grid spaces this item takes up.'),
  'interactable?': type('boolean').describe(
    'Whether or not the item can be interacted with. This field is true for all photos and false for all posters.',
  ),
  'name?': type('string').describe('The name of the photo.'),
  'sell?': type('number.integer').describe(
    'The number of Bells the photo can be sold to the store for.',
  ),
  'unlocked?': type('boolean').describe(
    "Whether the item is available through legitimate gameplay. Some items are added to the game files in an update, but aren't actually made available until a subsequent update unlocks them.",
  ),
  'url?': type('string').describe('Link to the respective Nookipedia article.'),
  'variations?': type(
    type({
      'colors?': type(
        "'Aqua' | 'Beige' | 'Black' | 'Blue' | 'Brown' | 'Colorful' | 'Gray' | 'Green' | 'Orange' | 'Pink' | 'Purple' | 'Red' | 'White' | 'Yellow'",
      ).array(),
      'image_url?': 'string',
      'variation?': 'string',
    }),
  )
    .array()
    .describe(
      'An array of objects, each object representing a variation of the photo or poster. Items that has no variations (only one version) will have a single variation object with the image URL and colors, but the `variation` field will be empty. Items with multiple variations will have the `variation` fields defined with the name of each variation.',
    ),
  'version_added?': type('string').describe(
    'The version of *New Horizons* that the item was added. Items that were included at the game\'s launch have version "1.0.0".',
  ),
})

export type NHPhoto = typeof NHPhotoSchema.infer

export const NHRecipeSchema = type({
  'availability?': type(type({ 'from?': 'string', 'note?': 'string' }))
    .array()
    .describe(
      'Where the recipe may be obtained from. `from` is a brief description of the source; `note`, when provided, provides additional details.',
    ),
  'buy?': type(type({ 'currency?': 'string', 'price?': 'number.integer' }))
    .array()
    .describe(
      'An array of prices, for when the recipe may be purchased with Bells, Nook Miles, etc. The majority of recipes cannot be bought (in which case this array will be empty).',
    ),
  'image_url?': type('string').describe(
    "Image of the item the recipe crafts. dodo.ac is Nookipedia's CDN server.",
  ),
  'materials?': type(type({ 'count?': 'number.integer', 'name?': 'string' }))
    .array()
    .describe('The list of materials required to craft the item.'),
  'name?': type('string').describe('The name of the recipe.'),
  'recipes_to_unlock?': type('number.integer').describe(
    'How many recipes the player has to have learned to unlock this one.',
  ),
  'sell?': type('number.integer').describe(
    "The number of Bells the sea creature can be sold to Nook's store for.",
  ),
  'serial_id?': type('number.integer').describe('The unique in-game ID of the recipe.'),
  'url?': type('string').describe('Link to the respective Nookipedia article.'),
})

export type NHRecipe = typeof NHRecipeSchema.infer

export const NHSeaCreatureSchema = type({
  'catchphrases?': type('string[]').describe(
    'An array of possible catchphrases the player says after catching the sea creature. Most critters have just one, but some can have multiple.',
  ),
  'image_url?': type('string').describe(
    "Image of the sea creature. dodo.ac is Nookipedia's CDN server.",
  ),
  'name?': type('string').describe('Name of the sea creature.'),
  'north?': type({
    'availability_array?': type(type({ 'months?': 'string', 'time?': 'string' }))
      .array()
      .describe(
        'An array of objects, each object holding a months string and the time the critter is availabile during the specified month(s) in the northern hemisphere. Most critters will have just one object. A small number of critters have variable time availability in which case this array will have multiple objects.',
      ),
    'months?': type('string').describe(
      'The months the sea creature is available for in the Northern hemisphere. If all year, value will be `"All year"`.',
    ),
    'months_array?': type('number.integer[]').describe(
      'An array of integers representing the months the sea creature is available in the Northern hemisphere.',
    ),
    'times_by_month?': type({
      '1?': 'string',
      '2?': 'string',
      '3?': 'string',
      '4?': 'string',
      '5?': 'string',
      '6?': 'string',
      '7?': 'string',
      '8?': 'string',
      '9?': 'string',
      '10?': 'string',
      '11?': 'string',
      '12?': 'string',
    }).describe(
      'An object with twelve numerical keys, each representing a month (`"1"` for January, `"2"` for February, etc.). The value is the times the critter is available during that month. If the critter is unavailable in a month, the value will be `"NA"`.',
    ),
  }).describe('When you can catch the sea creature in the Northern hemisphere.'),
  'number?': type('number.integer').describe(
    'In-game sea creature number, marking position in the Critterpedia.',
  ),
  'rarity?': type('string').describe(
    'How rare the sea creature is. Note that this field is currently empty for most sea creatures as we do not yet know how exactly sea creature rarities are calculated in the game code.',
  ),
  'render_url?': type('string').describe(
    "Render of the sea creature. dodo.ac is Nookipedia's CDN server.",
  ),
  'sell_nook?': type('number.integer').describe(
    "The number of Bells the sea creature can be sold to Nook's store for.",
  ),
  'shadow_movement?': type(
    "'Stationary' | 'Very slow' | 'Slow' | 'Medium' | 'Fast' | 'Very fast'",
  ).describe('Short descriptor of where the sea creature can be found.'),
  'shadow_size?': type("'X-Small' | 'Small' | 'Medium' | 'Large' | 'X-Large'").describe(
    'Short descriptor of where the sea creature can be found.',
  ),
  'south?': type({
    'availability_array?': type(type({ 'months?': 'string', 'time?': 'string' }))
      .array()
      .describe(
        'An array of objects, each object holding a months string and the time the critter is availabile during the specified month(s) in the southern hemisphere. Most critters will have just one object. A small number of critters have variable time availability in which case this array will have multiple objects.',
      ),
    'months?': type('string').describe(
      'The months the sea creature is available for in the Southern hemisphere. If all year, value will be `"All year"`.',
    ),
    'months_array?': type('number.integer[]').describe(
      'An array of integers representing the months the sea creature is available in the Southern hemisphere.',
    ),
    'times_by_month?': type({
      '1?': 'string',
      '2?': 'string',
      '3?': 'string',
      '4?': 'string',
      '5?': 'string',
      '6?': 'string',
      '7?': 'string',
      '8?': 'string',
      '9?': 'string',
      '10?': 'string',
      '11?': 'string',
      '12?': 'string',
    }).describe(
      'An object with twelve numerical keys, each representing a month (`"1"` for January, `"2"` for February, etc.). The value is the times the critter is available during that month. If the critter is unavailable in a month, the value will be `"NA"`.',
    ),
  }).describe('When you can catch the sea creature in the Southern hemisphere.'),
  'tank_length?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .divisibleBy(0.1)
    .describe('The length of the tank when the sea creature is placed as a furniture item.'),
  'tank_width?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .divisibleBy(0.1)
    .describe('The width of the tank when the sea creature is placed as a furniture item.'),
  'total_catch?': type('number.integer').describe(
    'The total number of sea creatures the player has to have caught before this sea creature will start spawning.',
  ),
  'url?': type('string').describe('Link to the respective Nookipedia article.'),
})

export type NHSeaCreature = typeof NHSeaCreatureSchema.infer

export const NHToolSchema = type({
  'availability?': type(type({ 'from?': 'string', 'note?': 'string' }))
    .array()
    .describe(
      'Where the tool may be obtained from (could be multiple sources). `from` is a brief description of the source; `note`, when provided, provides additional details.',
    ),
  'buy?': type(type({ 'currency?': 'string', 'price?': 'number.integer' }))
    .array()
    .describe(
      'An array of prices, for when the item may be purchased with Bells, Nook Miles, etc..',
    ),
  'custom_body_part?': type('string').describe(
    'If the item has variations, this is the name of the furniture part that changes. For example, for many bamboo items, the custom body part is "Bamboo" as the bamboo color is able to be customized.',
  ),
  'custom_kits?': type('number.integer').describe(
    'The number of `custom_kit_type`s (e.g. Customization Kits) that are needed to customize this item. Value is 0 if the item is not customizable.',
  ),
  'customizable?': type('boolean').describe(
    'Whether or not the item is customizable via a crafting table.',
  ),
  'hha_base?': type('number.integer').describe(
    "The base value that the item provides to a player's Happy Home Academy score when placed in their home.",
  ),
  'name?': type('string').describe('The name of the tool.'),
  'notes?': type('string').describe(
    'Any additional miscellaneous information about the item, such as a name change from a past update.',
  ),
  'sell?': type('number.integer').describe(
    'The number of bells the tool can be sold to the store for.',
  ),
  'unlocked?': type('boolean').describe(
    "Whether the item is available through legitimate gameplay. Some items are added to the game files in an update, but aren't actually made available until a subsequent update unlocks them.",
  ),
  'url?': type('string').describe('Link the the respective Nookipedia article.'),
  'uses?': type('number.integer').describe('How many times the tool can be used before breaking.'),
  'variations?': type(type({ 'image_url?': 'string', 'variation?': 'string' }))
    .array()
    .describe(
      'An array of objects, each object representing a variation of the tool. Tools that has no variations (only one version) will have a single variation object with the image URL and colors, but the `variation` field will be empty. Tools with multiple variations will have the `variation` fields defined with the name of each variation.',
    ),
  'version_added?': type('string').describe(
    'The version of *New Horizons* that the item was added. Items that were included at the game\'s launch have version "1.0.0".',
  ),
})

export type NHTool = typeof NHToolSchema.infer

export const VillagerSchema = type({
  'alt_name?': type('string').describe(
    'A previous name for the villager. A very small number of villagers changed names between earlier games, such as Sally being known as Hazel in the original game.',
  ),
  'appearances?': type(
    "'DNM' | 'AC' | 'E_PLUS' | 'WW' | 'CF' | 'NL' | 'WA' | 'NH' | 'FILM' | 'HHD' | 'PC'",
  )
    .array()
    .describe(
      'List of official media the villager appeared in. `DNM` is *Doubutsu no Mori* for the Nintendo 64 (Japan-exclusive); `AC` is *Animal Crossing* for GameCube; `E_PLUS` is *Doubutsu no Mori e+* for GameCube (expanded port of AC, Japan-exclusive); `WW` is *Wild World* for the DS; `CF` is *City Folk* for Wii; `NL` is *New Leaf* for 3DS; `WA` is *Welcome amiibo*, the *New Leaf* expansion; `NH` is *New Horizons* for Switch; `FILM` is the *Doubutsu no Mori* Japan-exclusive film; `HHD` is *Happy Home Designer* for the Wii; and `PC` is *Pocket Camp* for mobile.',
    ),
  'birthday_day?': type('string').describe(
    "Birthday day of the villager. Note that villager birthdays were not introduced until *Wild World*. For villagers who didn't appear in *Wild World* or any later games, this field will be an empty string.",
  ),
  'birthday_month?': type('string').describe(
    "Birthday month of the villager. Note that villager birthdays were not introduced until *Wild World*. For villagers who didn't appear in *Wild World* or any later games, this field will be an empty string.",
  ),
  'clothing?': type('string').describe(
    "The villager's default clothing. This will be the clothing from the latest game (i.e. if the villager had varying phrases between *Wild World* and *New Horizons*, this will be the *New Horizons* clothing).",
  ),
  'debut?': type(
    "'DNM' | 'AC' | 'E_PLUS' | 'WW' | 'CF' | 'NL' | 'WA' | 'NH' | 'FILM' | 'HHD' | 'PC'",
  ).describe(
    'The first *Animal Crossing* game the villager appeared in. `DNM` is *Doubutsu no Mori* for the Nintendo 64 (Japan-exclusive); `AC` is *Animal Crossing* for GameCube; `E_PLUS` is *Doubutsu no Mori e+* for GameCube (expanded port of AC, Japan-exclusive); `WW` is *Wild World* for the DS; `CF` is *City Folk* for Wii; `NL` is *New Leaf* for 3DS; `WA` is *Welcome amiibo*, the *New Leaf* expansion; `NH` is *New Horizons* for Switch; `FILM` is the *Doubutsu no Mori* Japan-exclusive film; `HHD` is *Happy Home Designer* for the Wii; and `PC` is *Pocket Camp* for mobile.',
  ),
  'gender?': type("'Male' | 'Female'").describe(
    'Gender of the villager. In *Animal Crossing*, only male and female are used.',
  ),
  'id?': type('string').describe(
    "The game's internal identifier for the villager. Not all villagers have IDs; villagers who appeared in any game including or after *Wild World* have a consistent ID between games.",
  ),
  'image_url?': type('string').describe(
    "Image of the villager from the latest game the villager appeared in. dodo.ac is Nookipedia's CDN server.",
  ),
  'islander?': type('boolean').describe(
    'Whether the villager was an island in *Animal Crossing* for GameCube. Only a small number of villagers (36) were islanders.',
  ),
  'name?': type('string').describe('Name of the villager.'),
  'nh_details?': type({
    'catchphrase?': type('string').describe(
      'The default phrase a villager will use when speaking to the player.',
    ),
    'clothing?': type('string').describe('The default clothing that the villager wears.'),
    'clothing_variation?': type('string').describe(
      'The variation of the clothing (usually a color).',
    ),
    'fav_colors?': type('string[]').describe(
      "The villager's favorite colors (giving the villager a gift with one of their favorite colors increases friendship points).",
    ),
    'fav_styles?': type('string[]').describe("The villager's favorite clothing styles."),
    'hobby?': type("'Education' | 'Fashion' | 'Fitness' | 'Music' | 'Nature' | 'Play'").describe(
      "The villager's primary hobby, which determines most of the activities they will do around the island (e.g. education villagers will frequently read books and visit the museum). Learn more at https://nookipedia.com/wiki/Hobbies",
    ),
    'house_exterior_url?': type('string').describe(
      "A rendered model of the villager's house exterior. Note that this is not an official Nintendo asset, but a render based of the in-game model.",
    ),
    'house_flooring?': type('string').describe("The flooring in the villager's house."),
    'house_interior_url?': type('string').describe(
      "A screenshot of the villager's house interior.",
    ),
    'house_music?': type('string').describe("The music in the villager's house."),
    'house_music_note?': type('string').describe(
      'Any notes about the villager\'s music. If populated, this is usually "Does not contain a stereo initially", meaning that the villager\'s house will not play music unless provided with a stereo.',
    ),
    'house_wallpaper?': type('string').describe("The wallpaper in the villager's house."),
    'icon_url?': type('string').describe(
      "The villager's icon of their head. See https://nookipedia.com/wiki/Category:New_Horizons_character_icons for full list.",
    ),
    'image_url?': type('string').describe('Image of the villager from *New Horizons*.'),
    'photo_url?': type('string').describe(
      "The villager's photo, received by the player after attaining a certain friendship level. See https://nookipedia.com/wiki/Category:New_Horizons_pictures for full list.",
    ),
    'quote?': type('string').describe(
      "The villager's quote, as found on the back of their in-game photo.",
    ),
    'sub-personality?': type("'A' | 'B'").describe(
      'Each personality in *New Horizons* has two sub-personalities, currently referred to as just A and B. The effect of a sub-personality is currently unknown.',
    ),
  }).describe(
    'An object that holds villager data specific to *New Horizons*. If the villager does not appear in *New Horizons*, this field will be set to null.',
  ),
  'personality?': type(
    "'Cranky' | 'Jock' | 'Lazy' | 'Normal' | 'Peppy' | 'Sisterly' | 'Smug' | 'Snooty'",
  ).describe(
    "The villager's personality. Note that there are no official in-game personality names; these are names that are commonly used by the community. In the case of 'sisterly', other common names include 'big sis' and 'uchi'.",
  ),
  'phrase?': type('string').describe(
    "The villager's default phrase they use throughout conversation. This will be the phrase from the latest game (i.e. if the villager had varying phrases between *Wild World* and *New Horizons*, this will be the *New Horizons* quote).",
  ),
  'prev_phrases?': type('string[]').describe(
    'Any phrases used in previous *Animal Crossing* installations. May be empty.',
  ),
  'quote?': type('string').describe(
    "The villager's quote as it appears on the back of their in-game portrait item. This will be the quote from the latest game (i.e. if the villager had varying quotes between *Wild World* and *New Horizons*, this will be the *New Horizons* quote). For villagers from older games that do not have a quote, this field will be an empty string.",
  ),
  'sign?': type(
    "'Aries' | 'Taurus' | 'Gemini' | 'Cancer' | 'Leo' | 'Virgo' | 'Libra' | 'Scorpio' | 'Sagittarius' | 'Capricorn' | 'Aquarius' | 'Pisces'",
  ).describe("The villager's astrological star sign."),
  'species?': type
    .enumerated(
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
    )
    .describe("The villager's species."),
  'text_color?': type('string').describe(
    "The HTML color code of the text of the villager's name badge that appears above their dialogue box when spoken to in-game. Note that to date, only *New Horizons* villagers have this field populated.",
  ),
  'title_color?': type('string').describe(
    "The HTML color code of the background of the villager's name badge that appears above their dialogue box when spoken to in-game. Note that to date, only *New Horizons* villagers have this field populated. This field may be useful for styling, such as the accent color for a Discord embed.",
  ),
  'url?': type('string').describe('Link to the respective Nookipedia article.'),
})

export type Villager = typeof VillagerSchema.infer

export const getNhArtHandler = defineHandler({
  query: {
    '~standard': type({
      'hasfake?': 'string',
      'excludedetails?': 'string',
      'thumbsize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })['~standard'],
  },
  response: { '~standard': type(NHArtworkSchema).array()['~standard'] },
})

export const getNhArtArtworkHandler = defineHandler({
  param: { '~standard': type({ artwork: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'thumbsize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })['~standard'],
  },
  response: { '~standard': NHArtworkSchema['~standard'] },
})

export const getNhBugsHandler = defineHandler({
  query: {
    '~standard': type({
      'month?': 'string',
      'excludedetails?': 'string',
      'thumbsize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })['~standard'],
  },
  response: { '~standard': type(NHBugSchema).array()['~standard'] },
})

export const getNhBugsBugHandler = defineHandler({
  param: { '~standard': type({ bug: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'thumbsize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })['~standard'],
  },
  response: { '~standard': NHBugSchema['~standard'] },
})

export const getNhClothingHandler = defineHandler({
  query: {
    '~standard': type({
      'category?':
        "'Tops' | 'Bottoms' | 'Dress-up' | 'Headwear' | 'Accessories' | 'Socks' | 'Shoes' | 'Bags' | 'Umbrellas'",
      'color?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'Aqua' | 'Beige' | 'Black' | 'Blue' | 'Brown' | 'Colorful' | 'Gray' | 'Green' | 'Orange' | 'Pink' | 'Purple' | 'Red' | 'White' | 'Yellow'",
        ).array(),
      ),
      'style?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'Active' | 'Cool' | 'Cute' | 'Elegant' | 'Gorgeous' | 'Simple'").array(),
      ),
      'labeltheme?':
        "'Comfy' | 'Everyday' | 'Fairy tale' | 'Formal' | 'Goth' | 'Outdoorsy' | 'Party' | 'Sporty' | 'Theatrical' | 'Vacation' | 'Work'",
      'excludedetails?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })['~standard'],
  },
  response: { '~standard': type(NHClothingSchema).array()['~standard'] },
})

export const getNhClothingClothingHandler = defineHandler({
  param: { '~standard': type({ clothing: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'thumbsize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })['~standard'],
  },
  response: { '~standard': NHClothingSchema['~standard'] },
})

export const getNhEventsHandler = defineHandler({
  query: {
    '~standard': type({
      'date?': 'string',
      'year?': 'string',
      'month?': 'string',
      'day?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })['~standard'],
  },
  response: { '~standard': type(NHEventSchema).array()['~standard'] },
})

export const getNhFishHandler = defineHandler({
  query: {
    '~standard': type({
      'month?': 'string',
      'excludedetails?': 'string',
      'thumbsize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })['~standard'],
  },
  response: { '~standard': type(NHFishSchema).array()['~standard'] },
})

export const getNhFishFishHandler = defineHandler({
  param: { '~standard': type({ fish: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'thumbsize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })['~standard'],
  },
  response: { '~standard': NHFishSchema['~standard'] },
})

export const getNhFossilsAllHandler = defineHandler({
  query: {
    '~standard': type({
      'thumbsize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })['~standard'],
  },
  response: {
    '~standard': type(NHFossilGroupWithIndividualFossilsNoMatchedSchema).array()['~standard'],
  },
})

export const getNhFossilsAllFossilHandler = defineHandler({
  param: { '~standard': type({ fossil: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'thumbsize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })['~standard'],
  },
  response: { '~standard': NHFossilGroupWithIndividualFossilsSchema['~standard'] },
})

export const getNhFossilsGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'thumbsize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })['~standard'],
  },
  response: { '~standard': type(NHFossilGroupSchema).array()['~standard'] },
})

export const getNhFossilsGroupsFossilGroupHandler = defineHandler({
  param: { '~standard': type({ fossil_group: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'thumbsize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })['~standard'],
  },
  response: { '~standard': NHFossilGroupSchema['~standard'] },
})

export const getNhFossilsIndividualsHandler = defineHandler({
  query: {
    '~standard': type({
      'thumbsize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })['~standard'],
  },
  response: { '~standard': type(NHIndividualFossilSchema).array()['~standard'] },
})

export const getNhFossilsIndividualsFossilHandler = defineHandler({
  param: { '~standard': type({ fossil: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'thumbsize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })['~standard'],
  },
  response: { '~standard': NHIndividualFossilSchema['~standard'] },
})

export const getNhFurnitureHandler = defineHandler({
  query: {
    '~standard': type({
      'category?': "'Housewares' | 'Miscellaneous' | 'Wall-mounted'",
      'color?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'Aqua' | 'Beige' | 'Black' | 'Blue' | 'Brown' | 'Colorful' | 'Gray' | 'Green' | 'Orange' | 'Pink' | 'Purple' | 'Red' | 'White' | 'Yellow'",
        ).array(),
      ),
      'excludedetails?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })['~standard'],
  },
  response: { '~standard': type(NHFurnitureSchema).array()['~standard'] },
})

export const getNhFurnitureFurnitureHandler = defineHandler({
  param: { '~standard': type({ furniture: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'thumbsize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })['~standard'],
  },
  response: { '~standard': NHFurnitureSchema['~standard'] },
})

export const getNhInteriorHandler = defineHandler({
  query: {
    '~standard': type({
      'color?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'Aqua' | 'Beige' | 'Black' | 'Blue' | 'Brown' | 'Colorful' | 'Gray' | 'Green' | 'Orange' | 'Pink' | 'Purple' | 'Red' | 'White' | 'Yellow'",
        ).array(),
      ),
      'excludedetails?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })['~standard'],
  },
  response: { '~standard': type(NHInteriorSchema).array()['~standard'] },
})

export const getNhInteriorItemHandler = defineHandler({
  param: { '~standard': type({ item: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'color?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'Aqua' | 'Beige' | 'Black' | 'Blue' | 'Brown' | 'Colorful' | 'Gray' | 'Green' | 'Orange' | 'Pink' | 'Purple' | 'Red' | 'White' | 'Yellow'",
        ).array(),
      ),
      'thumbsize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })['~standard'],
  },
  response: { '~standard': NHInteriorSchema['~standard'] },
})

export const getNhItemsHandler = defineHandler({
  query: { '~standard': type({ 'excludedetails?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })['~standard'],
  },
  response: { '~standard': type(NHItemSchema).array()['~standard'] },
})

export const getNhItemsItemHandler = defineHandler({
  param: { '~standard': type({ item: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'thumbsize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })['~standard'],
  },
  response: { '~standard': NHItemSchema['~standard'] },
})

export const getNhPhotosHandler = defineHandler({
  query: { '~standard': type({ 'excludedetails?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })['~standard'],
  },
  response: { '~standard': type(NHPhotoSchema).array()['~standard'] },
})

export const getNhPhotosItemHandler = defineHandler({
  param: { '~standard': type({ item: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'thumbsize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })['~standard'],
  },
  response: { '~standard': NHPhotoSchema['~standard'] },
})

export const getNhRecipesHandler = defineHandler({
  query: {
    '~standard': type({
      'material?': 'string',
      'excludedetails?': 'string',
      'thumbsize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })['~standard'],
  },
  response: { '~standard': type(NHRecipeSchema).array()['~standard'] },
})

export const getNhRecipesItemHandler = defineHandler({
  param: { '~standard': type({ item: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'thumbsize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })['~standard'],
  },
  response: { '~standard': NHRecipeSchema['~standard'] },
})

export const getNhSeaHandler = defineHandler({
  query: {
    '~standard': type({
      'month?': 'string',
      'excludedetails?': 'string',
      'thumbsize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })['~standard'],
  },
  response: { '~standard': type(NHSeaCreatureSchema).array()['~standard'] },
})

export const getNhSeaSeaCreatureHandler = defineHandler({
  param: { '~standard': type({ sea_creature: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'thumbsize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })['~standard'],
  },
  response: { '~standard': NHSeaCreatureSchema['~standard'] },
})

export const getNhToolsHandler = defineHandler({
  query: { '~standard': type({ 'excludedetails?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })['~standard'],
  },
  response: { '~standard': type(NHToolSchema).array()['~standard'] },
})

export const getNhToolsToolHandler = defineHandler({
  param: { '~standard': type({ tool: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'thumbsize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })['~standard'],
  },
  response: { '~standard': NHToolSchema['~standard'] },
})

export const getVillagersHandler = defineHandler({
  query: {
    '~standard': type({
      'name?': 'string',
      'species?': type.enumerated(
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
      ),
      'personality?':
        "'lazy' | 'jock' | 'cranky' | 'smug' | 'normal' | 'peppy' | 'snooty' | 'sisterly'",
      'game?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'DNM' | 'AC' | 'E_PLUS' | 'WW' | 'CF' | 'NL' | 'WA' | 'NH' | 'FILM' | 'HHD' | 'PC'",
        ).array(),
      ),
      'birthmonth?': 'string',
      'birthday?': 'string',
      'nhdetails?': 'string',
      'excludedetails?': 'string',
      'thumbsize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })['~standard'],
  },
  response: { '~standard': type(VillagerSchema).array()['~standard'] },
})
