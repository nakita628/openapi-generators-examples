import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AddressSchema = Schema.Struct({
  city: Schema.String.annotate({ jsonSchemaExamples: ['Impalaland'] }),
  country: Schema.String.annotate({
    description: 'Three-character country code in ISO alpha-3 format.',
    jsonSchemaExamples: ['GBR'],
  }),
  countryName: Schema.String.annotate({
    description: 'English name of the country.',
    jsonSchemaExamples: ['United Kingdom'],
  }),
  line1: Schema.String.annotate({
    description: 'First line of the address.',
    jsonSchemaExamples: ['12 Sample Avenue'],
  }),
  line2: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Second line of the address.' }),
  ),
  postalCode: Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
  region: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ description: 'Physical address' })

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const AdjustmentConditionLengthOfStayRuleSchema = Schema.Struct({
  rules: Schema.Struct({
    bookableDateRange: Schema.Struct({
      end: Schema.String.annotate({ jsonSchemaExamples: ['2021-08-23'] }),
      start: Schema.String.annotate({ jsonSchemaExamples: ['2021-05-15'] }),
    }).annotate({ description: 'The date range the adjustment applies to, inclusive.' }),
    nightsRange: Schema.Struct({
      max: Schema.Number.annotate({ jsonSchemaExamples: [5] }),
      min: Schema.Number.check(Schema.isGreaterThanOrEqualTo(1)).annotate({
        jsonSchemaExamples: [3],
      }),
    }).annotate({ description: 'The number of nights the adjustment applies to, inclusive.' }),
  }),
  type: Schema.Literal('LENGTH_OF_STAY').annotate({
    description:
      'The type of the condition. Currently we only support conditions based on length of stay.',
  }),
})

export type AdjustmentConditionLengthOfStayRule = Schema.Schema.Type<
  typeof AdjustmentConditionLengthOfStayRuleSchema
>

export const AdjustmentConditionsSchema = AdjustmentConditionLengthOfStayRuleSchema

export type AdjustmentConditions = Schema.Schema.Type<typeof AdjustmentConditionsSchema>

export const AmenitySchema = Schema.Struct({
  code: Schema.Number.annotate({
    description:
      'Unique identifier of this amenity according to the Open Travel Alliance HAC (Hotel Amenity Code) standard for hotels and RAC (Room Amenity Code) standard for rooms.',
    jsonSchemaExamples: [1234],
  }),
  formatted: Schema.String.annotate({
    description: 'A human-readable English description of the amenity.',
    jsonSchemaExamples: ['WiFi'],
  }),
}).annotate({
  description:
    '<!--\ntype: tab\ntitle: Description\n-->\nFeature or facility available in the hotel or room type. For the full list of property and room amenity codes, you can click on the "Room Amenities" and "Property Amenities" tab.\n\n<!--\ntype: tab\ntitle: Room Amenities\n-->\nBelow you will find a list of all room amenities in JSON format.\n```json\n{\n  "2": "Air conditioning",\n  "3": "Alarm clock",\n  "5": "AM/FM radio",\n  "8": "Barbeque grills",\n  "9": "Bath tub with spray jets",\n  "10": "Bathrobe",\n  "11": "Bathroom amenities (free toiletries)",\n  "13": "Bathtub",\n  "14": "Bathtub only",\n  "15": "Bath or Shower",\n  "16": "Bidet",\n  "18": "Cable television",\n  "19": "Coffee/Tea maker",\n  "20": "Color television",\n  "21": "Computer",\n  "22": "Connecting rooms",\n  "25": "Cordless phone",\n  "28": "Desk",\n  "29": "Desk with lamp",\n  "32": "Dishwasher",\n  "38": "Fax machine",\n  "41": "Fireplace",\n  "46": "Free movies/video",\n  "47": "Full kitchen",\n  "49": "Grecian tub",\n  "50": "Hairdryer",\n  "54": "Internet access",\n  "55": "Iron (ironing facilities)",\n  "56": "Ironing board",\n  "57": "Whirpool",\n  "59": "Kitchen",\n  "60": "Kitchen supplies",\n  "61": "Kitchenette",\n  "63": "Laptop",\n  "64": "Large desk",\n  "68": "Microwave",\n  "69": "Minibar",\n  "72": "Multi-line phone",\n  "77": "Oven",\n  "78": "Pay per view movies on TV",\n  "80": "Phone in bathroom",\n  "81": "Plates and bowls",\n  "85": "Private bathroom",\n  "88": "Refrigerator",\n  "89": "Refrigerator with ice maker",\n  "92": "Safe",\n  "94": "Separate closet",\n  "97": "Shower only",\n  "98": "Silverware/utensils",\n  "99": "Sitting area",\n  "103": "Speaker phone",\n  "105": "Stove",\n  "108": "Telephone for hearing impaired",\n  "115": "VCR movies",\n  "117": "Video games",\n  "119": "Wake-up calls",\n  "123": "Wireless internet connection",\n  "126": "Air conditioning individually controlled in room",\n  "127": "Bathtub & whirlpool separate",\n  "129": "CD  player",\n  "133": "Desk with electrical outlet",\n  "138": "Marble bathroom",\n  "139": "List of movie channels available",\n  "141": "Oversized bathtub",\n  "142": "Shower",\n  "144": "Soundproofed room",\n  "146": "Tables and chairs",\n  "147": "Two-line phone",\n  "149": "Washer/dryer",\n  "155": "Separate tub and shower",\n  "157": "Ceiling fan",\n  "158": "CNN available",\n  "162": "Closets in room",\n  "163": "DVD player",\n  "164": "Mini-refrigerator",\n  "166": "Self-controlled heating/cooling system",\n  "167": "Toaster",\n  "193": "Shared bathroom",\n  "194": "Telephone TDD/Textphone",\n  "210": "Satellite television",\n  "214": "iPod docking station",\n  "217": "Satellite radio",\n  "218": "Video on demand",\n  "220": "Gulf view",\n  "223": "Mountain view",\n  "224": "Ocean view",\n  "228": "Slippers",\n  "230": "Chair provided with desk",\n  "234": "Luxury linen type",\n  "245": "Private pool",\n  "246": "High Definition (HD) Flat Panel Television  - 32 inches or greater",\n  "251": "TV",\n  "254": "Video game player:",\n  "256": "Dining room seats",\n  "258": "Mobile/cellular phones",\n  "259": "Movies",\n  "260": "Multiple closets",\n  "262": "Safe large enough to accommodate a laptop",\n  "265": "Bluray player",\n  "268": "Non-allergenic room",\n  "270": "Seating area with sofa/chair",\n  "271": "Separate toilet area",\n  "273": "Widescreen TV",\n  "276": "Separate tub or shower",\n  "249": "Double (Bed)",\n  "200": "Futon Mat",\n  "58": "Extra large Double",\n  "86": "Large Double",\n  "102": "Sofa Bed",\n  "113": "Twin (bed)",\n  "203": "Single (bed)",\n  "4001": "Bunk bed",\n  "5001": "Coffee/Tea maker",\n  "5002": "Internet facilities",\n  "5003": "Mini-bar",\n  "5004": "Shower",\n  "5005": "Bath",\n  "5006": "Safe Deposit Box",\n  "5007": "Pay-per-view Channels",\n  "5008": "TV",\n  "5009": "Telephone",\n  "5010": "Fax",\n  "5011": "Airconditioning",\n  "5012": "Hair Dryer",\n  "5013": "Wake Up Service/Alarm-clock",\n  "5014": "Hot Tub",\n  "5015": "Clothing Iron",\n  "5016": "Kitchenette",\n  "5017": "Balcony",\n  "5018": "Trouser Press",\n  "5019": "Bath-robe",\n  "5020": "Spa Bath",\n  "5021": "Radio",\n  "5022": "Refrigerator",\n  "5023": "Desk",\n  "5024": "Shared Bathroom",\n  "5025": "Ironing facilities",\n  "5026": "Seating area",\n  "5027": "Free Toiletries",\n  "5028": "DVD-Player",\n  "5029": "CD-Player",\n  "5030": "Fan",\n  "5031": "Toilet",\n  "5032": "Microwave",\n  "5033": "Dishwasher",\n  "5034": "Washing machine",\n  "5035": "Video",\n  "5036": "Video Games",\n  "5037": "Patio",\n  "5038": "Bathroom",\n  "5039": "Extra long beds (> 2 meter)",\n  "5040": "Heating",\n  "5041": "Dressing room",\n  "5042": "Guest toilet",\n  "5043": "Slippers",\n  "5044": "Satellite Channels",\n  "5045": "Kitchen",\n  "5046": "Wireless internet",\n  "5068": "Cable channels",\n  "5069": "Bath or Shower",\n  "5070": "Carpeted Floor",\n  "5071": "Fireplace",\n  "5072": "Additional Toilet",\n  "5073": "Interconnecting Room(s) available",\n  "5074": "Laptop Safe Box",\n  "5075": "Flat-screen TV",\n  "5076": "Private Entrance",\n  "5077": "Sofa",\n  "5079": "Soundproofing",\n  "5080": "Tiled / Marble floor",\n  "5081": "View",\n  "5082": "Wooden / Parquet floor",\n  "5083": "Wake Up Service",\n  "5084": "Alarm Clock",\n  "5085": "Dining Area",\n  "5086": "Electric Kettle",\n  "5087": "Executive Lounge Access",\n  "5088": "iPod Docking Station",\n  "5089": "Kitchenware",\n  "5090": "Mosquito Net",\n  "5091": "Towels/Linens at surcharge",\n  "5092": "Sauna",\n  "5093": "Private Pool",\n  "5094": "Tumble dryer (machine)",\n  "5095": "Wardrobe/Closet",\n  "5096": "Oven",\n  "5097": "Stove",\n  "5098": "Toaster",\n  "5099": "Barbecue",\n  "5100": "Bidet",\n  "5101": "Computer",\n  "5102": "iPad",\n  "5103": "Game Console",\n  "5104": "Game Console - Xbox 360",\n  "5105": "Game Console - PS2",\n  "5106": "Game Console - PS3",\n  "5107": "Game Console - Nintendo Wii",\n  "5108": "Sea View",\n  "5109": "Lake View",\n  "5110": "Garden View",\n  "5111": "Pool View",\n  "5112": "Mountain View",\n  "5113": "Landmark View",\n  "5114": "Laptop",\n  "5115": "Allergy-Free",\n  "5116": "Cleaning products",\n  "5117": "Electric blankets",\n  "5118": "Additional Bathroom",\n  "5119": "Blu-ray player",\n  "5120": "Coffee Machine",\n  "5121": "City View",\n  "5122": "River View",\n  "5123": "Terrace",\n  "5124": "Towels",\n  "5125": "Linen",\n  "5126": "Dining table",\n  "5127": "Children highchair",\n  "5129": "Outdoor furniture",\n  "5130": "Outdoor dining area",\n  "5131": "Entire property on ground floor",\n  "5132": "Upper floor reachable by lift",\n  "5133": "Upper floor reachable by stairs only",\n  "5134": "Entire unit wheelchair accessible",\n  "5135": "Detached",\n  "5136": "Semi-detached",\n  "5137": "Private flat in block of flats",\n  "5138": "Clothes Rack",\n  "5139": "Rollaway bed",\n  "5140": "Clothes drying rack",\n  "5141": "Toilet paper",\n  "5142": "Child safety socket covers",\n  "5143": "Board games/puzzles",\n  "5144": "Book/DVD/Music library for children",\n  "5145": "Baby safety gates",\n  "5146": "Sofa bed",\n  "5147": "toilet with grab rails",\n  "5148": "adapted bath",\n  "5149": "roll in shower",\n  "5150": "walk in shower",\n  "5151": "higher level toilet",\n  "5152": "low bathroom sink",\n  "5153": "bathroom emergency pull cord",\n  "5154": "shower chair",\n  "5157": "rooftop pool",\n  "5158": "infinity pool",\n  "5159": "pool with view",\n  "5160": "heated pool",\n  "5161": "salt-water pool",\n  "5162": "plunge pool",\n  "5163": "pool towels",\n  "5164": "shallow end",\n  "5165": "pool cover",\n  "5166": "wine/champagne",\n  "5167": "bottle of water",\n  "5168": "fruits",\n  "5169": "chocolate/cookies",\n  "5170": "Trash cans",\n  "5171": "Wine glasses",\n  "5172": "Game console - Xbox One",\n  "5173": "Game console - Wii U",\n  "5174": "Game console - PS4",\n  "5175": "Children crib/cots",\n  "5176": "toothbrush",\n  "5177": "shampoo",\n  "5178": "conditioner",\n  "5179": "body soap",\n  "5180": "shower cap",\n  "5181": "pajamas",\n  "5182": "yukata",\n  "5184": "socket near the bed",\n  "5185": "adapter",\n  "5186": "feather pillow",\n  "5187": "non-feather pillow",\n  "5188": "hypoallergenic pillow",\n  "5189": "Accessible by Lift",\n  "5190": "Inner courtyard view",\n  "5191": "Quiet street view",\n  "5196": "Portable Wifi",\n  "5198": "Smartphone",\n  "5199": "Streaming service (such as Netflix)",\n  "5200": "Lockers",\n  "5201": "Fire alarms or smoke detectors",\n  "5202": "Fire extinguishers",\n  "5203": "Metal keys access",\n  "5204": "Electronic key card access",\n  "5205": "Reading light",\n  "5206": "Earplugs",\n  "5207": "Private curtain",\n  "5211": "Carbon monoxide detector",\n  "5212": "Carbon monoxide source"\n}\n\n```\n\n\n<!--\ntype: tab\ntitle: Property Amenities\n-->\nBelow you will find a list of all property amenities in JSON format.\n```JSON\n{\n  "1": "24-hour front desk",\n  "5": "Air conditioning",\n  "7": "ATM on site",\n  "8": "Baby sitting",\n  "9": "BBQ/Picnic area",\n  "14": "Library",\n  "15": "Car rental",\n  "16": "Casino",\n  "22": "Concierge desk",\n  "26": "Currency exchange",\n  "33": "Elevators",\n  "35": "Fitness Center",\n  "36": "Express Check-in/Check-out",\n  "41": "Airport shuttle (free)",\n  "44": "Game room",\n  "45": "Souvenir/Gift Shop",\n  "49": "Heated pool",\n  "50": "Housekeeping - daily",\n  "53": "Indoor parking",\n  "54": "Indoor pool",\n  "55": "Jacuzzi (Hot Tub)",\n  "60": "Evening Entertainment",\n  "61": "Massage",\n  "62": "Nightclub/DJ",\n  "66": "Outdoor pool",\n  "76": "Restaurant",\n  "77": "Room service",\n  "78": "Safe",\n  "79": "Sauna",\n  "81": "Shoeshine",\n  "83": "Solarium",\n  "86": "Turkish/ Steam Bath",\n  "91": "Tour Desk",\n  "96": "Dry cleaning",\n  "97": "Valet parking",\n  "98": "Vending Machine(snacks)",\n  "116": "Accessible parking",\n  "122": "Shops (on site)",\n  "149": "Grocery shopping service available",\n  "165": "Bar",\n  "168": "Laundry",\n  "173": "Breakfast",\n  "186": "Street parking",\n  "193": "Playground",\n  "197": "Lockers",\n  "198": "Non-smoking rooms",\n  "202": "Bicycle rentals",\n  "228": "Business center",\n  "230": "Secured parking",\n  "233": "Tennis court",\n  "234": "Water Sport Facilities (on site)",\n  "236": "Golf Course (within 2 miles)",\n  "237": "Horseback riding",\n  "239": "Beachfront",\n  "242": "Heating",\n  "262": "Shared Kitchen",\n  "269": "Meeting/Banquet Facilities",\n  "272": "Skiing",\n  "282": "Airport shuttle service (surcharge)",\n  "283": "Baggage Storage",\n  "292": "Newspaper",\n  "310": "Hypoallergenic room available",\n  "312": "All Spaces Non-Smoking (public and private)",\n  "316": "Electric vehicle charging station",\n  "327": "Events ticket service",\n  "342": "Snack bar",\n  "5154": "Swimming pool",\n  "5044": "Spa and wellness centre",\n  "5041": "Family Rooms",\n  "5123": "Airport shuttle with surcharge",\n  "5086": "Fitness centre",\n  "5006": "Terrace",\n  "5005": "Garden",\n  "5056": "Water park",\n  "5054": "Kids\' club",\n  "5000": "Breakfast in the room",\n  "5001": "Public transport tickets",\n  "5002": "Bikes available (free)",\n  "5003": "Outdoor furniture",\n  "5004": "Outdoor fireplace",\n  "5007": "Sun terrace",\n  "5008": "Chapel/shrine",\n  "5009": "Shared lounge/TV area",\n  "5010": "Ironing service",\n  "5011": "Trouser press",\n  "5012": "Designated smoking area",\n  "5013": "Pet basket",\n  "5014": "Pet bowls",\n  "5015": "Beach",\n  "5016": "Bowling",\n  "5017": "Darts",\n  "5018": "Fishing",\n  "5020": "Hiking",\n  "5021": "Minigolf",\n  "5022": "Snorkeling",\n  "5023": "Squash",\n  "5024": "Windsurfing",\n  "5025": "Billiard",\n  "5026": "Table tennis",\n  "5027": "Canoeing",\n  "5028": "Ski-to-door access",\n  "5029": "Diving",\n  "5030": "Tennis equipment",\n  "5031": "Badminton equipment",\n  "5032": "Cycling",\n  "5033": "Ski storage",\n  "5034": "Ski school",\n  "5035": "Ski equipment hire (on site)",\n  "5036": "Ski pass vendor",\n  "5037": "Private beach area",\n  "5039": "Rooms/Facilities for Disabled",\n  "5040": "Hair dresser-beautician",\n  "5042": "Viproom facilities",\n  "5043": "Bridal Suite",\n  "5045": "Karaoke",\n  "5046": "Soundproof-rooms",\n  "5047": "Packed Lunches",\n  "5048": "Ticket service",\n  "5049": "Entertainment Staff",\n  "5050": "Private Check-in/Check-out",\n  "5051": "Special Diet Menus (on request)",\n  "5052": "Vending Machine (drinks)",\n  "5053": "Hot Spring Bath",\n  "5055": "Minimarket on site",\n  "5057": "Adult only",\n  "5058": "Open-air bath",\n  "5059": "Public bath",\n  "5060": "Water slide",\n  "5061": "Board games/puzzles",\n  "5062": "Book/DVD/Music library for children",\n  "5063": "Indoor play area",\n  "5064": "Kids\' outdoor play equipment",\n  "5065": "Baby safety gates",\n  "5066": "Children television networks",\n  "5067": "Kid meals",\n  "5068": "Kid-friendly buffet",\n  "5069": "Pool towels",\n  "5070": "Wine/Champagne",\n  "5071": "Bottle of water",\n  "5072": "Fruits",\n  "5073": "Chocolate/Cookies",\n  "5074": "Strollers",\n  "5075": "On-site coffee house",\n  "5076": "Sun loungers or beach chairs",\n  "5077": "Sun umbrellas",\n  "5078": "Picnic area",\n  "5079": "Beauty Services",\n  "5080": "Spa Facilities",\n  "5081": "Steam room",\n  "5082": "Spa lounge/relaxation area",\n  "5083": "Foot bath",\n  "5084": "Spa/wellness packages",\n  "5085": "Massage chair",\n  "5087": "Yoga classes",\n  "5088": "Fitness classes",\n  "5089": "Personal trainer",\n  "5090": "Fitness/spa locker rooms",\n  "5091": "Kids pool",\n  "5092": "Shuttle Service",\n  "5093": "Temporary art galleries",\n  "5094": "Pub crawls",\n  "5095": "Stand-up comedy",\n  "5096": "Movie nights",\n  "5097": "Walking tours",\n  "5098": "Bike tours",\n  "5099": "Themed dinner nights",\n  "5100": "Happy hour",\n  "5101": "Tour or class about local culture",\n  "5102": "Cooking class",\n  "5103": "Live music/performance",\n  "5104": "Live sports events (broadcast)",\n  "5105": "Archery",\n  "5106": "Aerobics",\n  "5107": "Bingo",\n  "5108": "Ski Shuttle",\n  "5109": "Outdoor Swimming Pool (all year)",\n  "5110": "Outdoor Swimming Pool (seasonal)",\n  "5111": "Indoor Swimming Pool (all year)",\n  "5112": "Indoor Swimming Pool (seasonal)",\n  "5113": "Swimming pool toys",\n  "5114": "Rooftop pool",\n  "5115": "Infinity pool",\n  "5116": "Pool with view",\n  "5117": "Salt-water pool",\n  "5118": "Plunge pool",\n  "5119": "Pool bar",\n  "5120": "Shallow end pool",\n  "5121": "Pool cover",\n  "5122": "Fence around pool",\n  "5124": "Property is wheel chair accessible",\n  "5125": "Toilet with grab rails",\n  "5126": "Higher level toilet",\n  "5127": "Low bathroom sink",\n  "5128": "Bathroom emergency pull cord",\n  "5129": "Visual aids: Braille",\n  "5130": "Visual aids: Tactile Signs",\n  "5131": "Auditory Guidance",\n  "5132": "Back massage",\n  "5133": "Neck massage",\n  "5134": "Foot massage",\n  "5135": "Couples massage",\n  "5136": "Head massage",\n  "5137": "Hand massage",\n  "5138": "Full body massage",\n  "5139": "Facial treatments",\n  "5140": "Waxing services",\n  "5141": "Make up services",\n  "5142": "Hair treatments",\n  "5143": "Manicure",\n  "5144": "Pedicure",\n  "5145": "Hair cut",\n  "5146": "Hair colouring",\n  "5147": "Hair styling",\n  "5148": "Body Treatments",\n  "5149": "Body scrub",\n  "5150": "Body wrap",\n  "5151": "Light therapy",\n  "5152": "Shuttle Service (free)",\n  "5153": "Shuttle Service (surcharge)",\n  "5156": "No Single-Use Toiletries",\n  "5157": "Towels Changed Upon Request",\n  "5158": "24-hour security",\n  "5159": "Security alarm",\n  "5160": "Smoke alarms",\n  "5161": "CCTV in common areas",\n  "5162": "CCTV outside property",\n  "5163": "Fire extinguishers",\n  "5164": "Key access",\n  "5165": "Key card access",\n  "5166": "Carbon monoxide detector",\n  "5167": "Carbon monoxide source",\n  "5168": "No plastic stirrers",\n  "5169": "No plastic straws",\n  "5170": "No plastic cups",\n  "5171": "No plastic bottles for water",\n  "5172": "No plastic bottles for non-water",\n  "5173": "No plastic cutlery",\n  "5174": "Keycard for room electricity",\n  "5175": "Opt-out from daily room cleaning",\n  "5176": "Refillable water stations",\n  "5177": "Bike rental",\n  "5178": "Bike parking",\n  "6000": "Lunch",\n  "6001": "Dinner"\n}\n```\n\n<!-- type: tab-end -->',
})

export type Amenity = Schema.Schema.Type<typeof AmenitySchema>

export const MoneySchema = Schema.Struct({
  amount: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Amount in the smallest unit of the currency. E.g. 234.56 € is expressed as 23456 (in Euro cents to avoid rounding errors in calculations).',
    jsonSchemaExamples: [9500],
  }),
  currency: Schema.Struct({
    code: Schema.String.annotate({
      description: 'Three-character currency code in ISO 4217 notation.',
      jsonSchemaExamples: ['EUR'],
    }),
  }).annotate({ description: 'Details of the currency.' }),
}).annotate({
  description:
    'An amount of money in the specified currency (used in the context of prices, fees, refunds etc.)',
})

export type Money = Schema.Schema.Type<typeof MoneySchema>

export const CancellationFeeSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The value that is used in calculation of the cost. This could be 50 in case of a 50% fee being charged for a type "PERCENTAGE" or 2 in case of the initial two nights of the stay being charged in full as a fee if the type is "NIGHTS".',
      jsonSchemaExamples: [100],
    }),
  ),
  price: MoneySchema,
  type: Schema.Literals(['NON_REFUNDABLE', 'PERCENTAGE', 'NONE', 'NIGHTS', 'FLAT']).annotate({
    description:
      'The way in which the cancellation fee is calculated. This can be "NONE" in case a full refund is paid out, "NON_REFUNDABLE" if no refund is paid out and the full amount is due, "PERCENTAGE" if a percentage of the total price for the stay is charged as cancellation fee, "NIGHTS" if a defined number of initial nights of the stay are charged in full as cancellation fee or "FLAT" in case a flat cancellation fee is charged.',
    jsonSchemaExamples: ['PERCENTAGE'],
  }),
}).annotate({
  description: 'Describes the costs associated with a cancellation and how it is calculated.',
})

export type CancellationFee = Schema.Schema.Type<typeof CancellationFeeSchema>

export const CancellationPolicySchema = Schema.Struct({
  end: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The time (in the hotel's local timezone) at which the policy takes effect, in ISO 8601 format. If omitted, the policy applies open-ended until the guests' stay.",
      jsonSchemaExamples: ['2020-12-17 23:59:59.999'],
    }),
  ),
  fee: CancellationFeeSchema,
  formatted: Schema.String.annotate({
    description:
      'Human-readable plain English cancellation policy information, ready to be shown to your guests.',
    jsonSchemaExamples: ['Non-refundable after October 19, 2021 00:00'],
  }),
  start: Schema.String.annotate({
    description:
      "The time (in the hotel's local timezone) at which the policy takes effect, in ISO 8601 format. If omitted, the policy is already in effect.",
    jsonSchemaExamples: ['2020-12-15 23:59:59.999'],
  }),
}).annotate({ description: 'A rule that applies if the booking is cancelled.' })

export type CancellationPolicy = Schema.Schema.Type<typeof CancellationPolicySchema>

export const RateComponentSchema = Schema.Struct({
  formatted: Schema.String.annotate({
    description:
      'Human-readable plain English version of the component included in the rate, ready to be shown to your guests.',
    jsonSchemaExamples: ['breakfast'],
  }),
  includedInRate: Schema.optionalKey(Schema.Boolean),
  type: Schema.Literals([
    'BREAKFAST',
    'LUNCH',
    'DINNER',
    'WELCOME_BEVERAGE',
    'ALL_INCLUSIVE',
  ]).annotate({
    description:
      'The type of product or service included in the price. We currently support rates including "BREAKFAST", "LUNCH", "DINNER" and "ALL_INCLUSIVE".',
    jsonSchemaExamples: ['BREAKFAST'],
  }),
}).annotate({
  description:
    'Product or service offered as part of a rate in addition to accommodation in the room.',
})

export type RateComponent = Schema.Schema.Type<typeof RateComponentSchema>

export const HotelAgreementStubSchema = Schema.NullOr(
  Schema.Struct({
    conditions: Schema.optionalKey(
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['PRIVATE_RATE'] })).annotate({
        description:
          'A deal may have conditions set to it. For example, the deal may only apply for a closed user group (PRIVATE_RATE) or sold along with another component e.g flights (PACKAGED)',
      }),
    ),
    dealId: Schema.String.annotate({
      description: 'The unique identifier for this deal request.',
      jsonSchemaExamples: ['D1234'],
    }),
    dealsSellable: Schema.optionalKey(
      Schema.Struct({
        remaining: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'The amount of deals remaining that can sold.',
            jsonSchemaExamples: [5],
          }),
        ),
      }).annotate({ description: 'There is a limit to the number of deals that can be sold. ' }),
    ),
    discount: Schema.optionalKey(
      Schema.Struct({
        count: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'This is the amount of discount received.',
            jsonSchemaExamples: [10],
          }),
        ),
        type: Schema.optionalKey(
          Schema.String.annotate({
            description: 'This is the type of discount which can be: PERCENTAGE or FLAT_FEE.',
            jsonSchemaExamples: ['FLATFEE'],
          }),
        ),
      }).annotate({
        description:
          "Rather than selling the hotel's generally available public rates, if a discount is agreed on, bookings made with this deal will have a reduced rate.",
        jsonSchemaExamples: [{ count: 10, type: 'PERCENTAGE' }],
      }),
    ),
    hotelAgreementId: Schema.String.annotate({
      description: 'Unique identifier for the hotel agreement.',
      jsonSchemaExamples: ['A82983'],
    }),
    href: Schema.optionalKey(
      Schema.String.annotate({
        description: 'URI that allows access to the full deal information.',
        jsonSchemaExamples: ['v1/deal-requests/D1234/agreements/A76543'],
      }),
    ),
    specialInstructions: Schema.NullOr(Schema.String).annotate({
      description:
        'These are conditions set by you the seller or the hotel for which the deal can be sold. For example: this deal can only be sold on mobile. Any specialInstructions will override other variables, for example, if an instruction includes: All bookings are non refundable, this will override any pre-existing cancellationPolicy.',
      jsonSchemaExamples: ['This deal can only be sold via desktop (not allowed for mobile apps)'],
    }),
  }),
).annotate({ description: 'Essential information on an agreement with a hotel.' })

export type HotelAgreementStub = Schema.Schema.Type<typeof HotelAgreementStubSchema>

export const TaxOrFeeSchema = Schema.Struct({
  category: Schema.optionalKey(
    Schema.Literals(['VAT', 'CITY_TAX', 'OTHER']).annotate({
      description: 'Structured information on what type the type of tax or fee.',
    }),
  ),
  charges: Schema.optionalKey(MoneySchema),
  formatted: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description:
        'Formatted English description of this tax or fee, ready to be shown to your guests.',
      jsonSchemaExamples: ['10% VAT'],
    }),
  ),
}).annotate({ description: 'Details of a tax or fee (included or excluded in a rate).' })

export type TaxOrFee = Schema.Schema.Type<typeof TaxOrFeeSchema>

export const BookedRateSchema = Schema.Struct({
  cancellationPolicies: Schema.Array(CancellationPolicySchema).check(
    Schema.isMinLength(1),
    Schema.isUnique(),
  ),
  components: Schema.Array(RateComponentSchema).check(Schema.isMinLength(0), Schema.isUnique()),
  end: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ jsonSchemaExamples: ['2021-11-23'] }),
  hotelAgreement: HotelAgreementStubSchema,
  maxOccupancy: Schema.optionalKey(Schema.Number),
  retailRate: Schema.Struct({
    taxesAndFees: Schema.Struct({
      includedInRate: Schema.optionalKey(
        Schema.Array(TaxOrFeeSchema)
          .check(Schema.isMinLength(0))
          .annotate({
            description:
              'Taxes and fees that are included in the `retailRate.total` price paid at the time of booking.',
          }),
      ),
      payAtHotel: Schema.optionalKey(
        Schema.Array(TaxOrFeeSchema)
          .check(Schema.isMinLength(0))
          .annotate({
            description:
              'Taxes and fees that need to be payed at the hotel (often upon arrival or departure). This frequently happens for fees that only need to be collected based on certain conditions (e.g. a guest coming from abroad or being older than a certain age).',
          }),
      ),
    }).annotate({
      description:
        'Breakdown of taxes (e.g. VAT, city tax) and fees (e.g. cleaning or resort fees).',
    }),
    total: MoneySchema,
  }).annotate({
    description:
      "The public retail rate you should quote and charge your guest. You're not allowed to quote or charge an amount lower than this if your website or app is publicly accessible.",
  }),
  sellerCommissionPercentage: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({
    description:
      'The commission percentage you as a seller will earn from this booking, based on `retailRate.total`.',
    jsonSchemaExamples: [9.5],
  }),
  start: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ jsonSchemaExamples: ['2021-11-20'] }),
}).annotate({
  description:
    'Information on the price of the booked room, other components of the room (such as breakfast, lunch or a welcome drink) and the cancellation policies that apply.',
})

export type BookedRate = Schema.Schema.Type<typeof BookedRateSchema>

export const NotesBookedRoomSchema = Schema.Struct({
  fromGuest: Schema.NullOr(Schema.String).annotate({
    description:
      'Notes your guest has entered as part of the booking for this booked room. These allow them to communicate anything noteworthy about this booked room to the hotel, e.g. special instructions around room setup, that the minibar should not contain any alcoholic beverages or a wheelchair-accessible room is required.',
  }),
  fromSeller: Schema.NullOr(Schema.String).annotate({
    description:
      'Notes from you as a seller allow you to communicate any instructions for this booked room. These are communicated to the hotel as coming from you. You can use this field to provide the hotel with pointers about e.g. room setup, connecting doors that need to be opened, extrabeds to be placed in the rooms or any other instructions.',
  }),
}).annotate({
  description:
    "Notes about this booked room. These might be requests for room setup (e.g. extra beds or requests to remove alcoholic beverages from the minibar) or other requests related to this particular booked room.\nThese fields allow for **Markdown formatting** that's displayed to hotels in its rendered format in most circumstances but might fall back to text-only in scenarios where that's not possible.",
})

export type NotesBookedRoom = Schema.Schema.Type<typeof NotesBookedRoomSchema>

export const BookedRoomSchema = Schema.Struct({
  adults: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'Number of adult guests booked for this room type.',
    }),
  ),
  notes: NotesBookedRoomSchema,
  rate: BookedRateSchema,
  roomType: Schema.Struct({
    name: Schema.String.annotate({
      description: "The hotel's name for this room type.",
      jsonSchemaExamples: ['Penthouse Suite'],
    }),
    roomTypeId: Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier of this room type within the Impala platform.',
      jsonSchemaExamples: ['d5b192ce-c45f-46da-abf5-3880b429b7cc'],
    }),
  }).annotate({ description: 'Booked room' }),
  sellerToImpalaPayment: Schema.optionalKey(MoneySchema),
}).annotate({ description: '' })

export type BookedRoom = Schema.Schema.Type<typeof BookedRoomSchema>

export const PersonInfoSchema = Schema.Struct({
  email: Schema.String.annotate({
    description: 'Email address.',
    jsonSchemaExamples: ['jocelin.carreon.crespo@example.com'],
  }),
  firstName: Schema.String.annotate({
    description: 'First name.',
    jsonSchemaExamples: ['Jocelín'],
  }),
  lastName: Schema.String.annotate({
    description: 'Family name or surname.',
    jsonSchemaExamples: ['Carreón Sample'],
  }),
}).annotate({ description: 'Information on a person and their contact details.' })

export type PersonInfo = Schema.Schema.Type<typeof PersonInfoSchema>

export const TimeRangeSchema = Schema.Struct({
  from: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Time in ISO 8601 time format.',
      jsonSchemaExamples: ['13:00'],
    }),
  ),
  to: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Time in ISO 8601 time format.',
      jsonSchemaExamples: ['21:00'],
    }),
  ),
}).annotate({
  description:
    'A time range. Open-ended time ranges are indicated by omitting either `start` or `end` in the object.',
  jsonSchemaExamples: [{ from: '12:00', to: '21:00' }],
})

export type TimeRange = Schema.Schema.Type<typeof TimeRangeSchema>

export const ImageSchema = Schema.Struct({
  altText: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Alternative text for the image (to be used e.g. to cater to screenreaders).',
      jsonSchemaExamples: ['A photo of an object'],
    }),
  ),
  height: Schema.Number.annotate({ description: 'Height in pixels.', jsonSchemaExamples: [4000] }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description:
      'The url of this image. The url of an image might change over time, and we therefore advise not to store or cache image URLs within your app beyond a few minutes.',
    jsonSchemaExamples: ['https://cdn.impala.travel/ckhlsuxbb000b3b666rr9ussq.jpg'],
  }),
  width: Schema.Number.annotate({ description: 'Width in pixels.', jsonSchemaExamples: [4000] }),
})

export type Image = Schema.Schema.Type<typeof ImageSchema>

export const LocationSchema = Schema.Struct({
  latitude: Schema.Number.annotate({
    description: 'WGS 84 latitude.',
    jsonSchemaExamples: [58.386186],
  }),
  longitude: Schema.Number.annotate({
    description: 'WGS 84 longitude.',
    jsonSchemaExamples: [-9.952549],
  }),
}).annotate({
  description: 'Precise location on a map (using WGS 84 longitude and latitude notation)',
})

export type Location = Schema.Schema.Type<typeof LocationSchema>

export const HotelStubSchema = Schema.Struct({
  address: AddressSchema,
  checkIn: Schema.optionalKey(TimeRangeSchema),
  checkOut: Schema.optionalKey(TimeRangeSchema),
  emails: Schema.optionalKey(Schema.Array(Schema.String)),
  hotelId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier for this hotel within the Impala platform.',
    jsonSchemaExamples: ['60a06628-2c71-44bf-9685-efbd2df4179e'],
  }),
  href: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URI that allows access to the full hotel information.',
      jsonSchemaExamples: ['/v1/hotels/60a06628-2c71-44bf-9685-efbd2df4179e'],
    }),
  ),
  images: Schema.Array(ImageSchema).annotate({
    description:
      'Photos of the hotel, sorted in the recommended display order (e.g. for photo galleries) starting with the recommended hero image.',
  }),
  location: LocationSchema,
  name: Schema.String.annotate({
    description: 'Name of the hotel.',
    jsonSchemaExamples: ['Impala Minimalist Palace'],
  }),
  phoneNumbers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: "The hotel's phone number(s)" }),
  ),
  starRating: Schema.NullOr(Schema.Number).annotate({
    description: 'The star rating (or star-equivalent rating)',
    jsonSchemaExamples: [2.5],
  }),
  timezone: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timezone the hotel is in - e.g AST',
      jsonSchemaExamples: ['AST'],
    }),
  ),
}).annotate({
  description:
    'Essential information on a hotel returned as part of other resources, linking to the full resource within its `href` field.',
})

export type HotelStub = Schema.Schema.Type<typeof HotelStubSchema>

export const BookingSchema = Schema.Struct({
  bookedRooms: Schema.Array(BookedRoomSchema).annotate({ description: 'List of rooms booked' }),
  bookingId: Schema.String.annotate({
    description: 'Unique identifier for this booking within the Impala platform.',
    jsonSchemaExamples: ['IM-0199-00000103'],
  }),
  cancellation: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({ fee: CancellationFeeSchema })).annotate({
      description:
        'Returned in case the booking (or parts of it) has been cancelled. Contains information on the cancellation.',
    }),
  ),
  contact: (() => {
    const M0 = PersonInfoSchema
    const M1 = Schema.Struct({
      contactId: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Unique identifier of this guest within the Impala platform.',
        jsonSchemaExamples: ['3c8aa2ff-5e5e-4f23-bcfc-9036ba818a84'],
      }),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })().annotate({ description: 'Guest details for this booking.' }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Date and time (in UTC and ISO 8601 format) when the booking was created.',
    jsonSchemaExamples: ['2020-10-20T12:38:22Z'],
  }),
  end: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({
    description: 'The departure date of the booking.',
    jsonSchemaExamples: ['2020-10-24'],
  }),
  hotel: HotelStubSchema,
  hotelConfirmationCode: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: "The hotel's confirmation identifier for this booking.",
      jsonSchemaExamples: ['04M3995'],
    }),
  ),
  notes: Schema.Struct({
    fromGuest: Schema.NullOr(Schema.String).annotate({
      description:
        "Notes your guest has entered as part of the booking. These allow them to communicate anything to the hotel (e.g. that they're travelling for a special occassion or have a particular room assignment preference).",
    }),
    fromSeller: Schema.NullOr(Schema.String).annotate({
      description:
        'Notes you as a seller want to communicated to the hotel. These might be around operational processes to watch out for. Impala communicates these as coming from you.',
    }),
  }).annotate({
    description:
      "The notes that were transmitted to the hotel as part of this booking.\n\nThese fields allow for **Markdown formatting** that's displayed to hotels in its rendered format in most circumstances but might fall back to text-only in scenarios where that's not possible.",
  }),
  paymentBearerToken: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'If status is PAYMENT_REQUIRED, then this should be used as the Authorisation header for the POST to the /payments endpoint.',
    }),
  ),
  paymentClientSecret: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'If status is PAYMENT_REQUIRED, then this should be used as the client secret when rendering Impala Payment Elements in the UI.',
    }),
  ),
  start: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({
    description: 'The arrival date of the booking.',
    jsonSchemaExamples: ['2020-10-21'],
  }),
  status: Schema.Literals([
    'CANCELLED',
    'PENDING',
    'ACCEPTED',
    'PAYMENT_REQUIRED',
    'PAYMENT_ABANDONED',
  ]).annotate({
    description:
      "Status of this booking within the Impala platform. When you make a booking, it'll first appear as `PENDING` until we receive the hotel's confirmation details. At this point your booking will move to `ACCEPTED`.",
    jsonSchemaExamples: ['ACCEPTED'],
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Date and time (in UTC and ISO 8601 format) when the booking was last updated.',
    jsonSchemaExamples: ['2020-10-22T20:12:33Z'],
  }),
}).annotate({ description: 'Details of an existing booking.' })

export type Booking = Schema.Schema.Type<typeof BookingSchema>

export const NotesBookingSchema = Schema.Struct({
  fromGuest: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Notes a guest has entered as they made the book can be added here. This allows you to display a free text field to your guests where they can enter any information they want to communicate to the hotel (e.g. that their booking is for a special occassion or that they have a particular room preference).',
    }),
  ),
  fromSeller: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Notes you as a seller want to communicate to the hotel. You might use this field to communicate operational processes to watch out for (e.g. providing the hotel with context around where the booking was made or what to watch out for) or information about the guest.',
    }),
  ),
}).annotate({
  description:
    'Notes allow sellers to their guests to communicate relevant information to the hotel.',
})

export type NotesBooking = Schema.Schema.Type<typeof NotesBookingSchema>

export const BookingRequestSchema = Schema.Struct({
  bookingContact: PersonInfoSchema.annotate({
    description: 'Details of your guest (will be provided to the hotel in case of questions).',
  }),
  end: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({
    description: 'The last day of the desired stay range in ISO 8601 format YYYY-MM-DD.',
  }),
  notes: Schema.optionalKey(NotesBookingSchema),
  paymentType: Schema.optionalKey(
    Schema.Literal('API').annotate({
      description: 'How will the guest make payment for this booking?',
    }),
  ),
  rooms: Schema.Array(
    Schema.Struct({
      adults: Schema.Number.annotate({
        description: 'The number of adult guests staying in the room.',
        jsonSchemaExamples: [2],
      }),
      notes: Schema.optionalKey(NotesBookedRoomSchema),
      rateId: Schema.String.annotate({
        description:
          'The unique identifier of this rate within Impala. Every rate returned in the `roomTypes[].rates[]` array when retrieving hotel availability includes this id.',
        jsonSchemaExamples: [
          '3rX3IaqkpJaPlttxoFoM3uDcHJEZCAuByqfBSLUPMvkBGyu7IAlhbxl3rZ7cVmVj6TbXL4EfiHlTA',
        ],
      }),
    }),
  ).annotate({ description: 'List of room type identifiers to be booked.' }),
  start: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({
    description: 'The first day of the desired stay range in ISO 8601 format YYYY-MM-DD.',
  }),
})

export type BookingRequest = Schema.Schema.Type<typeof BookingRequestSchema>

export const RatePlanRoomSchema = Schema.Struct({
  adults: Schema.Number.annotate({ description: 'number of adult guests' }),
  notes: Schema.optionalKey(NotesBookedRoomSchema),
  price: (() => {
    const M0 = MoneySchema
    const M1 = Schema.Unknown.annotate({
      description: 'Sum of rates taken from rate-plans endpoint between start and end dates',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  ratePlanId: Schema.Number,
  roomTypeId: Schema.String.check(Schema.isUUID()),
})

export type RatePlanRoom = Schema.Schema.Type<typeof RatePlanRoomSchema>

export const BookingRequestWithRatePlansSchema = Schema.Struct({
  bookingContact: Schema.Struct({
    email: Schema.optionalKey(
      Schema.String.annotate({ description: 'The email address of the guest for the booking.' }),
    ),
    firstName: Schema.String.annotate({
      description: 'The first name of the guest for the booking.',
    }),
    lastName: Schema.String.annotate({
      description: 'The first name of the guest for the booking.',
    }),
  }).annotate({ description: 'Contact data to the guest that booked the accomodation' }),
  dealId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the deal that contains agreement made between the hotel and company',
    }),
  ),
  end: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({
    description: 'The last day of the desired stay range in ISO 8601 format YYYY-MM-DD.',
  }),
  notes: Schema.optionalKey(NotesBookingSchema),
  paymentType: Schema.optionalKey(
    Schema.Literal('API').annotate({
      description: 'How will the guest make payment for this booking?',
    }),
  ),
  rooms: Schema.Array(RatePlanRoomSchema).annotate({
    description: 'Array of rooms booked within this booking',
  }),
  start: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({
    description: 'The first day of the desired stay range in ISO 8601 format YYYY-MM-DD.',
  }),
}).annotate({
  description: 'Request body with the explicit rate taken from the rate calendar endpoint',
})

export type BookingRequestWithRatePlans = Schema.Schema.Type<
  typeof BookingRequestWithRatePlansSchema
>

export const ConditionsSchema = Schema.Struct({
  cancellationDeadline: Schema.NullOr(Schema.Number),
  cancellationPolicy: Schema.NullOr(
    Schema.Literals([
      'FREE_CANCELLATION',
      'FREE_CANCELLATION_24',
      'FREE_CANCELLATION_48',
      'FREE_CANCELLATION_WEEK',
      'NON_REFUNDABLE',
    ]),
  ).annotate({ description: 'Type of cancellation policy applicable to the rate' }),
}).annotate({ description: 'Conditions described by the rate plan.' })

export type Conditions = Schema.Schema.Type<typeof ConditionsSchema>

export const DealRequestSchema = Schema.Struct({
  bookingWindowRestriction: Schema.NullOr(
    Schema.Struct({
      maxDaysBeforeCheckIn: Schema.optionalKey(
        Schema.NullOr(Schema.Number).annotate({
          description:
            'Maximum number of days (inclusive) before check-in that this deal can be booked with',
        }),
      ),
      minDaysBeforeCheckIn: Schema.optionalKey(
        Schema.NullOr(Schema.Number).annotate({
          description:
            'Minimum number of days (inclusive) before check-in that this deal can be booked with',
        }),
      ),
    }),
  ).annotate({
    description: 'Only show and apply this deal for bookings made min/max days before check-in',
  }),
  cancellationPolicy: Schema.NullOr(
    Schema.Struct({
      count: Schema.Number.annotate({
        description: 'This is the cancellation policy applicable to the deal.',
        jsonSchemaExamples: [2],
      }),
      type: Schema.Literals([
        'DAYS_BEFORE_ARRIVAL_AT_MIDNIGHT',
        'DAYS_BEFORE_ARRIVAL_AT_CHECK_IN_TIME',
      ]).annotate({
        description: 'Cancellation may exist in minutes, hours or days prior to a stay.',
        jsonSchemaExamples: ['DAYS_BEFORE_ARRIVAL_AT_MIDNIGHT'],
      }),
    }),
  ).annotate({
    description:
      "Public rates hotels offer come with cancellation policies the hotel defines (e.g. free to cancel until 14 days before arrival). If you agree on cancellation policies here, this means they override the hotel's own policies for any booking made with this deal (e.g. free to cancel until two days before arrival).",
  }),
  commission: Schema.NullOr(
    Schema.Struct({
      count: Schema.Number.annotate({
        description: 'This is the amount of commission you will receive.',
        jsonSchemaExamples: [14],
      }),
      type: Schema.Literal('PERCENTAGE').annotate({
        description: 'This is the type of commission which can be: PERCENTAGE or FLAT_FEE.',
        jsonSchemaExamples: ['PERCENTAGE'],
      }),
    }),
  ).annotate({
    description:
      'Rather than the commission Impala has pre-negotiated with the hotel, bookings made with this deal will generate the commission defined here for you.',
  }),
  conditions: Schema.Array(
    Schema.Literals(['PACKAGED', 'PRIVATE_RATE']).annotate({
      description:
        "The conditions under which you commit to selling this deal. If no value is returned, you're able to sell this deal publicly on a website or app where it's discoverable by search engines and meta search engines. If `PRIVATE_RATE` is returned, this deal can only be shown behind a login and can't be advertised publicly to visitors of your app, website or service. If `PACKAGED` is returned, you've committed to selling this deal with opaque pricing as part of a package with other services like flights, tours.",
      jsonSchemaExamples: ['PRIVATE_RATE'],
    }),
  ).annotate({
    description:
      'A deal may have conditions set to it. For example, the deal may only apply for a closed user group (PRIVATE_RATE) or sold along with another component e.g flights (PACKAGED)',
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      "Date and time (in UTC and ISO 8601 format) when the deal's static content was created.",
    jsonSchemaExamples: ['2020-01-01T10:36:25.267Z'],
  }),
  dealRequestId: Schema.String.annotate({
    description: 'The unique identifier for this deal request',
    jsonSchemaExamples: ['D4578932323'],
  }),
  dealRequestStatus: Schema.Literals(['PENDING', 'ACCEPTED', 'REJECTED']).annotate({
    description: 'The status of the deal request.',
    jsonSchemaExamples: ['ACCEPTED'],
  }),
  dealType: Schema.Literals(['SENT_ON_IMPALA', 'EXTERNAL', 'IMPALA_SHARED']).annotate({
    description: 'The type of the deal request.',
    jsonSchemaExamples: ['IMPALA_SHARED'],
  }),
  discount: Schema.Struct({
    count: Schema.Number.annotate({
      description: 'The amount of discount received.',
      jsonSchemaExamples: [5],
    }),
    type: Schema.Literals(['PERCENTAGE', 'FLAT_FEE']).annotate({
      description: 'The type of discount, either PERCENTAGE or FLAT_FEE.',
      jsonSchemaExamples: ['PERCENTAGE'],
    }),
  }).annotate({
    description:
      "Rather than selling the hotel's generally available public rates, if a discount is agreed on, bookings made with this deal will have a reduced rate.",
  }),
  lengthOfStay: Schema.Struct({
    max: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'The maximum number of nights (inclusive) a guest can stay to be able to book this deal.',
      jsonSchemaExamples: [14],
    }),
    min: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The minimum number of nights (inclusive) a guest has to stay to be able to book this deal.',
      jsonSchemaExamples: [1],
    }),
  }).annotate({
    description:
      "You're agreeing with the hotel that any booking made will have a minimum and/or maximum amount of nights.",
  }),
  sellableInDateRanges: Schema.NullOr(
    Schema.Array(
      Schema.Struct({
        end: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({
          description: 'The last date on which you can sell rates using this deal.',
          jsonSchemaExamples: ['2021-12-31'],
        }),
        start: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({
          description: 'The earliest date on which you can sell rates using this deal.',
          jsonSchemaExamples: ['2021-01-01'],
        }),
      }),
    ).check(Schema.isMinLength(1), Schema.isUnique()),
  ).annotate({ description: 'The date ranges within which you can sell rates using this deal.' }),
  specialInstructions: Schema.NullOr(Schema.String).annotate({
    description:
      'These are conditions set by you the seller or the hotel for which the deal can be sold. For example: this deal can only be sold on mobile. Any specialInstructions will override other variables, for example, if an instruction includes: All bookings are non refundable, this will override any pre-existing cancellationPolicy. ',
    jsonSchemaExamples: ['This deal can only be sold via desktop (not allowed for mobile apps)'],
  }),
  stayDateRanges: Schema.Array(
    Schema.Struct({
      end: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({
        description: 'The last departure date guests can book for the conditions you agreed.',
        jsonSchemaExamples: ['2021-12-31'],
      }),
      start: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({
        description: 'The earliest arrival date guests can book for the conditions you agreed.',
        jsonSchemaExamples: ['2021-01-01'],
      }),
    }),
  )
    .check(Schema.isMinLength(1), Schema.isUnique())
    .annotate({
      description:
        'The date ranges within which guests you sell can stay at the hotel with the conditions you agree, given the hotel has rooms available.',
    }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      "Date and time (in UTC and ISO 8601 format) when the deal's static content was last updated.",
    jsonSchemaExamples: ['2020-11-27T10:46:35.569Z'],
  }),
}).annotate({
  description:
    "A deal request you've sent to hotels on Impala. [Read more about how deal requests work.](deal-requests-and-hotel-agreements.md)",
})

export type DealRequest = Schema.Schema.Type<typeof DealRequestSchema>

export const ExternalUrlSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.Literals(['BOOKING.COM', 'HOTELS.COM']).annotate({
      description: 'Destination of the external url',
    }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'Value of the external url' })),
})

export type ExternalUrl = Schema.Schema.Type<typeof ExternalUrlSchema>

export const GenericErrorSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Error code for you to use programatically, for error logging and debugging.',
      jsonSchemaExamples: ['ERROR_CODE'],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'Error message intended to aid developers in debugging issues. We strongly advise against displaying this information publicly to your guests as it **might contain sensitive implementation details**.',
    jsonSchemaExamples: ['Resource not found'],
  }),
})

export type GenericError = Schema.Schema.Type<typeof GenericErrorSchema>

export const GuestPaymentErrorStubSchema = Schema.Struct({
  code: Schema.String.annotate({ jsonSchemaExamples: ['PAYMENT_FAILED'] }),
  message: Schema.String.annotate({
    description: 'Information about why we could not successfully charge the guest for the booking',
    jsonSchemaExamples: ['Incorrect cvc number'],
  }),
}).annotate({ description: '' })

export type GuestPaymentErrorStub = Schema.Schema.Type<typeof GuestPaymentErrorStubSchema>

export const GuestPaymentStubSchema = Schema.Struct({
  authorisationRedirectUrl: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['https://www.starling.3ds.co.uk'] }),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  paymentId: Schema.String,
  status: Schema.Literals(['COMPLETED', 'PROCESSING', 'AUTHORISATION_REQUIRED']),
})

export type GuestPaymentStub = Schema.Schema.Type<typeof GuestPaymentStubSchema>

export const HotelAgreementSchema = Schema.Struct({
  cancellationPolicy: Schema.NullOr(
    Schema.Struct({
      count: Schema.Number.annotate({ jsonSchemaExamples: [2] }),
      type: Schema.Literals([
        'DAYS_BEFORE_ARRIVAL_AT_MIDNIGHT',
        'DAYS_BEFORE_ARRIVAL_AT_CHECK_IN_TIME',
      ]).annotate({ jsonSchemaExamples: ['DAYS_BEFORE_ARRIVAL_AT_MIDNIGHT'] }),
    }),
  ).annotate({
    description:
      "Public rates hotels offer come with cancellation policies the hotel defines (e.g. free to cancel until 14 days before arrival). If you agree on cancellation policies here, this means they override the hotel's own policies for any booking made with this deal (e.g. free to cancel until two days before arrival).",
  }),
  commission: Schema.NullOr(
    Schema.Struct({
      count: Schema.Number.annotate({ jsonSchemaExamples: [14] }),
      type: Schema.Literal('PERCENTAGE').annotate({ jsonSchemaExamples: ['PERCENTAGE'] }),
    }),
  ).annotate({
    description:
      'Rather than the commission Impala has pre-negotiated with the hotel, bookings made with this deal will generate the commission defined here for you.',
  }),
  conditions: Schema.Array(
    Schema.Literals(['PACKAGED', 'PRIVATE_RATE']).annotate({
      description:
        "The conditions under which you commit to selling this deal. If no value is returned, you're able to sell this deal publicly on a website or app where it's discoverable by search engines and meta search engines. If `PRIVATE_RATE` is returned, this deal can only be shown behind a login and can't be advertised publicly to visitors of your app, website or service. If `PACKAGED` is returned, you've committed to selling this deal with opaque pricing as part of a package with other services like flights, tours.",
      jsonSchemaExamples: ['PRIVATE_RATE'],
    }),
  ).annotate({
    description:
      'A deal may have conditions set to it. For example, the deal may only apply for a closed user group (PRIVATE_RATE) or sold along with another component e.g flights (PACKAGED)',
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      "Date and time (in UTC and ISO 8601 format) when the hotel's stable content (i.e. all the details of the hotel excluding its rates) was created.",
    jsonSchemaExamples: ['2020-01-01T10:36:25.267Z'],
  }),
  dealsSellable: Schema.NullOr(Schema.Struct({ max: Schema.Number })),
  discount: Schema.Struct({
    count: Schema.Number.annotate({ jsonSchemaExamples: [5] }),
    type: Schema.Literal('PERCENTAGE').annotate({ jsonSchemaExamples: ['PERCENTAGE'] }),
  }).annotate({
    description:
      "Rather than selling the hotel's generally available public rates, if a discount is agreed on, bookings made with this deal will have a reduced rate.",
  }),
  hotelAgreementId: Schema.String.annotate({
    description: 'The unique identifier for this hotel agreement',
    jsonSchemaExamples: ['A82983'],
  }),
  hotelAgreementStatus: Schema.Literals(['ACCEPTED', 'REJECTED', 'PENDING']),
  hotelId: Schema.String.annotate({
    description: 'The unique identifier for this deal request',
    jsonSchemaExamples: ['D4578932323'],
  }),
  lengthOfStay: Schema.Struct({
    max: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'The maximum number of nights (inclusive) a guest has to stay to be able to book this deal.',
      jsonSchemaExamples: [14],
    }),
    min: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The minimum number of nights (inclusive) a guest has to stay to be able to book this deal.',
      jsonSchemaExamples: [1],
    }),
  }).annotate({
    description:
      "You're agreeing with the hotel that any booking made will have a minimum and/or maximum amount of nights.",
  }),
  sellableInDateRanges: Schema.NullOr(
    Schema.Array(
      Schema.Struct({
        end: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({
          description: 'The last date on which you can sell rates using this deal.',
          jsonSchemaExamples: ['2021-12-31'],
        }),
        start: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({
          description: 'The date on which you can sell rates using this deal.',
          jsonSchemaExamples: ['2021-01-01'],
        }),
      }),
    ).check(Schema.isMinLength(1), Schema.isUnique()),
  ).annotate({ description: 'The date ranges within which you can sell rates using this deal.' }),
  specialInstructions: Schema.NullOr(Schema.String).annotate({
    description:
      'These are conditions set by you the seller or the hotel for which the deal can be sold. For example: this deal can only be sold on mobile. Any specialInstructions will override other variables, for example, if an instruction includes: All bookings are non refundable, this will override any pre-existing cancellationPolicy.',
    jsonSchemaExamples: ['This deal can only be sold via desktop (not allowed for mobile apps)'],
  }),
  stayDateRanges: Schema.Array(
    Schema.Struct({
      end: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({
        description: 'The last departure date guests can book for the conditions you agreed.',
        jsonSchemaExamples: ['2021-12-31'],
      }),
      start: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({
        description: 'The earliest arrival date guests can book for the conditions you agreed.',
        jsonSchemaExamples: ['2021-01-01'],
      }),
    }),
  )
    .check(Schema.isMinLength(1), Schema.isUnique())
    .annotate({
      description:
        'The date ranges within which guests you sell can stay at the hotel with the conditions you agree, given the hotel has rooms available.',
    }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      "Date and time (in UTC and ISO 8601 format) when the hotel's stable content (i.e. all the details of the hotel excluding its rates)  was last updated.",
    jsonSchemaExamples: ['2020-11-27T10:46:35.569Z'],
  }),
}).annotate({
  description:
    'Hotel agreements detail which hotels have accepted/rejected the conditions of your deal request. ',
})

export type HotelAgreement = Schema.Schema.Type<typeof HotelAgreementSchema>

export const RateSchema = Schema.Struct({
  cancellationPolicies: Schema.Array(CancellationPolicySchema).check(
    Schema.isMinLength(1),
    Schema.isUnique(),
  ),
  components: Schema.Array(RateComponentSchema).check(Schema.isMinLength(0), Schema.isUnique()),
  end: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ jsonSchemaExamples: ['2021-11-23'] }),
  hotelAgreement: HotelAgreementStubSchema,
  maxOccupancy: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Maximum number of adults included in the rate.',
    jsonSchemaExamples: [2],
  }),
  rateId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    jsonSchemaExamples: [
      '3rX3IaqkpJaPlttxoFoM3uDcHJEZCAuByqfBSLUPMvkBGyu7IAlhbxl3rZ7cVmVj6TbXL4EfiHlTA',
    ],
  }),
  ratePlanId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The rate plan ID that is attached to this rate. Each rate plan ID can specify a unique combination of a cancellation policy and a meal plan.',
      jsonSchemaExamples: [1],
    }),
  ),
  retailRate: Schema.Struct({
    taxesAndFees: Schema.Struct({
      includedInRate: Schema.optionalKey(
        Schema.Array(TaxOrFeeSchema)
          .check(Schema.isMinLength(0))
          .annotate({
            description:
              'Taxes and fees that are included in the `retailRate.total` price paid at the time of booking.',
          }),
      ),
      payAtHotel: Schema.optionalKey(
        Schema.Array(TaxOrFeeSchema)
          .check(Schema.isMinLength(0))
          .annotate({
            description:
              'Taxes and fees that need to be payed at the hotel (often upon arrival or departure). This frequently happens for fees that only need to be collected based on certain conditions (e.g. a guest coming from abroad or being older than a certain age).',
          }),
      ),
    }).annotate({
      description:
        'Breakdown of taxes (e.g. VAT, city tax) and fees (e.g. cleaning or resort fees).',
    }),
    total: MoneySchema,
  }).annotate({
    description:
      "The public retail rate you should quote and charge your guest. You're not allowed to quote or charge an amount lower than this if your website or app is publicly accessible.",
  }),
  roomsSellable: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Amount of rooms which can be sold for this occupancy level and room type at this rate price.',
    }),
  ),
  sellerCommissionPercentage: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({
    description:
      'The commission percentage you as a seller will earn from this booking, based on `retailRate.total`.',
    jsonSchemaExamples: [9.5],
  }),
  sellerToImpalaPayment: Schema.optionalKey(
    MoneySchema.annotate({
      description:
        "This is the amount payable to the hotel, which Impala will collect from you on the hotel's behalf. The Impala fee will be requested in addition to this, and also documented in a VAT invoice.",
    }),
  ),
  start: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ jsonSchemaExamples: ['2021-11-20'] }),
}).annotate({
  description:
    'Information on the price of the room, other components of the room (such as breakfast, lunch or a welcome drink) and the cancellation policies that apply.',
})

export type Rate = Schema.Schema.Type<typeof RateSchema>

export const RoomTypeSchema = Schema.Struct({
  amenities: Schema.Array(AmenitySchema),
  description: Schema.String.annotate({
    description: 'Description',
    jsonSchemaExamples: ['Modern room with plenty of natural light and modern furniture.'],
  }),
  images: Schema.Array(ImageSchema).annotate({ description: 'Lists photos of this room type' }),
  maxOccupancy: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Maximum number of adults that can occupy the room.',
    jsonSchemaExamples: [4],
  }),
  name: Schema.String.annotate({ description: 'Name', jsonSchemaExamples: ['Standard Room'] }),
  rates: Schema.optionalKey(
    Schema.Array(RateSchema).annotate({
      description:
        'Bookable rates for this room type and the start and end dates of your availability search.',
    }),
  ),
  roomTypeId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the room type within the Impala platform.',
    jsonSchemaExamples: ['d5b192ce-c45f-46da-abf5-3880b429b7cc'],
  }),
}).annotate({ description: 'Bookable category of bookable rooms within a hotel' })

export type RoomType = Schema.Schema.Type<typeof RoomTypeSchema>

export const HotelFullDetailSchema = Schema.Struct({
  address: AddressSchema,
  amenities: Schema.Array(AmenitySchema),
  checkIn: TimeRangeSchema,
  checkOut: TimeRangeSchema,
  contractable: Schema.Boolean.annotate({
    description: 'This determines if you can negotiate directly with the hotel. ',
    jsonSchemaExamples: [true],
  }),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "Date and time (in UTC and ISO 8601 format) when the hotel's stable content (i.e. all the details of the hotel excluding its rates) was created.",
      jsonSchemaExamples: ['2020-01-01T10:36:25.267Z'],
    }),
  ),
  currency: Schema.String.annotate({
    description: 'The standard currency code used by the hotel.',
    jsonSchemaExamples: ['USD'],
  }),
  description: Schema.optionalKey(
    Schema.Struct({
      short: Schema.optionalKey(
        Schema.String.annotate({
          description: "A short description that helps highlight what's special about this hotel.",
          jsonSchemaExamples: [
            "Don't expect anything fancy. This fictional example hotel has the bare minimum content, rate availability and features you can expect from any hotel on the Impala platform (https://impala.travel). It contains minimum photography at the minimum resolution, only the fields that you can expect to see on every hotel on the platform, and only one room type and rate. Testing with this hotel means your app works well in the rare cases where a hotel has only minimum content available.",
          ],
        }),
      ),
    }),
  ),
  emails: Schema.Array(Schema.String),
  externalUrls: Schema.Array(ExternalUrlSchema),
  hotelId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier for this hotel within the Impala platform.',
    jsonSchemaExamples: ['60a06628-2c71-44bf-9685-efbd2df4179e'],
  }),
  images: Schema.Array(ImageSchema).annotate({
    description:
      'Photos of the hotel, sorted in the recommended display order (e.g. for photo galleries) starting with the recommended hero image.',
  }),
  location: LocationSchema,
  name: Schema.String.annotate({
    description: 'Name of the hotel.',
    jsonSchemaExamples: ['Impala Minimalist Palace'],
  }),
  phoneNumbers: Schema.Array(Schema.String).annotate({
    description: "The hotel's phone number(s)",
  }),
  roomCount: Schema.Number.annotate({
    description: 'The number of rooms at the hotel.',
    jsonSchemaExamples: [30],
  }),
  roomTypes: Schema.Array(RoomTypeSchema).annotate({
    description: 'List of room types available at this hotel.',
  }),
  starRating: Schema.NullOr(Schema.Number).annotate({
    description: 'The star rating (or star-equivalent rating)',
    jsonSchemaExamples: [2.5],
  }),
  termsAndConditions: Schema.String.annotate({
    description:
      'Rules and terms that apply to this hotel and have to be shown to your guest before the make their booking.',
    jsonSchemaExamples: ['Please note that passport details will be collected at check-in.'],
  }),
  timezone: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timezone the hotel is in - e.g AST',
      jsonSchemaExamples: ['ATC'],
    }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "Date and time (in UTC and ISO 8601 format) when the hotel's stable content (i.e. all the details of the hotel excluding its rates)  was last updated.",
      jsonSchemaExamples: ['2020-11-27T10:46:35.569Z'],
    }),
  ),
  websiteUrl: Schema.NullOr(Schema.String).annotate({
    description: "The URL to the hotel's website.",
  }),
}).annotate({
  description: 'Full details on a hotel, including its room types and available rates',
})

export type HotelFullDetail = Schema.Schema.Type<typeof HotelFullDetailSchema>

export const PaginationSchema = Schema.Struct({
  count: Schema.Number.annotate({
    description: 'The number of items returned on this page.',
    jsonSchemaExamples: [10],
  }),
  next: Schema.NullOr(Schema.String).annotate({
    description:
      'The absolute URL pointing to the next page. Will be null if there are no next pages.',
    jsonSchemaExamples: ['/v1/sample?size=20&offset=120'],
  }),
  prev: Schema.NullOr(Schema.String).annotate({
    description:
      'The absolute URL pointing to the previous page. Will be null if there are no previous pages.',
    jsonSchemaExamples: ['/v1/sample?size=20&offset=80'],
  }),
  total: Schema.Number.annotate({
    description: 'The total number of items that exist for your query across all pages.',
    jsonSchemaExamples: [1500],
  }),
}).annotate({ description: 'Information that helps paginate through lists of resources.' })

export type Pagination = Schema.Schema.Type<typeof PaginationSchema>

export const RateAdjustmentSchema = Schema.Struct({
  adjustmentId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier of this rate adjustment.',
    }),
  ),
  amount: Schema.Number.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(100),
  ).annotate({
    description: 'The percentage discount between 0 and 100.',
    jsonSchemaExamples: [5],
  }),
  conditions: Schema.Array(AdjustmentConditionLengthOfStayRuleSchema)
    .check(Schema.isMinLength(1), Schema.isUnique())
    .annotate({ description: 'A list of conditions for the adjustment to apply.' }),
  type: Schema.Literal('PERCENTAGE').annotate({ description: 'The adjustment type.' }),
})

export type RateAdjustment = Schema.Schema.Type<typeof RateAdjustmentSchema>

export const RatePlanRestrictionsSchema = Schema.Struct({
  lengthOfStay: Schema.Struct({
    max: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'The maximum number of nights (inclusive) a guest can stay to be eligible for this rate plan.',
      }),
    ),
    min: Schema.Number.annotate({
      description:
        'The minimum number of nights (inclusive) a guest has to stay to be eligible for this rate plan.',
    }),
  }).annotate({
    description: 'Determines the length of stay in nights for which this rate plan can be booked.',
  }),
}).annotate({ description: 'Restrictions that apply to this rate plan.' })

export type RatePlanRestrictions = Schema.Schema.Type<typeof RatePlanRestrictionsSchema>

export const RatePlanRateSchema = Schema.Struct({
  adults: Schema.Number.check(Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'The number of adults in the room for which this price applies.',
  }),
  retailRate: MoneySchema,
  roomsSellable: Schema.Number.annotate({
    description:
      'Amount of room which can be sold for this occupancy level and room type at this rate price.',
  }),
})

export type RatePlanRate = Schema.Schema.Type<typeof RatePlanRateSchema>

export const RatesPerDateSchema = Schema.Struct({
  closed: Schema.Boolean.annotate({
    description: 'Determines whether the rate is available for a stay including this date.',
  }),
  closedToArrival: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines whether the rate is available if the arrival falls on this date.',
    }),
  ),
  closedToDeparture: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines whether the rate is available if the departure falls on this date.',
    }),
  ),
  date: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: '' }),
  rates: Schema.Array(RatePlanRateSchema)
    .check(Schema.isUnique())
    .annotate({ description: 'Rate prices for each occupancy the room can accommodate.' }),
  staythrough: Schema.optionalKey(
    Schema.Struct({
      min: Schema.Number.annotate({ description: 'Expressed in minimum value.' }),
    }).annotate({
      description:
        'The minimum number of nights (inclusive) that the guest has to book which include the date to be eligible for this rate.',
    }),
  ),
})

export type RatesPerDate = Schema.Schema.Type<typeof RatesPerDateSchema>

export const RatePlanRoomTypeSchema = Schema.Struct({
  dates: Schema.Array(RatesPerDateSchema)
    .check(Schema.isMinLength(1), Schema.isUnique())
    .annotate({
      description: 'A list of future dates and their rate prices for this rate plan and room type.',
    }),
  maxOccupancy: Schema.Number.check(Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'Number of adults that the room can accommodate.',
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Formatted room type name.', jsonSchemaExamples: ['Junior Suite'] }),
  roomTypeId: Schema.String.check(
    Schema.isUUID(),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Unique identifier of this room type.' }),
})

export type RatePlanRoomType = Schema.Schema.Type<typeof RatePlanRoomTypeSchema>

export const RatePlanSchema = Schema.Struct({
  adjustments: Schema.optionalKey(
    Schema.Array(RateAdjustmentSchema)
      .check(Schema.isUnique())
      .annotate({ description: 'A list of adjustments that could apply to this rate.' }),
  ),
  components: Schema.optionalKey(Schema.Array(RateComponentSchema)),
  conditions: ConditionsSchema,
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description: 'Human-readable summary describing this rate plan.',
    jsonSchemaExamples: ['NON_REFUNDABLE,DINNER'],
  }),
  hotelId: Schema.String.check(
    Schema.isUUID(),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description: 'The unique identifier of the hotel this rate plan is available for.',
  }),
  ratePlanId: Schema.Number.annotate({ description: 'The integer identifier of this rate plan.' }),
  restrictions: RatePlanRestrictionsSchema,
  roomTypes: Schema.Array(RatePlanRoomTypeSchema)
    .check(Schema.isMinLength(1), Schema.isUnique())
    .annotate({ description: 'A list of room types this rate plan is bookable for.' }),
}).annotate({
  description:
    'Rate plan encapsulates rates given a set of internal conditions like cancellation policy or meal plan.',
})

export type RatePlan = Schema.Schema.Type<typeof RatePlanSchema>

export const UpdateBookingVersionAtTimestampSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description: 'The timestamp of when the booking was last updated',
  jsonSchemaExamples: ['2020-12-20T11:01:30.745Z'],
  writeOnly: true,
})

export type UpdateBookingVersionAtTimestamp = Schema.Schema.Type<
  typeof UpdateBookingVersionAtTimestampSchema
>

export const UpdateBookingContactRequestSchema = Schema.Struct({
  bookingContact: PersonInfoSchema,
  updateBookingVersionAtTimestamp: UpdateBookingVersionAtTimestampSchema,
}).annotate({ description: 'Request body for update contact booking' })

export type UpdateBookingContactRequest = Schema.Schema.Type<
  typeof UpdateBookingContactRequestSchema
>

export const UpdateBookingRequestSchema = (() => {
  const M0 = BookingRequestSchema
  const M1 = Schema.Struct({
    updateBookingVersionAtTimestamp: UpdateBookingVersionAtTimestampSchema,
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: '' })

export type UpdateBookingRequest = Schema.Schema.Type<typeof UpdateBookingRequestSchema>

export const UpdateBookingRequestWithRatePlansSchema = (() => {
  const M0 = BookingRequestWithRatePlansSchema
  const M1 = Schema.Struct({
    updateBookingVersionAtTimestamp: UpdateBookingVersionAtTimestampSchema,
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type UpdateBookingRequestWithRatePlans = Schema.Schema.Type<
  typeof UpdateBookingRequestWithRatePlansSchema
>

export const ValidationResultSchema = Schema.Struct({
  code: Schema.String.annotate({
    description: 'Error code intended for logging and debugging.',
    jsonSchemaExamples: ['ANY_REQUIRED'],
  }),
  field: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the field that has failed to validate. Intended to aid developers in finding and fixing implementation mistakes.',
      jsonSchemaExamples: ['start'],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'Error message in English intended to aid developers in finding and solving implementation mistakes. Do not display to your guests as it **might contain sensitive implementation information**.',
    jsonSchemaExamples: ['"start" is required'],
  }),
}).annotate({ description: 'Describes the validation that failed.' })

export type ValidationResult = Schema.Schema.Type<typeof ValidationResultSchema>

export const ValidationErrorSchema = (() => {
  const M0 = GenericErrorSchema
  const M1 = Schema.Struct({
    validations: Schema.optionalKey(Schema.Array(ValidationResultSchema)),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ValidationError = Schema.Schema.Type<typeof ValidationErrorSchema>

export const BookingIdParamParamsSchema = Schema.String
export const DealRequestIdParamParamsSchema = Schema.String

export const APIKeyAuthenticationSecurityScheme = {
  in: 'header',
  name: 'x-api-key',
  type: 'apiKey',
}
export const PaymentAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const NotFoundResponseResponse = {
  content: {
    'application/json': {
      examples: { 'Not Found': { $ref: '#/components/examples/hotelNotFoundResponseExample' } },
      schema: GenericErrorSchema,
    },
  },
  description: 'Not Found',
}
export const RatePlanOKResponseResponse = {
  content: { 'application/json': { schema: RatePlanSchema } },
  description: '',
}
export const RatePlansBadRequestResponseResponse = {
  content: {
    'application/json': {
      examples: {
        'Validation error': {
          summary: 'Bad request',
          value: {
            code: 'VALIDATION_ERROR',
            message:
              '"start" must be in YYYY-MM-DD format. "foo" is not allowed. "lorem" missing required peer "ipsum"',
            validations: [
              {
                code: 'DATE_FORMAT',
                message: '"start" must be in YYYY-MM-DD format',
                property: 'start',
              },
              {
                code: 'OBJECT_WITH',
                message: '"lorem" missing required peer "ipsum"',
                property: 'lorem',
              },
            ],
          },
        },
      },
      schema: ValidationErrorSchema,
    },
  },
  description:
    "Your request wasn't formatted correctly and therefore couldn't be processed. This most frequently happens when query parameters or request body values are missing, incorrectly formatted or added where they don't exist (e.g. due to typos). We're including a list of `validations` to point out where things are going wrong and should be fixed.",
}
export const RatePlansOKResponseResponse = {
  content: {
    'application/json': {
      examples: {
        'List all rate plans': { $ref: '#/components/examples/RatePlansResponseExample' },
      },
      schema: Schema.Struct({
        data: Schema.Array(RatePlanSchema).check(Schema.isUnique()),
        pagination: PaginationSchema,
      }).annotate({ description: '' }),
    },
  },
  description: '',
}

export const BookingCreatedExampleExample = {
  value: {
    bookedRooms: [
      {
        adults: 1,
        notes: { fromGuest: 'Please add an extra bed to this room', fromSeller: '' },
        rate: {
          cancellationPolicies: [
            {
              end: '2020-12-17 23:59:59.999',
              fee: {
                count: 100,
                price: { amount: 9500, currency: { code: 'EUR' } },
                type: 'PERCENTAGE',
              },
              formatted: 'Non-refundable after October 19, 2021 00:00',
              start: '2020-12-15 23:59:59.999',
            },
          ],
          components: [{ formatted: 'Breakfast', includedInRate: true, type: 'BREAKFAST' }],
          end: '2021-11-23',
          hotelAgreement: null,
          maxOccupancy: 2,
          rateId: 'i8fIZ277SPDq4UohuxAft5Sr29UhMvyc0VypRxLiRFLoTk0XHmEbgSQ',
          retailRate: {
            taxesAndFees: { includedInRate: [], payAtHotel: [] },
            total: { amount: 9500, currency: { code: 'EUR' } },
          },
          sellerCommissionPercentage: 9.5,
          start: '2021-11-20',
        },
        roomType: { name: 'Penthouse Suite', roomTypeId: 'd5b192ce-c45f-46da-abf5-3880b429b7cc' },
        sellerToImpalaPayment: { amount: 9500, currency: { code: 'EUR' } },
      },
    ],
    bookingId: 'IM-0199-00000103',
    cancellation: {
      fee: { count: 100, price: { amount: 9500, currency: { code: 'EUR' } }, type: 'PERCENTAGE' },
    },
    contact: {
      contactId: '3c8aa2ff-5e5e-4f23-bcfc-9036ba818a84',
      email: 'jocelin.carreon.crespo@example.com',
      firstName: 'Jocelín',
      lastName: 'Carreón Sample',
    },
    createdAt: '2020-10-20T12:38:22Z',
    end: '2020-10-24',
    hotel: {
      address: {
        city: 'Impalaland',
        country: 'GBR',
        countryName: 'United Kingdom',
        line1: '12 Sample Avenue',
        line2: 'string',
        postalCode: '12345',
        region: 'string',
      },
      hotelId: '60a06628-2c71-44bf-9685-efbd2df4179e',
      href: '/v1/hotels/60a06628-2c71-44bf-9685-efbd2df4179e',
      images: [
        {
          altText: 'A photo of an object',
          height: 4000,
          url: 'https://cdn.impala.travel/ckhlsuxbb000b3b666rr9ussq.jpg',
          width: 4000,
        },
      ],
      location: { latitude: 58.386186, longitude: -9.952549 },
      name: 'Impala Minimalist Palace',
      starRating: 2.5,
    },
    hotelConfirmationCode: '04M3995',
    notes: { fromGuest: 'I am travelling with my family', fromSeller: '' },
    paymentBearerToken: null,
    start: '2020-10-21',
    status: 'ACCEPTED',
    updatedAt: '2020-10-22T20:12:33Z',
  },
}
export const BookingCreatedExampleWithPaymentBearerTokenExample = {
  value: {
    bookedRooms: [
      {
        adults: 1,
        notes: { fromGuest: 'Please add an extra bed to this room', fromSeller: '' },
        rate: {
          cancellationPolicies: [
            {
              end: '2020-12-17 23:59:59.999',
              fee: {
                count: 100,
                price: { amount: 9500, currency: { code: 'EUR' } },
                type: 'PERCENTAGE',
              },
              formatted: 'Non-refundable after October 19, 2021 00:00',
              start: '2020-12-15 23:59:59.999',
            },
          ],
          components: [{ formatted: 'Breakfast', includedInRate: true, type: 'BREAKFAST' }],
          end: '2021-11-23',
          hotelAgreement: null,
          maxOccupancy: 2,
          rateId: 'i8fIZ277SPDq4UohuxAft5Sr29UhMvyc0VypRxLiRFLoTk0XHmEbgSQ',
          retailRate: {
            taxesAndFees: { includedInRate: [], payAtHotel: [] },
            total: { amount: 9500, currency: { code: 'EUR' } },
          },
          sellerCommissionPercentage: 9.5,
          start: '2021-11-20',
        },
        roomType: { name: 'Penthouse Suite', roomTypeId: 'd5b192ce-c45f-46da-abf5-3880b429b7cc' },
        sellerToImpalaPayment: { amount: 9500, currency: { code: 'EUR' } },
      },
    ],
    bookingId: 'IM-0199-00000103',
    cancellation: {
      fee: { count: 100, price: { amount: 9500, currency: { code: 'EUR' } }, type: 'PERCENTAGE' },
    },
    contact: {
      contactId: '3c8aa2ff-5e5e-4f23-bcfc-9036ba818a84',
      email: 'jocelin.carreon.crespo@example.com',
      firstName: 'Jocelín',
      lastName: 'Carreón Sample',
    },
    createdAt: '2020-10-20T12:38:22Z',
    end: '2020-10-24',
    hotel: {
      address: {
        city: 'Impalaland',
        country: 'GBR',
        countryName: 'United Kingdom',
        line1: '12 Sample Avenue',
        line2: 'string',
        postalCode: '12345',
        region: 'string',
      },
      hotelId: '60a06628-2c71-44bf-9685-efbd2df4179e',
      href: '/v1/hotels/60a06628-2c71-44bf-9685-efbd2df4179e',
      images: [
        {
          altText: 'A photo of an object',
          height: 4000,
          url: 'https://cdn.impala.travel/ckhlsuxbb000b3b666rr9ussq.jpg',
          width: 4000,
        },
      ],
      location: { latitude: 58.386186, longitude: -9.952549 },
      name: 'Impala Minimalist Palace',
      starRating: 2.5,
    },
    hotelConfirmationCode: '04M3995',
    notes: { fromGuest: 'I am travelling with my family', fromSeller: '' },
    paymentBearerToken: 'xxxxx.yyyyy.zzzzz',
    start: '2020-10-21',
    status: 'ACCEPTED',
    updatedAt: '2020-10-22T20:12:33Z',
  },
}
export const BookingRequestWithRatePlansExampleExample = {
  value: {
    bookingContact: {
      email: 'jocelin.carreon.crespo@example.com',
      firstName: 'Jocelín',
      lastName: 'Carreón Sample',
    },
    end: '2019-08-24',
    notes: { fromGuest: 'I am travelling with my family', fromSeller: '' },
    rooms: [
      {
        adults: 2,
        notes: { fromGuest: 'Late check in.', fromSeller: '' },
        price: { amount: 10000, currency: { code: 'EUR' } },
        ratePlanId: 1,
        roomTypeId: 'f8a87c56-6e89-4086-9a4b-b43616688904',
      },
    ],
    start: '2019-08-24',
  },
}
export const BookingUpdateRequestWithRatePlansExampleExample = {
  value: {
    bookingContact: {
      email: 'jocelin.carreon.crespo@example.com',
      firstName: 'Jocelín',
      lastName: 'Carreón Sample',
    },
    end: '2019-08-24',
    rooms: [
      {
        adults: 2,
        notes: { fromGuest: 'Late check in.', fromSeller: '' },
        price: { amount: 10000, currency: { code: 'EUR' } },
        ratePlanId: 1,
        roomTypeId: 'f8a87c56-6e89-4086-9a4b-b43616688904',
      },
    ],
    start: '2019-08-24',
    updateBookingVersionAtTimestamp: '2023-12-20T11:01:30.745Z',
  },
}
export const CancelledBookingExample = {
  value: {
    bookedRooms: [
      {
        adults: 1,
        cancellationPolicies: [
          {
            end: '2020-12-17 23:59:59.999',
            fee: {
              count: 100,
              price: { amount: 9500, currency: { code: 'EUR' } },
              type: 'PERCENTAGE',
            },
            formatted: 'Non-refundable after October 19, 2021 00:00',
            start: '2020-12-15 23:59:59.999',
          },
        ],
        notes: { fromGuest: 'Please add an extra bed to this room', fromSeller: '' },
        rate: {
          cancellationPolicies: [
            {
              end: '2020-12-17 23:59:59.999',
              fee: {
                count: 100,
                price: { amount: 9500, currency: { code: 'EUR' } },
                type: 'PERCENTAGE',
              },
              formatted: 'Non-refundable after October 19, 2021 00:00',
              start: '2020-12-15 23:59:59.999',
            },
          ],
          components: [{ formatted: 'Breakfast', includedInRate: true, type: 'BREAKFAST' }],
          end: '2021-11-23',
          hotelAgreement: null,
          maxOccupancy: 2,
          rateId: 'i8fIZ277SPDq4UohuxAft5Sr29UhMvyc0VypRxLiRFLoTk0XHmEbgSQ',
          retailRate: {
            taxesAndFees: {
              includedInRate: [
                {
                  category: 'VAT',
                  charge: { amount: 9500, currency: { code: 'EUR' } },
                  formatted: '10% VAT',
                },
              ],
              payAtHotel: [
                {
                  category: 'VAT',
                  charge: { amount: 9500, currency: { code: 'EUR' } },
                  formatted: '10% VAT',
                },
              ],
            },
            total: { amount: 9500, currency: { code: 'EUR' } },
          },
          sellerCommissionPercentage: 9.5,
          start: '2021-11-20',
        },
        roomType: { name: 'Penthouse Suite', roomTypeId: 'd5b192ce-c45f-46da-abf5-3880b429b7cc' },
        sellerToImpalaPayment: { amount: 9500, currency: { code: 'EUR' } },
      },
    ],
    bookingId: 'IM-0199-00000103',
    cancellation: {
      fee: { count: 100, price: { amount: 9500, currency: { code: 'EUR' } }, type: 'PERCENTAGE' },
    },
    contact: {
      contactId: '3c8aa2ff-5e5e-4f23-bcfc-9036ba818a84',
      email: 'jocelin.carreon.crespo@example.com',
      firstName: 'Jocelín',
      lastName: 'Carreón Sample',
    },
    createdAt: '2020-10-20T12:38:22Z',
    end: '2020-10-24',
    hotel: {
      address: {
        city: 'Impalaland',
        country: 'GBR',
        countryName: 'United Kingdom',
        line1: '12 Sample Avenue',
        line2: 'string',
        postalCode: '12345',
        region: 'string',
      },
      hotelId: '60a06628-2c71-44bf-9685-efbd2df4179e',
      href: '/v1/hotels/60a06628-2c71-44bf-9685-efbd2df4179e',
      images: [
        {
          altText: 'A photo of an object',
          height: 4000,
          url: 'https://cdn.impala.travel/ckhlsuxbb000b3b666rr9ussq.jpg',
          width: 4000,
        },
      ],
      location: { latitude: 58.386186, longitude: -9.952549 },
      name: 'Impala Minimalist Palace',
      starRating: 2.5,
    },
    hotelConfirmationCode: '04M3995',
    notes: { fromGuest: 'I am travelling with my family', fromSeller: '' },
    start: '2020-10-21',
    status: 'CANCELLED',
    updatedAt: '2020-10-22T20:12:33Z',
  },
}
export const ExampleHotelExample = {
  value: {
    address: {
      city: 'Impalaland',
      country: 'GBR',
      countryName: 'United Kingdom of Great Britain and Northern Ireland',
      line1: '456 Impala Street',
      line2: null,
      postalCode: '0987-654',
      region: 'Impalaland Beach',
    },
    amenities: [
      { code: 5, formatted: 'Air conditioning' },
      { code: 7, formatted: 'ATM/Cash machine' },
      { code: 8, formatted: 'Baby sitting' },
      { code: 9, formatted: 'BBQ/Picnic area' },
      { code: 14, formatted: 'Business library' },
      { code: 16, formatted: 'Casino' },
      { code: 22, formatted: 'Concierge desk' },
    ],
    checkIn: { from: '15:00' },
    checkOut: { to: '12:00' },
    contractable: true,
    createdAt: '2020-12-18T13:29:22.865Z',
    currency: 'GBP',
    description: {
      short:
        'This fictional example hotel allows you to experience all the content, rates and features the Impala platform (https://impala.travel) has to offer. Testing with this hotel allows you to experience the full breadth of functionality and rate options hotels might offer on Impala – and to ensure your app displays everything correctly.',
    },
    emails: ['mail@impala-all-avaialable-resort.hotel'],
    externalUrls: [
      { name: 'BOOKING.COM', url: 'https://www.booking.com/hotel/im/impala' },
      { name: 'HOTELS.COM', url: 'https://uk.hotels.com/imp123456/' },
    ],
    hotelId: '0e25533a-2db2-4894-9db1-4c1ff92d798c',
    images: [
      {
        altText: null,
        height: 1536,
        isHeroImage: true,
        url: 'https://cdn.impala.travel/properties/ckiuattho00013e6ar0tiilgt.jpg',
        width: 2884,
      },
      {
        altText: null,
        height: 2461,
        isHeroImage: false,
        url: 'https://cdn.impala.travel/properties/ckiuavcvm00023e6aordygdiy.jpg',
        width: 3072,
      },
      {
        altText: null,
        height: 3640,
        isHeroImage: false,
        url: 'https://cdn.impala.travel/properties/ckiuavvr100033e6ajep6w5dl.jpg',
        width: 2912,
      },
      {
        altText: null,
        height: 2848,
        isHeroImage: false,
        url: 'https://cdn.impala.travel/properties/ckiuawdeo00043e6ajyqc70nm.jpg',
        width: 4288,
      },
      {
        altText: null,
        height: 3072,
        isHeroImage: false,
        url: 'https://cdn.impala.travel/properties/ckiuawt9y00053e6a76l0qgqe.jpg',
        width: 4608,
      },
    ],
    location: { latitude: 58.386186, longitude: -9.952549 },
    name: 'Impala All-Inclusive Always Available Resort (Example Hotel)',
    phoneNumbers: ['+48789789789'],
    roomCount: 200,
    roomTypes: [
      {
        amenities: [
          { code: 11, formatted: 'Bathroom amenities (free toiletries)' },
          { code: 15, formatted: 'Bath or Shower' },
          { code: 28, formatted: 'Desk' },
          { code: 50, formatted: 'Hairdryer' },
          { code: 69, formatted: 'Minibar' },
          { code: 85, formatted: 'Private bathroom' },
          { code: 123, formatted: 'Wireless internet connection' },
          { code: 144, formatted: 'Soundproofed room' },
          { code: 210, formatted: 'Satellite television' },
          { code: 228, formatted: 'Slippers' },
        ],
        description:
          'This is a fictional example room type that you can use to test all the features you might encounter on any hotel available on the Impala platform on the Impala platform (https://impala.travel). Testing with this room type means your app or site will be able to handle any values that you might find on Impala.',
        images: [
          {
            altText: null,
            height: 3255,
            url: 'https://cdn.impala.travel/area-types/ckiub6h8c00093e6ag7kufw24.jpg',
            width: 4890,
          },
        ],
        maxOccupancy: 1,
        name: 'Single Room',
        rates: [
          {
            cancellationPolicies: [
              {
                fee: {
                  count: 100,
                  price: { amount: 10500, currency: { code: 'EUR' } },
                  type: 'PERCENTAGE',
                },
                formatted: 'Non-refundable after March 11, 2021 00:23',
                start: '2021-03-11 00:23:35.718',
              },
            ],
            components: [],
            end: '2021-07-02',
            hotelAgreement: null,
            maxOccupancy: 1,
            notes: { fromGuest: '', fromSeller: '' },
            rateId: 'b0e2ec0fa2ae1b3697f467393558a69a:474f39c17490c46b4e622da1bffbd5c1',
            ratePlanId: 7,
            retailRate: {
              taxesAndFees: { includedInRate: [], payAtHotel: [] },
              total: { amount: 10500, currency: { code: 'EUR' } },
            },
            sellerCommissionPercentage: 10,
            start: '2021-07-01',
          },
          {
            cancellationPolicies: [
              {
                end: '2021-06-28 23:59:59.999',
                fee: { price: { amount: 0, currency: { code: 'EUR' } }, type: 'NONE' },
                formatted: 'Fully refundable until June 28, 2021 23:59',
                start: '2021-03-11 00:23:35.718',
              },
              {
                fee: {
                  count: 100,
                  price: { amount: 12600, currency: { code: 'EUR' } },
                  type: 'PERCENTAGE',
                },
                formatted: 'Non-refundable after June 29, 2021 00:00',
                start: '2021-06-29 00:00:00.000',
              },
            ],
            components: [],
            end: '2021-07-02',
            hotelAgreement: null,
            maxOccupancy: 1,
            rateId: '17b005e4c35575b654171d4589191b5d:bd277330e925805cad8686093554efe5',
            retailRate: {
              taxesAndFees: { includedInRate: [], payAtHotel: [] },
              total: { amount: 12600, currency: { code: 'EUR' } },
            },
            sellerCommissionPercentage: 10,
            start: '2021-07-01',
          },
          {
            cancellationPolicies: [
              {
                fee: {
                  count: 100,
                  price: { amount: 9975, currency: { code: 'EUR' } },
                  type: 'PERCENTAGE',
                },
                formatted: 'Non-refundable after March 11, 2021 00:23',
                start: '2021-03-11 00:23:35.718',
              },
            ],
            components: [],
            end: '2021-07-02',
            hotelAgreement: null,
            maxOccupancy: 1,
            rateId: '058e478777fe3b4248670c6d6be3722c:06bbe6754161b5991e02e51849c6ae83',
            retailRate: {
              deal: { conditions: [], dealId: 'D3', discount: { count: 5, type: 'PERCENTAGE' } },
              taxesAndFees: { includedInRate: [], payAtHotel: [] },
              total: { amount: 9975, currency: { code: 'EUR' } },
            },
            sellerCommissionPercentage: 15,
            start: '2021-07-01',
          },
          {
            cancellationPolicies: [
              {
                end: '2021-06-28 23:59:59.999',
                fee: { price: { amount: 0, currency: { code: 'EUR' } }, type: 'NONE' },
                formatted: 'Fully refundable until June 28, 2021 23:59',
                start: '2021-03-11 00:23:35.718',
              },
              {
                fee: {
                  count: 100,
                  price: { amount: 11970, currency: { code: 'EUR' } },
                  type: 'PERCENTAGE',
                },
                formatted: 'Non-refundable after June 29, 2021 00:00',
                start: '2021-06-29 00:00:00.000',
              },
            ],
            components: [],
            end: '2021-07-02',
            hotelAgreement: null,
            maxOccupancy: 1,
            rateId: '38143de2077774891c4f136d86ce817a:7fa93ac18e3851dec34dead83648148f',
            retailRate: {
              deal: { conditions: [], dealId: 'D3', discount: { count: 5, type: 'PERCENTAGE' } },
              taxesAndFees: { includedInRate: [], payAtHotel: [] },
              total: { amount: 11970, currency: { code: 'EUR' } },
            },
            sellerCommissionPercentage: 15,
            start: '2021-07-01',
          },
        ],
        roomTypeId: '7b4e914f-0551-4fdc-b349-db3c32c5afed',
      },
      {
        amenities: [
          { code: 228, formatted: 'Slippers' },
          { code: 144, formatted: 'Soundproofed room' },
          { code: 210, formatted: 'Satellite television' },
          { code: 11, formatted: 'Bathroom amenities (free toiletries)' },
          { code: 15, formatted: 'Bath or Shower' },
          { code: 28, formatted: 'Desk' },
          { code: 50, formatted: 'Hairdryer' },
          { code: 69, formatted: 'Minibar' },
          { code: 85, formatted: 'Private bathroom' },
          { code: 123, formatted: 'Wireless internet connection' },
        ],
        description:
          'This is a fictional example room type that you can use to test all the features you might encounter on any hotel available on the Impala platform on the Impala platform (https://impala.travel). Testing with this room type means your app or site will be able to handle any values that you might find on Impala.',
        images: [
          {
            altText: null,
            height: 3024,
            url: 'https://cdn.impala.travel/area-types/ckiub0igb00063e6am6q2b0w3.jpg',
            width: 4032,
          },
        ],
        maxOccupancy: 2,
        name: 'Junior Suite',
        rates: [
          {
            cancellationPolicies: [
              {
                end: '2021-06-28 23:59:59.999',
                fee: { price: { amount: 0, currency: { code: 'EUR' } }, type: 'NONE' },
                formatted: 'Fully refundable until June 28, 2021 23:59',
                start: '2021-03-11 00:23:35.719',
              },
              {
                fee: {
                  count: 100,
                  price: { amount: 31500, currency: { code: 'EUR' } },
                  type: 'PERCENTAGE',
                },
                formatted: 'Non-refundable after June 29, 2021 00:00',
                start: '2021-06-29 00:00:00.000',
              },
            ],
            components: [],
            end: '2021-07-02',
            hotelAgreement: null,
            maxOccupancy: 2,
            rateId: 'b815b95a5b6a847b7b0c09c1a9ea5827:77a228b50273fad2c224468c91739c3c',
            ratePlanId: 5,
            retailRate: {
              taxesAndFees: { includedInRate: [], payAtHotel: [] },
              total: { amount: 31500, currency: { code: 'EUR' } },
            },
            sellerCommissionPercentage: 10,
            start: '2021-07-01',
          },
          {
            cancellationPolicies: [
              {
                end: '2021-06-28 23:59:59.999',
                fee: { price: { amount: 0, currency: { code: 'EUR' } }, type: 'NONE' },
                formatted: 'Fully refundable until June 28, 2021 23:59',
                start: '2021-03-11 00:23:35.719',
              },
              {
                fee: {
                  count: 100,
                  price: { amount: 28875, currency: { code: 'EUR' } },
                  type: 'PERCENTAGE',
                },
                formatted: 'Non-refundable after June 29, 2021 00:00',
                start: '2021-06-29 00:00:00.000',
              },
            ],
            components: [],
            end: '2021-07-02',
            hotelAgreement: null,
            maxOccupancy: 1,
            rateId: 'bcd9e5f11c6e747374d63d635b6f2d07:f5d244b004c18e3fef40606f83b72e76',
            ratePlanId: 1,
            retailRate: {
              taxesAndFees: { includedInRate: [], payAtHotel: [] },
              total: { amount: 28875, currency: { code: 'EUR' } },
            },
            sellerCommissionPercentage: 10,
            start: '2021-07-01',
          },
          {
            cancellationPolicies: [
              {
                end: '2021-06-28 23:59:59.999',
                fee: { price: { amount: 0, currency: { code: 'EUR' } }, type: 'NONE' },
                formatted: 'Fully refundable until June 28, 2021 23:59',
                start: '2021-03-11 00:23:35.719',
              },
              {
                fee: {
                  count: 100,
                  price: { amount: 29925, currency: { code: 'EUR' } },
                  type: 'PERCENTAGE',
                },
                formatted: 'Non-refundable after June 29, 2021 00:00',
                start: '2021-06-29 00:00:00.000',
              },
            ],
            components: [],
            end: '2021-07-02',
            hotelAgreement: null,
            maxOccupancy: 2,
            rateId: 'e3d5af44011974bf705e792735778b44:88853f3b36a97a6adf8009d97102ad79',
            ratePlanId: 1,
            retailRate: {
              deal: { conditions: [], dealId: 'D3', discount: { count: 5, type: 'PERCENTAGE' } },
              taxesAndFees: { includedInRate: [], payAtHotel: [] },
              total: { amount: 29925, currency: { code: 'EUR' } },
            },
            sellerCommissionPercentage: 15,
            start: '2021-07-01',
          },
          {
            cancellationPolicies: [
              {
                end: '2021-06-28 23:59:59.999',
                fee: { price: { amount: 0, currency: { code: 'EUR' } }, type: 'NONE' },
                formatted: 'Fully refundable until June 28, 2021 23:59',
                start: '2021-03-11 00:23:35.719',
              },
              {
                fee: {
                  count: 100,
                  price: { amount: 27431, currency: { code: 'EUR' } },
                  type: 'PERCENTAGE',
                },
                formatted: 'Non-refundable after June 29, 2021 00:00',
                start: '2021-06-29 00:00:00.000',
              },
            ],
            components: [],
            end: '2021-07-02',
            hotelAgreement: null,
            maxOccupancy: 1,
            rateId: '5c0db8cb17c9e5316b2a62bda48f1dd4:39b27339fc838dfbfc48216e22a8ce44',
            ratePlanId: 1,
            retailRate: {
              deal: { conditions: [], dealId: 'D3', discount: { count: 5, type: 'PERCENTAGE' } },
              taxesAndFees: { includedInRate: [], payAtHotel: [] },
              total: { amount: 27431, currency: { code: 'EUR' } },
            },
            sellerCommissionPercentage: 15,
            start: '2021-07-01',
          },
        ],
        roomTypeId: '280b6f5a-c645-44c0-a63d-03f1d7bc3d55',
      },
      {
        amenities: [
          { code: 2, formatted: 'Air conditioning' },
          { code: 228, formatted: 'Slippers' },
          { code: 210, formatted: 'Satellite television' },
          { code: 144, formatted: 'Soundproofed room' },
          { code: 123, formatted: 'Wireless internet connection' },
          { code: 85, formatted: 'Private bathroom' },
          { code: 69, formatted: 'Minibar' },
          { code: 50, formatted: 'Hairdryer' },
          { code: 28, formatted: 'Desk' },
          { code: 15, formatted: 'Bath or Shower' },
          { code: 11, formatted: 'Bathroom amenities (free toiletries)' },
        ],
        description:
          'This is a fictional example room type that you can use to test all the features you might encounter on any hotel available on the Impala platform on the Impala platform (https://impala.travel). Testing with this room type means your app or site will be able to handle any values that you might find on Impala.',
        images: [
          {
            altText: null,
            height: 6000,
            url: 'https://cdn.impala.travel/area-types/ckiub4vym00083e6amqnt3a6u.jpg',
            width: 4000,
          },
        ],
        maxOccupancy: 2,
        name: 'Double Room',
        rates: [
          {
            cancellationPolicies: [
              {
                fee: {
                  count: 100,
                  price: { amount: 14700, currency: { code: 'EUR' } },
                  type: 'PERCENTAGE',
                },
                formatted: 'Non-refundable after March 11, 2021 00:23',
                start: '2021-03-11 00:23:35.719',
              },
            ],
            components: [],
            end: '2021-07-02',
            hotelAgreement: null,
            maxOccupancy: 2,
            rateId: '470a4b225742d213e9182a8ca650fe61:7b5f9d774a96e402438537b1e73fcfe5',
            ratePlanId: 1,
            retailRate: {
              taxesAndFees: { includedInRate: [], payAtHotel: [] },
              total: { amount: 14700, currency: { code: 'EUR' } },
            },
            sellerCommissionPercentage: 10,
            start: '2021-07-01',
          },
          {
            cancellationPolicies: [
              {
                end: '2021-06-28 23:59:59.999',
                fee: { price: { amount: 0, currency: { code: 'EUR' } }, type: 'NONE' },
                formatted: 'Fully refundable until June 28, 2021 23:59',
                start: '2021-03-11 00:23:35.719',
              },
              {
                fee: {
                  count: 100,
                  price: { amount: 15750, currency: { code: 'EUR' } },
                  type: 'PERCENTAGE',
                },
                formatted: 'Non-refundable after June 29, 2021 00:00',
                start: '2021-06-29 00:00:00.000',
              },
            ],
            components: [],
            end: '2021-07-02',
            hotelAgreement: null,
            maxOccupancy: 1,
            rateId: '19ba73ba97cda6d3febfe533acc25ba1:338e5ff8073767a23fdf0edc4cec1892',
            ratePlanId: 3,
            retailRate: {
              taxesAndFees: { includedInRate: [], payAtHotel: [] },
              total: { amount: 15750, currency: { code: 'EUR' } },
            },
            sellerCommissionPercentage: 10,
            start: '2021-07-01',
          },
          {
            cancellationPolicies: [
              {
                end: '2021-06-28 23:59:59.999',
                fee: { price: { amount: 0, currency: { code: 'EUR' } }, type: 'NONE' },
                formatted: 'Fully refundable until June 28, 2021 23:59',
                start: '2021-03-11 00:23:35.719',
              },
              {
                fee: {
                  count: 100,
                  price: { amount: 16800, currency: { code: 'EUR' } },
                  type: 'PERCENTAGE',
                },
                formatted: 'Non-refundable after June 29, 2021 00:00',
                start: '2021-06-29 00:00:00.000',
              },
            ],
            components: [],
            end: '2021-07-02',
            hotelAgreement: null,
            maxOccupancy: 2,
            rateId: 'e7df0bcb2d335124b609ad188b1c364d:7bee69f1eafb714cadcbd90bd06cf66d',
            ratePlanId: 5,
            retailRate: {
              taxesAndFees: { includedInRate: [], payAtHotel: [] },
              total: { amount: 16800, currency: { code: 'EUR' } },
            },
            sellerCommissionPercentage: 10,
            start: '2021-07-01',
          },
          {
            cancellationPolicies: [
              {
                fee: {
                  count: 100,
                  price: { amount: 13650, currency: { code: 'EUR' } },
                  type: 'PERCENTAGE',
                },
                formatted: 'Non-refundable after March 11, 2021 00:23',
                start: '2021-03-11 00:23:35.719',
              },
            ],
            components: [],
            end: '2021-07-02',
            hotelAgreement: null,
            maxOccupancy: 1,
            rateId: '2463f0474c058652951adbefd3bc8ff2:f2873919bedce820524ded4e2947e9b5',
            ratePlanId: 6,
            retailRate: {
              taxesAndFees: { includedInRate: [], payAtHotel: [] },
              total: { amount: 13650, currency: { code: 'EUR' } },
            },
            sellerCommissionPercentage: 10,
            start: '2021-07-01',
          },
          {
            cancellationPolicies: [
              {
                fee: {
                  count: 100,
                  price: { amount: 13965, currency: { code: 'EUR' } },
                  type: 'PERCENTAGE',
                },
                formatted: 'Non-refundable after March 11, 2021 00:23',
                start: '2021-03-11 00:23:35.719',
              },
            ],
            components: [],
            end: '2021-07-02',
            hotelAgreement: null,
            maxOccupancy: 2,
            rateId: '022166b0c439dc27b83a96be5e561d97:fc7b648edf136c63b7114a2d13bfc02d',
            ratePlanId: 7,
            retailRate: {
              deal: { conditions: [], dealId: 'D3', discount: { count: 5, type: 'PERCENTAGE' } },
              taxesAndFees: { includedInRate: [], payAtHotel: [] },
              total: { amount: 13965, currency: { code: 'EUR' } },
            },
            sellerCommissionPercentage: 15,
            start: '2021-07-01',
          },
          {
            cancellationPolicies: [
              {
                end: '2021-06-28 23:59:59.999',
                fee: { price: { amount: 0, currency: { code: 'EUR' } }, type: 'NONE' },
                formatted: 'Fully refundable until June 28, 2021 23:59',
                start: '2021-03-11 00:23:35.720',
              },
              {
                fee: {
                  count: 100,
                  price: { amount: 14962, currency: { code: 'EUR' } },
                  type: 'PERCENTAGE',
                },
                formatted: 'Non-refundable after June 29, 2021 00:00',
                start: '2021-06-29 00:00:00.000',
              },
            ],
            components: [],
            end: '2021-07-02',
            hotelAgreement: null,
            maxOccupancy: 1,
            rateId: '35a9baa5068ba59163e930b14af4949b:bf061e368daac6ac9d57172d91f01f1b',
            ratePlanId: 1,
            retailRate: {
              deal: { conditions: [], dealId: 'D3', discount: { count: 5, type: 'PERCENTAGE' } },
              taxesAndFees: { includedInRate: [], payAtHotel: [] },
              total: { amount: 14962, currency: { code: 'EUR' } },
            },
            sellerCommissionPercentage: 15,
            start: '2021-07-01',
          },
          {
            cancellationPolicies: [
              {
                end: '2021-06-28 23:59:59.999',
                fee: { price: { amount: 0, currency: { code: 'EUR' } }, type: 'NONE' },
                formatted: 'Fully refundable until June 28, 2021 23:59',
                start: '2021-03-11 00:23:35.720',
              },
              {
                fee: {
                  count: 100,
                  price: { amount: 15960, currency: { code: 'EUR' } },
                  type: 'PERCENTAGE',
                },
                formatted: 'Non-refundable after June 29, 2021 00:00',
                start: '2021-06-29 00:00:00.000',
              },
            ],
            components: [],
            end: '2021-07-02',
            hotelAgreement: null,
            maxOccupancy: 2,
            rateId: 'caf9b66563911b0e1525debcd9cf0ada:6fa29977e8403d97cfca5f6dcd6da6eb',
            ratePlanId: 3,
            retailRate: {
              deal: { conditions: [], dealId: 'D3', discount: { count: 5, type: 'PERCENTAGE' } },
              taxesAndFees: { includedInRate: [], payAtHotel: [] },
              total: { amount: 15960, currency: { code: 'EUR' } },
            },
            sellerCommissionPercentage: 15,
            start: '2021-07-01',
          },
          {
            cancellationPolicies: [
              {
                fee: {
                  count: 100,
                  price: { amount: 12967, currency: { code: 'EUR' } },
                  type: 'PERCENTAGE',
                },
                formatted: 'Non-refundable after March 11, 2021 00:23',
                start: '2021-03-11 00:23:35.720',
              },
            ],
            components: [],
            end: '2021-07-02',
            hotelAgreement: null,
            maxOccupancy: 1,
            rateId: '891394f48e8ab2f406f4a9087c840768:933a218d184e74c5a67a59a649f4285f',
            ratePlanId: 3,
            retailRate: {
              deal: { conditions: [], dealId: 'D3', discount: { count: 5, type: 'PERCENTAGE' } },
              taxesAndFees: { includedInRate: [], payAtHotel: [] },
              total: { amount: 12967, currency: { code: 'EUR' } },
            },
            sellerCommissionPercentage: 15,
            start: '2021-07-01',
          },
        ],
        roomTypeId: '8cb8ce9e-221a-4220-a358-35b6852fb359',
      },
      {
        amenities: [
          { code: 228, formatted: 'Slippers' },
          { code: 144, formatted: 'Soundproofed room' },
          { code: 123, formatted: 'Wireless internet connection' },
          { code: 85, formatted: 'Private bathroom' },
          { code: 69, formatted: 'Minibar' },
          { code: 50, formatted: 'Hairdryer' },
          { code: 28, formatted: 'Desk' },
          { code: 15, formatted: 'Bath or Shower' },
          { code: 11, formatted: 'Bathroom amenities (free toiletries)' },
        ],
        description:
          'This is a fictional example room type that you can use to test all the features you might encounter on any hotel available on the Impala platform on the Impala platform (https://impala.travel). Testing with this room type means your app or site will be able to handle any values that you might find on Impala.',
        images: [
          {
            altText: null,
            height: 4480,
            url: 'https://cdn.impala.travel/area-types/ckiub3dw100073e6alkifv3ok.jpg',
            width: 6720,
          },
        ],
        maxOccupancy: 4,
        name: 'Presidential Suite',
        rates: [
          {
            cancellationPolicies: [
              {
                end: '2021-06-28 23:59:59.999',
                fee: { price: { amount: 0, currency: { code: 'EUR' } }, type: 'NONE' },
                formatted: 'Fully refundable until June 28, 2021 23:59',
                start: '2021-03-11 00:23:35.720',
              },
              {
                fee: {
                  count: 100,
                  price: { amount: 47250, currency: { code: 'EUR' } },
                  type: 'PERCENTAGE',
                },
                formatted: 'Non-refundable after June 29, 2021 00:00',
                start: '2021-06-29 00:00:00.000',
              },
            ],
            components: [],
            end: '2021-07-02',
            hotelAgreement: null,
            maxOccupancy: 2,
            rateId: '42efaad56d0f614f5cc65e0c5c30669f:1866b6b4e0b2ca054a68ee58565fc6e9',
            ratePlanId: 1,
            retailRate: {
              taxesAndFees: { includedInRate: [], payAtHotel: [] },
              total: { amount: 47250, currency: { code: 'EUR' } },
            },
            sellerCommissionPercentage: 10,
            start: '2021-07-01',
          },
          {
            cancellationPolicies: [
              {
                fee: {
                  count: 100,
                  price: { amount: 42000, currency: { code: 'EUR' } },
                  type: 'PERCENTAGE',
                },
                formatted: 'Non-refundable after March 11, 2021 00:23',
                start: '2021-03-11 00:23:35.720',
              },
            ],
            components: [],
            end: '2021-07-02',
            hotelAgreement: null,
            maxOccupancy: 2,
            rateId: '2fb14f477f41541d5598b61aab21f1b4:afc6e4cfb689d05fd17e9780be16af9d',
            ratePlanId: 2,
            retailRate: {
              taxesAndFees: { includedInRate: [], payAtHotel: [] },
              total: { amount: 42000, currency: { code: 'EUR' } },
            },
            sellerCommissionPercentage: 10,
            start: '2021-07-01',
          },
          {
            cancellationPolicies: [
              {
                end: '2021-06-28 23:59:59.999',
                fee: { price: { amount: 0, currency: { code: 'EUR' } }, type: 'NONE' },
                formatted: 'Fully refundable until June 28, 2021 23:59',
                start: '2021-03-11 00:23:35.720',
              },
              {
                fee: {
                  count: 100,
                  price: { amount: 44625, currency: { code: 'EUR' } },
                  type: 'PERCENTAGE',
                },
                formatted: 'Non-refundable after June 29, 2021 00:00',
                start: '2021-06-29 00:00:00.000',
              },
            ],
            components: [],
            end: '2021-07-02',
            hotelAgreement: null,
            maxOccupancy: 1,
            rateId: '896624e8d1733cf9f533d58080b0f217:f77b2b8805413ec948c3f609eb241c33',
            ratePlanId: 3,
            retailRate: {
              taxesAndFees: { includedInRate: [], payAtHotel: [] },
              total: { amount: 44625, currency: { code: 'EUR' } },
            },
            sellerCommissionPercentage: 10,
            start: '2021-07-01',
          },
          {
            cancellationPolicies: [
              {
                fee: {
                  count: 100,
                  price: { amount: 39900, currency: { code: 'EUR' } },
                  type: 'PERCENTAGE',
                },
                formatted: 'Non-refundable after March 11, 2021 00:23',
                start: '2021-03-11 00:23:35.720',
              },
            ],
            components: [],
            end: '2021-07-02',
            hotelAgreement: null,
            maxOccupancy: 1,
            rateId: '0fc4232f1726473c3f12c99849262e84:3fca5c554e779783c73a5ea293da831f',
            ratePlanId: 7,
            retailRate: {
              taxesAndFees: { includedInRate: [], payAtHotel: [] },
              total: { amount: 39900, currency: { code: 'EUR' } },
            },
            sellerCommissionPercentage: 10,
            start: '2021-07-01',
          },
          {
            cancellationPolicies: [
              {
                end: '2021-06-28 23:59:59.999',
                fee: { price: { amount: 0, currency: { code: 'EUR' } }, type: 'NONE' },
                formatted: 'Fully refundable until June 28, 2021 23:59',
                start: '2021-03-11 00:23:35.720',
              },
              {
                fee: {
                  count: 100,
                  price: { amount: 44887, currency: { code: 'EUR' } },
                  type: 'PERCENTAGE',
                },
                formatted: 'Non-refundable after June 29, 2021 00:00',
                start: '2021-06-29 00:00:00.000',
              },
            ],
            components: [],
            end: '2021-07-02',
            hotelAgreement: null,
            maxOccupancy: 2,
            rateId: '1471020e7f634138b7088a081e45231a:15006e156c471ef4a22d38fee7f84c68',
            ratePlanId: 8,
            retailRate: {
              deal: { conditions: [], dealId: 'D3', discount: { count: 5, type: 'PERCENTAGE' } },
              taxesAndFees: { includedInRate: [], payAtHotel: [] },
              total: { amount: 44887, currency: { code: 'EUR' } },
            },
            sellerCommissionPercentage: 15,
            start: '2021-07-01',
          },
          {
            cancellationPolicies: [
              {
                fee: {
                  count: 100,
                  price: { amount: 39900, currency: { code: 'EUR' } },
                  type: 'PERCENTAGE',
                },
                formatted: 'Non-refundable after March 11, 2021 00:23',
                start: '2021-03-11 00:23:35.720',
              },
            ],
            components: [],
            end: '2021-07-02',
            hotelAgreement: null,
            maxOccupancy: 2,
            rateId: '23888f2637881fed0fb1253d2ebeace6:a844bb82cab7f71f0514a7d458dfec99',
            ratePlanId: 22,
            retailRate: {
              deal: { conditions: [], dealId: 'D3', discount: { count: 5, type: 'PERCENTAGE' } },
              taxesAndFees: { includedInRate: [], payAtHotel: [] },
              total: { amount: 39900, currency: { code: 'EUR' } },
            },
            sellerCommissionPercentage: 15,
            start: '2021-07-01',
          },
          {
            cancellationPolicies: [
              {
                end: '2021-06-28 23:59:59.999',
                fee: { price: { amount: 0, currency: { code: 'EUR' } }, type: 'NONE' },
                formatted: 'Fully refundable until June 28, 2021 23:59',
                start: '2021-03-11 00:23:35.720',
              },
              {
                fee: {
                  count: 100,
                  price: { amount: 42393, currency: { code: 'EUR' } },
                  type: 'PERCENTAGE',
                },
                formatted: 'Non-refundable after June 29, 2021 00:00',
                start: '2021-06-29 00:00:00.000',
              },
            ],
            components: [],
            end: '2021-07-02',
            hotelAgreement: null,
            maxOccupancy: 1,
            rateId: 'bacf1877347d8936da6ea4b9609f2e06:3b8938ba186b5788dae45a868d1a5228',
            ratePlanId: 19,
            retailRate: {
              deal: { conditions: [], dealId: 'D3', discount: { count: 5, type: 'PERCENTAGE' } },
              taxesAndFees: { includedInRate: [], payAtHotel: [] },
              total: { amount: 42393, currency: { code: 'EUR' } },
            },
            sellerCommissionPercentage: 15,
            start: '2021-07-01',
          },
          {
            cancellationPolicies: [
              {
                fee: {
                  count: 100,
                  price: { amount: 37905, currency: { code: 'EUR' } },
                  type: 'PERCENTAGE',
                },
                formatted: 'Non-refundable after March 11, 2021 00:23',
                start: '2021-03-11 00:23:35.720',
              },
            ],
            components: [],
            end: '2021-07-02',
            hotelAgreement: null,
            maxOccupancy: 1,
            rateId: '7f1f053b76157a70e19cade3e38fd763:8f82c19071c9f4d12f5bdf92e181c140',
            ratePlanId: 7,
            retailRate: {
              taxesAndFees: { includedInRate: [], payAtHotel: [] },
              total: { amount: 37905, currency: { code: 'EUR' } },
            },
            sellerCommissionPercentage: 15,
            start: '2021-07-01',
          },
        ],
        roomTypeId: '1bd16eed-e10f-47f6-8f28-67c40deb4f3b',
      },
    ],
    starRating: 5,
    termsAndConditions: '',
    updatedAt: '2021-02-17T09:07:41.615Z',
    websiteUrl: 'https://impala-all-avaialable-resort.hotel/',
  },
}
export const ExampleHotelsExample = {
  value: {
    data: [
      {
        address: {
          city: 'Impalaland',
          country: 'GBR',
          countryName: 'United Kingdom of Great Britain and Northern Ireland',
          line1: '456 Impala Street',
          line2: null,
          postalCode: '0987-654',
          region: 'Impalaland Beach',
        },
        amenities: [
          { code: 5, formatted: 'Air conditioning' },
          { code: 7, formatted: 'ATM/Cash machine' },
          { code: 8, formatted: 'Baby sitting' },
          { code: 9, formatted: 'BBQ/Picnic area' },
          { code: 14, formatted: 'Business library' },
          { code: 16, formatted: 'Casino' },
          { code: 22, formatted: 'Concierge desk' },
        ],
        checkIn: { from: '15:00' },
        checkOut: { to: '12:00' },
        contractable: true,
        createdAt: '2020-12-18T13:29:22.865Z',
        currency: 'GBP',
        description: {
          short:
            'This fictional example hotel allows you to experience all the content, rates and features the Impala platform (https://impala.travel) has to offer. Testing with this hotel allows you to experience the full breadth of functionality and rate options hotels might offer on Impala – and to ensure your app displays everything correctly.',
        },
        emails: ['mail@impala-all-avaialable-resort.hotel'],
        externalUrls: [
          { name: 'BOOKING.COM', url: 'https://www.booking.com/hotel/im/impala' },
          { name: 'HOTELS.COM', url: 'https://uk.hotels.com/imp123456/' },
        ],
        hotelId: '0e25533a-2db2-4894-9db1-4c1ff92d798c',
        images: [
          {
            altText: null,
            height: 1536,
            isHeroImage: true,
            url: 'https://cdn.impala.travel/properties/ckiuattho00013e6ar0tiilgt.jpg',
            width: 2884,
          },
          {
            altText: null,
            height: 2461,
            isHeroImage: false,
            url: 'https://cdn.impala.travel/properties/ckiuavcvm00023e6aordygdiy.jpg',
            width: 3072,
          },
          {
            altText: null,
            height: 3640,
            isHeroImage: false,
            url: 'https://cdn.impala.travel/properties/ckiuavvr100033e6ajep6w5dl.jpg',
            width: 2912,
          },
          {
            altText: null,
            height: 2848,
            isHeroImage: false,
            url: 'https://cdn.impala.travel/properties/ckiuawdeo00043e6ajyqc70nm.jpg',
            width: 4288,
          },
          {
            altText: null,
            height: 3072,
            isHeroImage: false,
            url: 'https://cdn.impala.travel/properties/ckiuawt9y00053e6a76l0qgqe.jpg',
            width: 4608,
          },
        ],
        location: { latitude: 58.386186, longitude: -9.952549 },
        name: 'Impala All-Inclusive Always Available Resort (Example Hotel)',
        phoneNumbers: ['+48789789789'],
        roomCount: 200,
        roomTypes: [
          {
            amenities: [
              { code: 11, formatted: 'Bathroom amenities (free toiletries)' },
              { code: 15, formatted: 'Bath or Shower' },
              { code: 28, formatted: 'Desk' },
              { code: 50, formatted: 'Hairdryer' },
              { code: 69, formatted: 'Minibar' },
              { code: 85, formatted: 'Private bathroom' },
              { code: 123, formatted: 'Wireless internet connection' },
              { code: 144, formatted: 'Soundproofed room' },
              { code: 210, formatted: 'Satellite television' },
              { code: 228, formatted: 'Slippers' },
            ],
            description:
              'This is a fictional example room type that you can use to test all the features you might encounter on any hotel available on the Impala platform on the Impala platform (https://impala.travel). Testing with this room type means your app or site will be able to handle any values that you might find on Impala.',
            images: [
              {
                altText: null,
                height: 3255,
                url: 'https://cdn.impala.travel/area-types/ckiub6h8c00093e6ag7kufw24.jpg',
                width: 4890,
              },
            ],
            maxOccupancy: 1,
            name: 'Single Room',
            rates: [
              {
                cancellationPolicies: [
                  {
                    fee: {
                      count: 100,
                      price: { amount: 10500, currency: { code: 'EUR' } },
                      type: 'PERCENTAGE',
                    },
                    formatted: 'Non-refundable after March 11, 2021 00:23',
                    start: '2021-03-11 00:23:35.718',
                  },
                ],
                components: [],
                end: '2021-07-02',
                hotelAgreement: null,
                maxOccupancy: 1,
                rateId: 'b0e2ec0fa2ae1b3697f467393558a69a:474f39c17490c46b4e622da1bffbd5c1',
                ratePlanId: 1,
                retailRate: {
                  taxesAndFees: { includedInRate: [], payAtHotel: [] },
                  total: { amount: 10500, currency: { code: 'EUR' } },
                },
                sellerCommissionPercentage: 10,
                start: '2021-07-01',
              },
              {
                cancellationPolicies: [
                  {
                    end: '2021-06-28 23:59:59.999',
                    fee: { price: { amount: 0, currency: { code: 'EUR' } }, type: 'NONE' },
                    formatted: 'Fully refundable until June 28, 2021 23:59',
                    start: '2021-03-11 00:23:35.718',
                  },
                  {
                    fee: {
                      count: 100,
                      price: { amount: 12600, currency: { code: 'EUR' } },
                      type: 'PERCENTAGE',
                    },
                    formatted: 'Non-refundable after June 29, 2021 00:00',
                    start: '2021-06-29 00:00:00.000',
                  },
                ],
                components: [],
                end: '2021-07-02',
                hotelAgreement: null,
                maxOccupancy: 1,
                rateId: '17b005e4c35575b654171d4589191b5d:bd277330e925805cad8686093554efe5',
                ratePlanId: 2,
                retailRate: {
                  taxesAndFees: { includedInRate: [], payAtHotel: [] },
                  total: { amount: 12600, currency: { code: 'EUR' } },
                },
                sellerCommissionPercentage: 10,
                start: '2021-07-01',
              },
              {
                cancellationPolicies: [
                  {
                    fee: {
                      count: 100,
                      price: { amount: 9975, currency: { code: 'EUR' } },
                      type: 'PERCENTAGE',
                    },
                    formatted: 'Non-refundable after March 11, 2021 00:23',
                    start: '2021-03-11 00:23:35.718',
                  },
                ],
                components: [],
                end: '2021-07-02',
                hotelAgreement: null,
                maxOccupancy: 1,
                rateId: '058e478777fe3b4248670c6d6be3722c:06bbe6754161b5991e02e51849c6ae83',
                ratePlanId: 3,
                retailRate: {
                  deal: {
                    conditions: [],
                    dealId: 'D3',
                    discount: { count: 5, type: 'PERCENTAGE' },
                  },
                  taxesAndFees: { includedInRate: [], payAtHotel: [] },
                  total: { amount: 9975, currency: { code: 'EUR' } },
                },
                sellerCommissionPercentage: 15,
                start: '2021-07-01',
              },
              {
                cancellationPolicies: [
                  {
                    end: '2021-06-28 23:59:59.999',
                    fee: { price: { amount: 0, currency: { code: 'EUR' } }, type: 'NONE' },
                    formatted: 'Fully refundable until June 28, 2021 23:59',
                    start: '2021-03-11 00:23:35.718',
                  },
                  {
                    fee: {
                      count: 100,
                      price: { amount: 11970, currency: { code: 'EUR' } },
                      type: 'PERCENTAGE',
                    },
                    formatted: 'Non-refundable after June 29, 2021 00:00',
                    start: '2021-06-29 00:00:00.000',
                  },
                ],
                components: [],
                end: '2021-07-02',
                hotelAgreement: null,
                maxOccupancy: 1,
                rateId: '38143de2077774891c4f136d86ce817a:7fa93ac18e3851dec34dead83648148f',
                ratePlanId: 4,
                retailRate: {
                  deal: {
                    conditions: [],
                    dealId: 'D3',
                    discount: { count: 5, type: 'PERCENTAGE' },
                  },
                  taxesAndFees: { includedInRate: [], payAtHotel: [] },
                  total: { amount: 11970, currency: { code: 'EUR' } },
                },
                sellerCommissionPercentage: 15,
                start: '2021-07-01',
              },
            ],
            roomTypeId: '7b4e914f-0551-4fdc-b349-db3c32c5afed',
          },
          {
            amenities: [
              { code: 228, formatted: 'Slippers' },
              { code: 144, formatted: 'Soundproofed room' },
              { code: 210, formatted: 'Satellite television' },
              { code: 11, formatted: 'Bathroom amenities (free toiletries)' },
              { code: 15, formatted: 'Bath or Shower' },
              { code: 28, formatted: 'Desk' },
              { code: 50, formatted: 'Hairdryer' },
              { code: 69, formatted: 'Minibar' },
              { code: 85, formatted: 'Private bathroom' },
              { code: 123, formatted: 'Wireless internet connection' },
            ],
            description:
              'This is a fictional example room type that you can use to test all the features you might encounter on any hotel available on the Impala platform on the Impala platform (https://impala.travel). Testing with this room type means your app or site will be able to handle any values that you might find on Impala.',
            images: [
              {
                altText: null,
                height: 3024,
                url: 'https://cdn.impala.travel/area-types/ckiub0igb00063e6am6q2b0w3.jpg',
                width: 4032,
              },
            ],
            maxOccupancy: 2,
            name: 'Junior Suite',
            rates: [
              {
                cancellationPolicies: [
                  {
                    end: '2021-06-28 23:59:59.999',
                    fee: { price: { amount: 0, currency: { code: 'EUR' } }, type: 'NONE' },
                    formatted: 'Fully refundable until June 28, 2021 23:59',
                    start: '2021-03-11 00:23:35.719',
                  },
                  {
                    fee: {
                      count: 100,
                      price: { amount: 31500, currency: { code: 'EUR' } },
                      type: 'PERCENTAGE',
                    },
                    formatted: 'Non-refundable after June 29, 2021 00:00',
                    start: '2021-06-29 00:00:00.000',
                  },
                ],
                components: [],
                end: '2021-07-02',
                hotelAgreement: null,
                maxOccupancy: 2,
                rateId: 'b815b95a5b6a847b7b0c09c1a9ea5827:77a228b50273fad2c224468c91739c3c',
                ratePlanId: 1,
                retailRate: {
                  taxesAndFees: { includedInRate: [], payAtHotel: [] },
                  total: { amount: 31500, currency: { code: 'EUR' } },
                },
                sellerCommissionPercentage: 10,
                start: '2021-07-01',
              },
              {
                cancellationPolicies: [
                  {
                    end: '2021-06-28 23:59:59.999',
                    fee: { price: { amount: 0, currency: { code: 'EUR' } }, type: 'NONE' },
                    formatted: 'Fully refundable until June 28, 2021 23:59',
                    start: '2021-03-11 00:23:35.719',
                  },
                  {
                    fee: {
                      count: 100,
                      price: { amount: 28875, currency: { code: 'EUR' } },
                      type: 'PERCENTAGE',
                    },
                    formatted: 'Non-refundable after June 29, 2021 00:00',
                    start: '2021-06-29 00:00:00.000',
                  },
                ],
                components: [],
                end: '2021-07-02',
                hotelAgreement: null,
                maxOccupancy: 1,
                rateId: 'bcd9e5f11c6e747374d63d635b6f2d07:f5d244b004c18e3fef40606f83b72e76',
                ratePlanId: 22,
                retailRate: {
                  taxesAndFees: { includedInRate: [], payAtHotel: [] },
                  total: { amount: 28875, currency: { code: 'EUR' } },
                },
                sellerCommissionPercentage: 10,
                start: '2021-07-01',
              },
              {
                cancellationPolicies: [
                  {
                    end: '2021-06-28 23:59:59.999',
                    fee: { price: { amount: 0, currency: { code: 'EUR' } }, type: 'NONE' },
                    formatted: 'Fully refundable until June 28, 2021 23:59',
                    start: '2021-03-11 00:23:35.719',
                  },
                  {
                    fee: {
                      count: 100,
                      price: { amount: 29925, currency: { code: 'EUR' } },
                      type: 'PERCENTAGE',
                    },
                    formatted: 'Non-refundable after June 29, 2021 00:00',
                    start: '2021-06-29 00:00:00.000',
                  },
                ],
                components: [],
                end: '2021-07-02',
                hotelAgreement: null,
                maxOccupancy: 2,
                rateId: 'e3d5af44011974bf705e792735778b44:88853f3b36a97a6adf8009d97102ad79',
                ratePlanId: 11,
                retailRate: {
                  deal: {
                    conditions: [],
                    dealId: 'D3',
                    discount: { count: 5, type: 'PERCENTAGE' },
                  },
                  taxesAndFees: { includedInRate: [], payAtHotel: [] },
                  total: { amount: 29925, currency: { code: 'EUR' } },
                },
                sellerCommissionPercentage: 15,
                start: '2021-07-01',
              },
              {
                cancellationPolicies: [
                  {
                    end: '2021-06-28 23:59:59.999',
                    fee: { price: { amount: 0, currency: { code: 'EUR' } }, type: 'NONE' },
                    formatted: 'Fully refundable until June 28, 2021 23:59',
                    start: '2021-03-11 00:23:35.719',
                  },
                  {
                    fee: {
                      count: 100,
                      price: { amount: 27431, currency: { code: 'EUR' } },
                      type: 'PERCENTAGE',
                    },
                    formatted: 'Non-refundable after June 29, 2021 00:00',
                    start: '2021-06-29 00:00:00.000',
                  },
                ],
                components: [],
                end: '2021-07-02',
                hotelAgreement: null,
                maxOccupancy: 1,
                rateId: '5c0db8cb17c9e5316b2a62bda48f1dd4:39b27339fc838dfbfc48216e22a8ce44',
                ratePlanId: 19,
                retailRate: {
                  deal: {
                    conditions: [],
                    dealId: 'D3',
                    discount: { count: 5, type: 'PERCENTAGE' },
                  },
                  taxesAndFees: { includedInRate: [], payAtHotel: [] },
                  total: { amount: 27431, currency: { code: 'EUR' } },
                },
                sellerCommissionPercentage: 15,
                start: '2021-07-01',
              },
            ],
            roomTypeId: '280b6f5a-c645-44c0-a63d-03f1d7bc3d55',
          },
          {
            amenities: [
              { code: 2, formatted: 'Air conditioning' },
              { code: 228, formatted: 'Slippers' },
              { code: 210, formatted: 'Satellite television' },
              { code: 144, formatted: 'Soundproofed room' },
              { code: 123, formatted: 'Wireless internet connection' },
              { code: 85, formatted: 'Private bathroom' },
              { code: 69, formatted: 'Minibar' },
              { code: 50, formatted: 'Hairdryer' },
              { code: 28, formatted: 'Desk' },
              { code: 15, formatted: 'Bath or Shower' },
              { code: 11, formatted: 'Bathroom amenities (free toiletries)' },
            ],
            description:
              'This is a fictional example room type that you can use to test all the features you might encounter on any hotel available on the Impala platform on the Impala platform (https://impala.travel). Testing with this room type means your app or site will be able to handle any values that you might find on Impala.',
            images: [
              {
                altText: null,
                height: 6000,
                url: 'https://cdn.impala.travel/area-types/ckiub4vym00083e6amqnt3a6u.jpg',
                width: 4000,
              },
            ],
            maxOccupancy: 2,
            name: 'Double Room',
            rates: [
              {
                cancellationPolicies: [
                  {
                    fee: {
                      count: 100,
                      price: { amount: 14700, currency: { code: 'EUR' } },
                      type: 'PERCENTAGE',
                    },
                    formatted: 'Non-refundable after March 11, 2021 00:23',
                    start: '2021-03-11 00:23:35.719',
                  },
                ],
                components: [],
                end: '2021-07-02',
                hotelAgreement: null,
                maxOccupancy: 2,
                rateId: '470a4b225742d213e9182a8ca650fe61:7b5f9d774a96e402438537b1e73fcfe5',
                ratePlanId: 1,
                retailRate: {
                  taxesAndFees: { includedInRate: [], payAtHotel: [] },
                  total: { amount: 14700, currency: { code: 'EUR' } },
                },
                sellerCommissionPercentage: 10,
                start: '2021-07-01',
              },
              {
                cancellationPolicies: [
                  {
                    end: '2021-06-28 23:59:59.999',
                    fee: { price: { amount: 0, currency: { code: 'EUR' } }, type: 'NONE' },
                    formatted: 'Fully refundable until June 28, 2021 23:59',
                    start: '2021-03-11 00:23:35.719',
                  },
                  {
                    fee: {
                      count: 100,
                      price: { amount: 15750, currency: { code: 'EUR' } },
                      type: 'PERCENTAGE',
                    },
                    formatted: 'Non-refundable after June 29, 2021 00:00',
                    start: '2021-06-29 00:00:00.000',
                  },
                ],
                components: [],
                end: '2021-07-02',
                hotelAgreement: null,
                maxOccupancy: 1,
                rateId: '19ba73ba97cda6d3febfe533acc25ba1:338e5ff8073767a23fdf0edc4cec1892',
                ratePlanId: 2,
                retailRate: {
                  taxesAndFees: { includedInRate: [], payAtHotel: [] },
                  total: { amount: 15750, currency: { code: 'EUR' } },
                },
                sellerCommissionPercentage: 10,
                start: '2021-07-01',
              },
              {
                cancellationPolicies: [
                  {
                    end: '2021-06-28 23:59:59.999',
                    fee: { price: { amount: 0, currency: { code: 'EUR' } }, type: 'NONE' },
                    formatted: 'Fully refundable until June 28, 2021 23:59',
                    start: '2021-03-11 00:23:35.719',
                  },
                  {
                    fee: {
                      count: 100,
                      price: { amount: 16800, currency: { code: 'EUR' } },
                      type: 'PERCENTAGE',
                    },
                    formatted: 'Non-refundable after June 29, 2021 00:00',
                    start: '2021-06-29 00:00:00.000',
                  },
                ],
                components: [],
                end: '2021-07-02',
                hotelAgreement: null,
                maxOccupancy: 2,
                rateId: 'e7df0bcb2d335124b609ad188b1c364d:7bee69f1eafb714cadcbd90bd06cf66d',
                ratePlanId: 3,
                retailRate: {
                  taxesAndFees: { includedInRate: [], payAtHotel: [] },
                  total: { amount: 16800, currency: { code: 'EUR' } },
                },
                sellerCommissionPercentage: 10,
                start: '2021-07-01',
              },
              {
                cancellationPolicies: [
                  {
                    fee: {
                      count: 100,
                      price: { amount: 13650, currency: { code: 'EUR' } },
                      type: 'PERCENTAGE',
                    },
                    formatted: 'Non-refundable after March 11, 2021 00:23',
                    start: '2021-03-11 00:23:35.719',
                  },
                ],
                components: [],
                end: '2021-07-02',
                hotelAgreement: null,
                maxOccupancy: 1,
                rateId: '2463f0474c058652951adbefd3bc8ff2:f2873919bedce820524ded4e2947e9b5',
                ratePlanId: 22,
                retailRate: {
                  taxesAndFees: { includedInRate: [], payAtHotel: [] },
                  total: { amount: 13650, currency: { code: 'EUR' } },
                },
                sellerCommissionPercentage: 10,
                start: '2021-07-01',
              },
              {
                cancellationPolicies: [
                  {
                    fee: {
                      count: 100,
                      price: { amount: 13965, currency: { code: 'EUR' } },
                      type: 'PERCENTAGE',
                    },
                    formatted: 'Non-refundable after March 11, 2021 00:23',
                    start: '2021-03-11 00:23:35.719',
                  },
                ],
                components: [],
                end: '2021-07-02',
                hotelAgreement: null,
                maxOccupancy: 2,
                rateId: '022166b0c439dc27b83a96be5e561d97:fc7b648edf136c63b7114a2d13bfc02d',
                ratePlanId: 23,
                retailRate: {
                  deal: {
                    conditions: [],
                    dealId: 'D3',
                    discount: { count: 5, type: 'PERCENTAGE' },
                  },
                  taxesAndFees: { includedInRate: [], payAtHotel: [] },
                  total: { amount: 13965, currency: { code: 'EUR' } },
                },
                sellerCommissionPercentage: 15,
                start: '2021-07-01',
              },
              {
                cancellationPolicies: [
                  {
                    end: '2021-06-28 23:59:59.999',
                    fee: { price: { amount: 0, currency: { code: 'EUR' } }, type: 'NONE' },
                    formatted: 'Fully refundable until June 28, 2021 23:59',
                    start: '2021-03-11 00:23:35.720',
                  },
                  {
                    fee: {
                      count: 100,
                      price: { amount: 14962, currency: { code: 'EUR' } },
                      type: 'PERCENTAGE',
                    },
                    formatted: 'Non-refundable after June 29, 2021 00:00',
                    start: '2021-06-29 00:00:00.000',
                  },
                ],
                components: [],
                end: '2021-07-02',
                hotelAgreement: null,
                maxOccupancy: 1,
                rateId: '35a9baa5068ba59163e930b14af4949b:bf061e368daac6ac9d57172d91f01f1b',
                ratePlanId: 9,
                retailRate: {
                  deal: {
                    conditions: [],
                    dealId: 'D3',
                    discount: { count: 5, type: 'PERCENTAGE' },
                  },
                  taxesAndFees: { includedInRate: [], payAtHotel: [] },
                  total: { amount: 14962, currency: { code: 'EUR' } },
                },
                sellerCommissionPercentage: 15,
                start: '2021-07-01',
              },
              {
                cancellationPolicies: [
                  {
                    end: '2021-06-28 23:59:59.999',
                    fee: { price: { amount: 0, currency: { code: 'EUR' } }, type: 'NONE' },
                    formatted: 'Fully refundable until June 28, 2021 23:59',
                    start: '2021-03-11 00:23:35.720',
                  },
                  {
                    fee: {
                      count: 100,
                      price: { amount: 15960, currency: { code: 'EUR' } },
                      type: 'PERCENTAGE',
                    },
                    formatted: 'Non-refundable after June 29, 2021 00:00',
                    start: '2021-06-29 00:00:00.000',
                  },
                ],
                components: [],
                end: '2021-07-02',
                hotelAgreement: null,
                maxOccupancy: 2,
                rateId: 'caf9b66563911b0e1525debcd9cf0ada:6fa29977e8403d97cfca5f6dcd6da6eb',
                ratePlanId: 11,
                retailRate: {
                  deal: {
                    conditions: [],
                    dealId: 'D3',
                    discount: { count: 5, type: 'PERCENTAGE' },
                  },
                  taxesAndFees: { includedInRate: [], payAtHotel: [] },
                  total: { amount: 15960, currency: { code: 'EUR' } },
                },
                sellerCommissionPercentage: 15,
                start: '2021-07-01',
              },
              {
                cancellationPolicies: [
                  {
                    fee: {
                      count: 100,
                      price: { amount: 12967, currency: { code: 'EUR' } },
                      type: 'PERCENTAGE',
                    },
                    formatted: 'Non-refundable after March 11, 2021 00:23',
                    start: '2021-03-11 00:23:35.720',
                  },
                ],
                components: [],
                end: '2021-07-02',
                hotelAgreement: null,
                maxOccupancy: 1,
                rateId: '891394f48e8ab2f406f4a9087c840768:933a218d184e74c5a67a59a649f4285f',
                ratePlanId: 4,
                retailRate: {
                  deal: {
                    conditions: [],
                    dealId: 'D3',
                    discount: { count: 5, type: 'PERCENTAGE' },
                  },
                  taxesAndFees: { includedInRate: [], payAtHotel: [] },
                  total: { amount: 12967, currency: { code: 'EUR' } },
                },
                sellerCommissionPercentage: 15,
                start: '2021-07-01',
              },
            ],
            roomTypeId: '8cb8ce9e-221a-4220-a358-35b6852fb359',
          },
          {
            amenities: [
              { code: 228, formatted: 'Slippers' },
              { code: 144, formatted: 'Soundproofed room' },
              { code: 123, formatted: 'Wireless internet connection' },
              { code: 85, formatted: 'Private bathroom' },
              { code: 69, formatted: 'Minibar' },
              { code: 50, formatted: 'Hairdryer' },
              { code: 28, formatted: 'Desk' },
              { code: 15, formatted: 'Bath or Shower' },
              { code: 11, formatted: 'Bathroom amenities (free toiletries)' },
            ],
            description:
              'This is a fictional example room type that you can use to test all the features you might encounter on any hotel available on the Impala platform on the Impala platform (https://impala.travel). Testing with this room type means your app or site will be able to handle any values that you might find on Impala.',
            images: [
              {
                altText: null,
                height: 4480,
                url: 'https://cdn.impala.travel/area-types/ckiub3dw100073e6alkifv3ok.jpg',
                width: 6720,
              },
            ],
            maxOccupancy: 4,
            name: 'Presidential Suite',
            rates: [
              {
                cancellationPolicies: [
                  {
                    end: '2021-06-28 23:59:59.999',
                    fee: { price: { amount: 0, currency: { code: 'EUR' } }, type: 'NONE' },
                    formatted: 'Fully refundable until June 28, 2021 23:59',
                    start: '2021-03-11 00:23:35.720',
                  },
                  {
                    fee: {
                      count: 100,
                      price: { amount: 47250, currency: { code: 'EUR' } },
                      type: 'PERCENTAGE',
                    },
                    formatted: 'Non-refundable after June 29, 2021 00:00',
                    start: '2021-06-29 00:00:00.000',
                  },
                ],
                components: [],
                end: '2021-07-02',
                hotelAgreement: null,
                maxOccupancy: 2,
                rateId: '42efaad56d0f614f5cc65e0c5c30669f:1866b6b4e0b2ca054a68ee58565fc6e9',
                ratePlanId: 3,
                retailRate: {
                  taxesAndFees: { includedInRate: [], payAtHotel: [] },
                  total: { amount: 47250, currency: { code: 'EUR' } },
                },
                sellerCommissionPercentage: 10,
                start: '2021-07-01',
              },
              {
                cancellationPolicies: [
                  {
                    fee: {
                      count: 100,
                      price: { amount: 42000, currency: { code: 'EUR' } },
                      type: 'PERCENTAGE',
                    },
                    formatted: 'Non-refundable after March 11, 2021 00:23',
                    start: '2021-03-11 00:23:35.720',
                  },
                ],
                components: [],
                end: '2021-07-02',
                hotelAgreement: null,
                maxOccupancy: 2,
                rateId: '2fb14f477f41541d5598b61aab21f1b4:afc6e4cfb689d05fd17e9780be16af9d',
                ratePlanId: 2,
                retailRate: {
                  taxesAndFees: { includedInRate: [], payAtHotel: [] },
                  total: { amount: 42000, currency: { code: 'EUR' } },
                },
                sellerCommissionPercentage: 10,
                start: '2021-07-01',
              },
              {
                cancellationPolicies: [
                  {
                    end: '2021-06-28 23:59:59.999',
                    fee: { price: { amount: 0, currency: { code: 'EUR' } }, type: 'NONE' },
                    formatted: 'Fully refundable until June 28, 2021 23:59',
                    start: '2021-03-11 00:23:35.720',
                  },
                  {
                    fee: {
                      count: 100,
                      price: { amount: 44625, currency: { code: 'EUR' } },
                      type: 'PERCENTAGE',
                    },
                    formatted: 'Non-refundable after June 29, 2021 00:00',
                    start: '2021-06-29 00:00:00.000',
                  },
                ],
                components: [],
                end: '2021-07-02',
                hotelAgreement: null,
                maxOccupancy: 1,
                rateId: '896624e8d1733cf9f533d58080b0f217:f77b2b8805413ec948c3f609eb241c33',
                ratePlanId: 4,
                retailRate: {
                  taxesAndFees: { includedInRate: [], payAtHotel: [] },
                  total: { amount: 44625, currency: { code: 'EUR' } },
                },
                sellerCommissionPercentage: 10,
                start: '2021-07-01',
              },
              {
                cancellationPolicies: [
                  {
                    fee: {
                      count: 100,
                      price: { amount: 39900, currency: { code: 'EUR' } },
                      type: 'PERCENTAGE',
                    },
                    formatted: 'Non-refundable after March 11, 2021 00:23',
                    start: '2021-03-11 00:23:35.720',
                  },
                ],
                components: [],
                end: '2021-07-02',
                hotelAgreement: null,
                maxOccupancy: 1,
                rateId: '0fc4232f1726473c3f12c99849262e84:3fca5c554e779783c73a5ea293da831f',
                ratePlanId: 5,
                retailRate: {
                  taxesAndFees: { includedInRate: [], payAtHotel: [] },
                  total: { amount: 39900, currency: { code: 'EUR' } },
                },
                sellerCommissionPercentage: 10,
                start: '2021-07-01',
              },
              {
                cancellationPolicies: [
                  {
                    end: '2021-06-28 23:59:59.999',
                    fee: { price: { amount: 0, currency: { code: 'EUR' } }, type: 'NONE' },
                    formatted: 'Fully refundable until June 28, 2021 23:59',
                    start: '2021-03-11 00:23:35.720',
                  },
                  {
                    fee: {
                      count: 100,
                      price: { amount: 44887, currency: { code: 'EUR' } },
                      type: 'PERCENTAGE',
                    },
                    formatted: 'Non-refundable after June 29, 2021 00:00',
                    start: '2021-06-29 00:00:00.000',
                  },
                ],
                components: [],
                end: '2021-07-02',
                hotelAgreement: null,
                maxOccupancy: 2,
                rateId: '1471020e7f634138b7088a081e45231a:15006e156c471ef4a22d38fee7f84c68',
                ratePlanId: 22,
                retailRate: {
                  deal: {
                    conditions: [],
                    dealId: 'D3',
                    discount: { count: 5, type: 'PERCENTAGE' },
                  },
                  taxesAndFees: { includedInRate: [], payAtHotel: [] },
                  total: { amount: 44887, currency: { code: 'EUR' } },
                },
                sellerCommissionPercentage: 15,
                start: '2021-07-01',
              },
              {
                cancellationPolicies: [
                  {
                    fee: {
                      count: 100,
                      price: { amount: 39900, currency: { code: 'EUR' } },
                      type: 'PERCENTAGE',
                    },
                    formatted: 'Non-refundable after March 11, 2021 00:23',
                    start: '2021-03-11 00:23:35.720',
                  },
                ],
                components: [],
                end: '2021-07-02',
                hotelAgreement: null,
                maxOccupancy: 2,
                rateId: '23888f2637881fed0fb1253d2ebeace6:a844bb82cab7f71f0514a7d458dfec99',
                ratePlanId: 7,
                retailRate: {
                  deal: {
                    conditions: [],
                    dealId: 'D3',
                    discount: { count: 5, type: 'PERCENTAGE' },
                  },
                  taxesAndFees: { includedInRate: [], payAtHotel: [] },
                  total: { amount: 39900, currency: { code: 'EUR' } },
                },
                sellerCommissionPercentage: 15,
                start: '2021-07-01',
              },
              {
                cancellationPolicies: [
                  {
                    end: '2021-06-28 23:59:59.999',
                    fee: { price: { amount: 0, currency: { code: 'EUR' } }, type: 'NONE' },
                    formatted: 'Fully refundable until June 28, 2021 23:59',
                    start: '2021-03-11 00:23:35.720',
                  },
                  {
                    fee: {
                      count: 100,
                      price: { amount: 42393, currency: { code: 'EUR' } },
                      type: 'PERCENTAGE',
                    },
                    formatted: 'Non-refundable after June 29, 2021 00:00',
                    start: '2021-06-29 00:00:00.000',
                  },
                ],
                components: [],
                end: '2021-07-02',
                hotelAgreement: null,
                maxOccupancy: 1,
                rateId: 'bacf1877347d8936da6ea4b9609f2e06:3b8938ba186b5788dae45a868d1a5228',
                ratePlanId: 9,
                retailRate: {
                  deal: {
                    conditions: [],
                    dealId: 'D3',
                    discount: { count: 5, type: 'PERCENTAGE' },
                  },
                  taxesAndFees: { includedInRate: [], payAtHotel: [] },
                  total: { amount: 42393, currency: { code: 'EUR' } },
                },
                sellerCommissionPercentage: 15,
                start: '2021-07-01',
              },
              {
                cancellationPolicies: [
                  {
                    fee: {
                      count: 100,
                      price: { amount: 37905, currency: { code: 'EUR' } },
                      type: 'PERCENTAGE',
                    },
                    formatted: 'Non-refundable after March 11, 2021 00:23',
                    start: '2021-03-11 00:23:35.720',
                  },
                ],
                components: [],
                end: '2021-07-02',
                hotelAgreement: null,
                maxOccupancy: 1,
                rateId: '7f1f053b76157a70e19cade3e38fd763:8f82c19071c9f4d12f5bdf92e181c140',
                ratePlanId: 8,
                retailRate: {
                  taxesAndFees: { includedInRate: [], payAtHotel: [] },
                  total: { amount: 37905, currency: { code: 'EUR' } },
                },
                sellerCommissionPercentage: 15,
                start: '2021-07-01',
              },
            ],
            roomTypeId: '1bd16eed-e10f-47f6-8f28-67c40deb4f3b',
          },
        ],
        starRating: 5,
        termsAndConditions: '',
        updatedAt: '2021-02-17T09:07:41.615Z',
        websiteUrl: 'https://impala-all-avaialable-resort.hotel/',
      },
    ],
  },
}
export const NoHotelsAvailableExample = {
  value: { data: [], pagination: { count: 0, next: null, prev: null, total: 0 } },
}
export const RatePlansResponseExampleExample = {
  value: {
    data: [
      {
        components: [
          { formatted: 'breakfast', includedInRate: true, type: 'BREAKFAST' },
          { formatted: 'lunch', includedInRate: false, type: 'LUNCH' },
          { formatted: 'dinner', includedInRate: false, type: 'DINNER' },
          { formatted: 'allInclusive', includedInRate: false, type: 'ALL_INCLUSIVE' },
        ],
        conditions: { cancellationDeadline: null, cancellationPolicy: 'NON_REFUNDABLE' },
        description: 'BREAKFAST,NON_REFUNDABLE',
        hotelId: '55b6ae0d-2de3-4ec4-b8b5-042a7003cd87',
        ratePlanId: 6,
        restrictions: { lengthOfStay: { min: 1 } },
        roomTypes: [
          {
            dates: [
              {
                closed: false,
                date: '2021-05-21',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-05-22',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-05-23',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-05-24',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-05-25',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-05-26',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-05-27',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-05-28',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-05-29',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-05-30',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-05-31',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-01',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-02',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-03',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-04',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-05',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-06',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-07',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-08',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-09',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-10',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-11',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-12',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-13',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-14',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-15',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-16',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-17',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-18',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-19',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-20',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-21',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-22',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-23',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-24',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-25',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-26',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-27',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-28',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-29',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-30',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-01',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-02',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-03',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-04',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-05',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-06',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-07',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-08',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-09',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-10',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-11',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-12',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-13',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-14',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-15',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-16',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-17',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-18',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-19',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-20',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-21',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-22',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-23',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-24',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-25',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-26',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-27',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-28',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-29',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-30',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-31',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-01',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-02',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-03',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-04',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-05',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-06',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-07',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-08',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-09',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-10',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-11',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-12',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-13',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-14',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-15',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-16',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-17',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-18',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-19',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-20',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-21',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-22',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-23',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-24',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-25',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-26',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-27',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-28',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-29',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-30',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-31',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-01',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-02',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-03',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-04',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-05',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-06',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-07',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-08',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-09',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-10',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-11',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-12',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-13',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-14',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-15',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-16',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-17',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-18',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-19',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-20',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-21',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-22',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-23',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-24',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-25',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-26',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-27',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-28',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-29',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-30',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-01',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-02',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-03',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-04',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-05',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-06',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-07',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-08',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-09',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-10',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-11',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-12',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-13',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-14',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-15',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-16',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-17',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-18',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-19',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-20',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-21',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-22',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-23',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-24',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-25',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-26',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-27',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-28',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-29',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-30',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-31',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-01',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-02',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-03',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-04',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-05',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-06',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-07',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-08',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-09',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-10',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-11',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-12',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-13',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-14',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-15',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-16',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-17',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-18',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-19',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-20',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-21',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-22',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-23',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-24',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-25',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-26',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-27',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-28',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-29',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-30',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-12-01',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-12-02',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-12-03',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-12-04',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-12-05',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-12-06',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
            ],
            maxOccupancy: 2,
            name: 'Double Room',
            roomTypeId: 'b301f494-d11d-4f9e-9425-c3883f082078',
          },
        ],
      },
    ],
    pagination: {
      count: 1,
      next: 'https://api.impala.travel/v1/085c034a-955c-42b7-81a9-a5ec445b18c6/rate-plans?size=1&offset=1',
      prev: null,
      total: 2,
    },
  },
}
export const HotelNotFoundResponseExampleExample = {
  summary: 'Not found',
  value: {
    code: 'NOT_FOUND',
    message: 'Cannot find property with id 6f86fd08-5378-4ac4-a6e0-ae099d5ce512',
  },
}

export const getBookingsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(Schema.Struct({})),
      end: Schema.optionalKey(Schema.Struct({})),
      created: Schema.optionalKey(Schema.Struct({})),
      updated: Schema.optionalKey(Schema.Struct({})),
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      sortBy: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('createdAt:asc')),
      ).annotate({ jsonSchemaExamples: ['createdAt:desc,updatedAt:asc'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.Array(BookingSchema), pagination: PaginationSchema }),
  ),
})

export const postBookingsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BookingRequestSchema),
  response: Schema.toStandardSchemaV1(BookingSchema),
})

export const getBookingsBookingIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookingId: Schema.String })),
  response: Schema.toStandardSchemaV1(BookingSchema),
})

export const putBookingsBookingIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookingId: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateBookingRequestSchema),
  response: Schema.toStandardSchemaV1(BookingSchema),
})

export const deleteBookingsBookingIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookingId: Schema.String })),
  response: Schema.toStandardSchemaV1(BookingSchema),
})

export const putBookingsBookingIdBookingContactHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookingId: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateBookingContactRequestSchema),
  response: Schema.toStandardSchemaV1(BookingSchema),
})

export const getHotelsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.Struct({})),
      starRating: Schema.optionalKey(Schema.Struct({})),
      country: Schema.optionalKey(Schema.Struct({})),
      start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2021-05-20'] })),
      end: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2021-05-22'] })),
      latitude: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isGreaterThanOrEqualTo(-90), Schema.isLessThanOrEqualTo(90))
          .annotate({ jsonSchemaExamples: [58.386186] }),
      ),
      longitude: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isGreaterThanOrEqualTo(-180), Schema.isLessThanOrEqualTo(180))
          .annotate({ jsonSchemaExamples: [-9.952549] }),
      ),
      radius: Schema.optionalKey(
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
          .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
          .annotate({ jsonSchemaExamples: [25000] }),
      ),
      hotelIds: Schema.optionalKey(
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
              Schema.String.annotate({
                jsonSchemaExamples: ['8a39290a-bcd0-461e-92c6-38e71a06d2f7'],
              }),
            ),
          ),
        ).annotate({
          jsonSchemaExamples: [
            ['0e25533a-2db2-4894-9db1-4c1ff92d798c,77c272b6-18e6-4036-b9c3-7fc5454e3f6a'],
          ],
        }),
      ),
      created: Schema.optionalKey(Schema.Struct({})),
      updated: Schema.optionalKey(Schema.Struct({})),
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(300))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25)))
        .annotate({ jsonSchemaExamples: [40] }),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({ jsonSchemaExamples: [25] }),
      sortBy: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('createdAt:desc')),
      ).annotate({ jsonSchemaExamples: ['name:asc,distance_m:desc'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(HotelFullDetailSchema)),
      pagination: Schema.optionalKey(PaginationSchema),
    }),
  ),
})

export const getHotelsHotelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ hotelId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2021-05-20'] })),
      end: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2021-05-22'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(HotelFullDetailSchema),
})

export const getHotelsHotelIdRatePlansHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ hotelId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      updatedAt: Schema.optionalKey(Schema.Struct({})),
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(300))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25)))
        .annotate({ jsonSchemaExamples: [40] }),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({ jsonSchemaExamples: [25] }),
      start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2022-05-12'] })),
      end: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2022-05-12'] })),
      roomId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          jsonSchemaExamples: ['6d3a255d-3b22-48a4-8076-3ae3d0ade3d7'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.Array(RatePlanSchema).check(Schema.isUnique()),
      pagination: PaginationSchema,
    }).annotate({ description: '' }),
  ),
})

export const getHotelsHotelIdRatePlansRatePlanIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      hotelId: Schema.String.check(Schema.isUUID()),
      ratePlanId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      updatedAt: Schema.optionalKey(Schema.Struct({})),
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(300))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25)))
        .annotate({ jsonSchemaExamples: [40] }),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({ jsonSchemaExamples: [25] }),
      start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2022-05-12'] })),
      end: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2022-05-12'] })),
      roomTypeId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          jsonSchemaExamples: ['6d3a255d-3b22-48a4-8076-3ae3d0ade3d7'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(RatePlanSchema),
})
