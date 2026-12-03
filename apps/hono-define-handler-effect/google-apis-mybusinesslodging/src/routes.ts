import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AccessibilitySchema = Schema.Struct({
  mobilityAccessible: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Mobility accessible. Throughout the property there are physical adaptations to ease the stay of a person in a wheelchair, such as auto-opening doors, wide elevators, wide bathrooms or ramps.',
    }),
  ),
  mobilityAccessibleElevator: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Mobility accessible elevator. A lift that transports people from one level to another and is built to accommodate a wheelchair-using passenger owing to the width of its doors and placement of call buttons.',
    }),
  ),
  mobilityAccessibleElevatorException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Mobility accessible elevator exception.' }),
  ),
  mobilityAccessibleException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Mobility accessible exception.' }),
  ),
  mobilityAccessibleParking: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Mobility accessible parking. The presence of a marked, designated area of prescribed size in which only registered, labeled vehicles transporting a person with physical challenges may park.',
    }),
  ),
  mobilityAccessibleParkingException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Mobility accessible parking exception.' }),
  ),
  mobilityAccessiblePool: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Mobility accessible pool. A swimming pool equipped with a mechanical chair that can be lowered and raised for the purpose of moving physically challenged guests into and out of the pool. May be powered by electricity or water. Also known as pool lift.',
    }),
  ),
  mobilityAccessiblePoolException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Mobility accessible pool exception.' }),
  ),
}).annotate({
  description:
    'Physical adaptations made to the property in consideration of varying levels of human physical ability.',
})

export type Accessibility = Schema.Schema.Type<typeof AccessibilitySchema>

export const ActivitiesSchema = Schema.Struct({
  beachAccess: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Beach access. The hotel property is in close proximity to a beach and offers a way to get to that beach. This can include a route to the beach such as stairs down if hotel is on a bluff, or a short trail. Not the same as beachfront (with beach access, the hotel's proximity is close to but not right on the beach).",
    }),
  ),
  beachAccessException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Beach access exception.' }),
  ),
  beachFront: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Breach front. The hotel property is physically located on the beach alongside an ocean, sea, gulf, or bay. It is not on a lake, river, stream, or pond. The hotel is not separated from the beach by a public road allowing vehicular, pedestrian, or bicycle traffic.',
    }),
  ),
  beachFrontException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Beach front exception.' }),
  ),
  bicycleRental: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Bicycle rental. The hotel owns bicycles that it permits guests to borrow and use. Can be free or for a fee.',
    }),
  ),
  bicycleRentalException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Bicycle rental exception.' }),
  ),
  boutiqueStores: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Boutique stores. There are stores selling clothing, jewelry, art and decor either on hotel premises or very close by. Does not refer to the hotel gift shop or convenience store.',
    }),
  ),
  boutiqueStoresException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Boutique stores exception.' }),
  ),
  casino: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Casino. A space designated for gambling and gaming featuring croupier-run table and card games, as well as electronic slot machines. May be on hotel premises or located nearby.',
    }),
  ),
  casinoException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Casino exception.' }),
  ),
  freeBicycleRental: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Free bicycle rental. The hotel owns bicycles that it permits guests to borrow and use for free.',
    }),
  ),
  freeBicycleRentalException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Free bicycle rental exception.' }),
  ),
  freeWatercraftRental: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Free watercraft rental. The hotel owns watercraft that it permits guests to borrow and use for free.',
    }),
  ),
  freeWatercraftRentalException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Free Watercraft rental exception.' }),
  ),
  gameRoom: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Game room. There is a room at the hotel containing electronic machines for play such as pinball, prize machines, driving simulators, and other items commonly found at a family fun center or arcade. May also include non-electronic games like pool, foosball, darts, and more. May or may not be designed for children. Also known as arcade, fun room, or family fun center.',
    }),
  ),
  gameRoomException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Game room exception.' }),
  ),
  golf: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Golf. There is a golf course on hotel grounds or there is a nearby, independently run golf course that allows use by hotel guests. Can be free or for a fee.',
    }),
  ),
  golfException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Golf exception.' }),
  ),
  horsebackRiding: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Horseback riding. The hotel has a horse barn onsite or an affiliation with a nearby barn to allow for guests to sit astride a horse and direct it to walk, trot, cantor, gallop and/or jump. Can be in a riding ring, on designated paths, or in the wilderness. May or may not involve instruction.',
    }),
  ),
  horsebackRidingException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Horseback riding exception.' }),
  ),
  nightclub: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Nightclub. There is a room at the hotel with a bar, a dance floor, and seating where designated staffers play dance music. There may also be a designated area for the performance of live music, singing and comedy acts.',
    }),
  ),
  nightclubException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Nightclub exception.' }),
  ),
  privateBeach: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Private beach. The beach which is in close proximity to the hotel is open only to guests.',
    }),
  ),
  privateBeachException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Private beach exception.' }),
  ),
  scuba: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Scuba. The provision for guests to dive under naturally occurring water fitted with a self-contained underwater breathing apparatus (SCUBA) for the purpose of exploring underwater life. Apparatus consists of a tank providing oxygen to the diver through a mask. Requires certification of the diver and supervision. The hotel may have the activity at its own waterfront or have an affiliation with a nearby facility. Required equipment is most often supplied to guests. Can be free or for a fee. Not snorkeling. Not done in a swimming pool.',
    }),
  ),
  scubaException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Scuba exception.' }),
  ),
  snorkeling: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Snorkeling. The provision for guests to participate in a recreational water activity in which swimmers wear a diving mask, a simple, shaped breathing tube and flippers/swim fins for the purpose of exploring below the surface of an ocean, gulf or lake. Does not usually require user certification or professional supervision. Equipment may or may not be available for rent or purchase. Not scuba diving.',
    }),
  ),
  snorkelingException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Snorkeling exception.' }),
  ),
  tennis: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Tennis. The hotel has the requisite court(s) on site or has an affiliation with a nearby facility for the purpose of providing guests with the opportunity to play a two-sided court-based game in which players use a stringed racquet to hit a ball across a net to the side of the opposing player. The court can be indoors or outdoors. Instructors, racquets and balls may or may not be provided.',
    }),
  ),
  tennisException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Tennis exception.' }),
  ),
  waterSkiing: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Water skiing. The provision of giving guests the opportunity to be pulled across naturally occurring water while standing on skis and holding a tow rope attached to a motorboat. Can occur on hotel premises or at a nearby waterfront. Most often performed in a lake or ocean.',
    }),
  ),
  waterSkiingException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Water skiing exception.' }),
  ),
  watercraftRental: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Watercraft rental. The hotel owns water vessels that it permits guests to borrow and use. Can be free or for a fee. Watercraft may include boats, pedal boats, rowboats, sailboats, powerboats, canoes, kayaks, or personal watercraft (such as a Jet Ski).',
    }),
  ),
  watercraftRentalException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Watercraft rental exception.' }),
  ),
}).annotate({ description: 'Amenities and features related to leisure and play.' })

export type Activities = Schema.Schema.Type<typeof ActivitiesSchema>

export const BusinessSchema = Schema.Struct({
  businessCenter: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Business center. A designated room at the hotel with one or more desks and equipped with guest-use computers, printers, fax machines and/or photocopiers. May or may not be open 24/7. May or may not require a key to access. Not a meeting room or conference room.',
    }),
  ),
  businessCenterException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Business center exception.' }),
  ),
  meetingRooms: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Meeting rooms. Rooms at the hotel designated for business-related gatherings. Rooms are usually equipped with tables or desks, office chairs and audio/visual facilities to allow for presentations and conference calls. Also known as conference rooms.',
    }),
  ),
  meetingRoomsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Meeting rooms count. The number of meeting rooms at the property.',
    }),
  ),
  meetingRoomsCountException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Meeting rooms count exception.' }),
  ),
  meetingRoomsException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Meeting rooms exception.' }),
  ),
}).annotate({
  description: 'Features of the property of specific interest to the business traveler.',
})

export type Business = Schema.Schema.Type<typeof BusinessSchema>

export const ConnectivitySchema = Schema.Struct({
  freeWifi: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Free wifi. The hotel offers guests wifi for free.' }),
  ),
  freeWifiException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Free wifi exception.' }),
  ),
  publicAreaWifiAvailable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Public area wifi available. Guests have the ability to wirelessly connect to the internet in the areas of the hotel accessible to anyone. Can be free or for a fee.',
    }),
  ),
  publicAreaWifiAvailableException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Public area wifi available exception.' }),
  ),
  publicInternetTerminal: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Public internet terminal. An area of the hotel supplied with computers and designated for the purpose of providing guests with the ability to access the internet.',
    }),
  ),
  publicInternetTerminalException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Public internet terminal exception.' }),
  ),
  wifiAvailable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Wifi available. The hotel provides the ability for guests to wirelessly connect to the internet. Can be in the public areas of the hotel and/or in the guest rooms. Can be free or for a fee.',
    }),
  ),
  wifiAvailableException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Wifi available exception.' }),
  ),
}).annotate({
  description:
    'The ways in which the property provides guests with the ability to access the internet.',
})

export type Connectivity = Schema.Schema.Type<typeof ConnectivitySchema>

export const EcoCertificationSchema = Schema.Struct({
  awarded: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the eco certificate was awarded or not.' }),
  ),
  awardedException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Awarded exception.' }),
  ),
  ecoCertificate: Schema.optionalKey(
    Schema.Literals([
      'ECO_CERTIFICATE_UNSPECIFIED',
      'ISO14001',
      'ISO50001',
      'ASIAN_ECOTOURISM',
      'BIOSPHERE_RESPOSNIBLE_TOURISM',
      'BUREAU_VERITAS',
      'CONTROL_UNION',
      'EARTHCHECK',
      'ECO_CERTIFICATION_MALTA',
      'ECOTOURISM_AUSTRALIAS_ECO',
      'GREAT_GREEN_DEAL',
      'GREEN_GLOBE',
      'GREEN_GROWTH2050',
      'GREEN_KEY',
      'GREEN_KEY_ECO_RATING',
      'GREEN_SEAL',
      'GREEN_STAR',
      'GREEN_TOURISM_ACTIVE',
      'HILTON_LIGHTSTAY',
      'HOSTELLING_INTERNATIONALS_QUALITY_AND_SUSTAINABILITY',
      'HOTELES_MAS_VERDES',
      'NORDIC_SWAN_ECOLABEL',
      'PREFERRED_BY_NATURE_SUSTAINABLE_TOURISM',
      'SUSTAINABLE_TRAVEL_IRELAND',
      'TOF_TIGERS_INITITIVES_PUG',
      'TRAVELIFE',
      'UNITED_CERTIFICATION_SYSTEMS_LIMITED',
      'VIREO_SRL',
    ]).annotate({ description: 'Required. The eco certificate.' }),
  ),
}).annotate({ description: 'An eco certificate awarded to the hotel.' })

export type EcoCertification = Schema.Schema.Type<typeof EcoCertificationSchema>

export const EnergyEfficiencySchema = Schema.Struct({
  carbonFreeEnergySources: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Carbon free energy sources. Property sources carbon-free electricity via at least one of the following methods: on-site clean energy generation, power purchase agreement(s) with clean energy generators, green power provided by electricity supplier, or purchases of Energy Attribute Certificates (such as Renewable Energy Certificates or Guarantees of Origin).',
    }),
  ),
  carbonFreeEnergySourcesException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Carbon free energy sources exception.' }),
  ),
  energyConservationProgram: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Energy conservation program. The property tracks corporate-level Scope 1 and 2 GHG emissions, and Scope 3 emissions if available. The property has a commitment to implement initiatives that reduce GHG emissions year over year. The property has shown an absolute reduction in emissions for at least 2 years. Emissions are either verfied by a third-party and/or published in external communications.',
    }),
  ),
  energyConservationProgramException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Energy conservation program exception.' }),
  ),
  energyEfficientHeatingAndCoolingSystems: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Energy efficient heating and cooling systems. The property doesn't use chlorofluorocarbon (CFC)-based refrigerants in heating, ventilating, and air-conditioning systems unless a third-party audit shows it's not economically feasible. The CFC-based refrigerants which are used should have a Global Warming Potential (GWP) ≤ 10. The property uses occupancy sensors on HVAC systems in back-of-house spaces, meeting rooms, and other low-traffic areas.",
    }),
  ),
  energyEfficientHeatingAndCoolingSystemsException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Energy efficient heating and cooling systems exception.' }),
  ),
  energyEfficientLighting: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Energy efficient lighting. At least 75% of the property's lighting is energy efficient, using lighting that is more than 45 lumens per watt – typically LED or CFL lightbulbs.",
    }),
  ),
  energyEfficientLightingException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Energy efficient lighting exception.' }),
  ),
  energySavingThermostats: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Energy saving thermostats. The property installed energy-saving thermostats throughout the building to conserve energy when rooms or areas are not in use. Energy-saving thermostats are devices that control heating/cooling in the building by learning temperature preferences and automatically adjusting to energy-saving temperatures as the default. The thermostats are automatically set to a temperature between 68-78 degrees F (20-26 °C), depending on seasonality. In the winter, set the thermostat to 68°F (20°C) when the room is occupied, lowering room temperature when unoccupied. In the summer, set the thermostat to 78°F (26°C) when the room is occupied.',
    }),
  ),
  energySavingThermostatsException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Energy saving thermostats exception.' }),
  ),
  greenBuildingDesign: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Green building design. True if BREEAM-* or LEED-* certified.',
      readOnly: true,
    }),
  ),
  greenBuildingDesignException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Output only. Green building design exception.', readOnly: true }),
  ),
  independentOrganizationAuditsEnergyUse: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Independent organization audits energy use. The property conducts an energy audit at least every 5 years, the results of which are either verified by a third-party and/or published in external communications. An energy audit is a detailed assessment of the facility which provides recommendations to existing operations and procedures to improve energy efficiency, available incentives or rebates,and opportunities for improvements through renovations or upgrades. Examples of organizations that conduct credible third party audits include: Engie Impact, DNV GL (EU), Dexma, and local utility providers (they often provide energy and water audits).',
    }),
  ),
  independentOrganizationAuditsEnergyUseException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Independent organization audits energy use exception.' }),
  ),
}).annotate({ description: 'Energy efficiency practices implemented at the hotel.' })

export type EnergyEfficiency = Schema.Schema.Type<typeof EnergyEfficiencySchema>

export const EnhancedCleaningSchema = Schema.Struct({
  commercialGradeDisinfectantCleaning: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Commercial-grade disinfectant used to clean the property.',
    }),
  ),
  commercialGradeDisinfectantCleaningException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Commercial grade disinfectant cleaning exception.' }),
  ),
  commonAreasEnhancedCleaning: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enhanced cleaning of common areas.' }),
  ),
  commonAreasEnhancedCleaningException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Common areas enhanced cleaning exception.' }),
  ),
  employeesTrainedCleaningProcedures: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Employees trained in COVID-19 cleaning procedures.' }),
  ),
  employeesTrainedCleaningProceduresException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Employees trained cleaning procedures exception.' }),
  ),
  employeesTrainedThoroughHandWashing: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Employees trained in thorough hand-washing.' }),
  ),
  employeesTrainedThoroughHandWashingException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Employees trained thorough hand washing exception.' }),
  ),
  employeesWearProtectiveEquipment: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Employees wear masks, face shields, and/or gloves.' }),
  ),
  employeesWearProtectiveEquipmentException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Employees wear protective equipment exception.' }),
  ),
  guestRoomsEnhancedCleaning: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enhanced cleaning of guest rooms.' }),
  ),
  guestRoomsEnhancedCleaningException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Guest rooms enhanced cleaning exception.' }),
  ),
}).annotate({ description: 'Enhanced cleaning measures implemented by the hotel during COVID-19.' })

export type EnhancedCleaning = Schema.Schema.Type<typeof EnhancedCleaningSchema>

export const FamiliesSchema = Schema.Struct({
  babysitting: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Babysitting. Child care that is offered by hotel staffers or coordinated by hotel staffers with local child care professionals. Can be free or for a fee.',
    }),
  ),
  babysittingException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Babysitting exception.' }),
  ),
  kidsActivities: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Kids activities. Recreational options such as sports, films, crafts and games designed for the enjoyment of children and offered at the hotel. May or may not be supervised. May or may not be at a designated time or place. Cab be free or for a fee.',
    }),
  ),
  kidsActivitiesException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Kids activities exception.' }),
  ),
  kidsClub: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Kids club. An organized program of group activities held at the hotel and designed for the enjoyment of children. Facilitated by hotel staff (or staff procured by the hotel) in an area(s) designated for the purpose of entertaining children without their parents. May include games, outings, water sports, team sports, arts and crafts, and films. Usually has set hours. Can be free or for a fee. Also known as Kids Camp or Kids program.',
    }),
  ),
  kidsClubException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Kids club exception.' }),
  ),
  kidsFriendly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Kids friendly. The hotel has one or more special features for families with children, such as reduced rates, child-sized beds, kids' club, babysitting service, or suitable place to play on premises.",
    }),
  ),
  kidsFriendlyException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Kids friendly exception.' }),
  ),
}).annotate({ description: 'Services and amenities for families and young guests.' })

export type Families = Schema.Schema.Type<typeof FamiliesSchema>

export const FoodAndDrinkSchema = Schema.Struct({
  bar: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Bar. A designated room, lounge or area of an on-site restaurant with seating at a counter behind which a hotel staffer takes the guest's order and provides the requested alcoholic drink. Can be indoors or outdoors. Also known as Pub.",
    }),
  ),
  barException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Bar exception.' }),
  ),
  breakfastAvailable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Breakfast available. The morning meal is offered to all guests. Can be free or for a fee.',
    }),
  ),
  breakfastAvailableException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Breakfast available exception.' }),
  ),
  breakfastBuffet: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Breakfast buffet. Breakfast meal service where guests serve themselves from a variety of dishes/foods that are put out on a table.',
    }),
  ),
  breakfastBuffetException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Breakfast buffet exception.' }),
  ),
  buffet: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Buffet. A type of meal where guests serve themselves from a variety of dishes/foods that are put out on a table. Includes lunch and/or dinner meals. A breakfast-only buffet is not sufficient.',
    }),
  ),
  buffetException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Buffet exception.' }),
  ),
  dinnerBuffet: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Dinner buffet. Dinner meal service where guests serve themselves from a variety of dishes/foods that are put out on a table.',
    }),
  ),
  dinnerBuffetException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Dinner buffet exception.' }),
  ),
  freeBreakfast: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Free breakfast. Breakfast is offered for free to all guests. Does not apply if limited to certain room packages.',
    }),
  ),
  freeBreakfastException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Free breakfast exception.' }),
  ),
  restaurant: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Restaurant. A business onsite at the hotel that is open to the public as well as guests, and offers meals and beverages to consume at tables or counters. May or may not include table service. Also known as cafe, buffet, eatery. A "breakfast room" where the hotel serves breakfast only to guests (not the general public) does not count as a restaurant.',
    }),
  ),
  restaurantException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Restaurant exception.' }),
  ),
  restaurantsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Restaurants count. The number of restaurants at the hotel.',
    }),
  ),
  restaurantsCountException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Restaurants count exception.' }),
  ),
  roomService: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Room service. A hotel staffer delivers meals prepared onsite to a guest's room as per their request. May or may not be available during specific hours. Services should be available to all guests (not based on rate/room booked/reward program, etc).",
    }),
  ),
  roomServiceException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Room service exception.' }),
  ),
  tableService: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Table service. A restaurant in which a staff member is assigned to a guest's table to take their order, deliver and clear away food, and deliver the bill, if applicable. Also known as sit-down restaurant.",
    }),
  ),
  tableServiceException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Table service exception.' }),
  ),
  twentyFourHourRoomService: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '24hr room service. Room service is available 24 hours a day.',
    }),
  ),
  twentyFourHourRoomServiceException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: '24hr room service exception.' }),
  ),
  vendingMachine: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Vending machine. A glass-fronted mechanized cabinet displaying and dispensing snacks and beverages for purchase by coins, paper money and/or credit cards.',
    }),
  ),
  vendingMachineException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Vending machine exception.' }),
  ),
}).annotate({ description: 'Meals, snacks, and beverages available at the property.' })

export type FoodAndDrink = Schema.Schema.Type<typeof FoodAndDrinkSchema>

export const LivingAreaAccessibilitySchema = Schema.Struct({
  adaCompliantUnit: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'ADA compliant unit. A guestroom designed to accommodate the physical challenges of a guest with mobility and/or auditory and/or visual issues, as determined by legislative policy. Usually features enlarged doorways, roll-in showers with seats, bathroom grab bars, and communication equipment for the hearing and sight challenged.',
    }),
  ),
  adaCompliantUnitException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'ADA compliant unit exception.' }),
  ),
  hearingAccessibleDoorbell: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Hearing-accessible doorbell. A visual indicator(s) of a knock or ring at the door.',
    }),
  ),
  hearingAccessibleDoorbellException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Hearing-accessible doorbell exception.' }),
  ),
  hearingAccessibleFireAlarm: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Hearing-accessible fire alarm. A device that gives warning of a fire through flashing lights.',
    }),
  ),
  hearingAccessibleFireAlarmException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Hearing-accessible fire alarm exception.' }),
  ),
  hearingAccessibleUnit: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Hearing-accessible unit. A guestroom designed to accommodate the physical challenges of a guest with auditory issues.',
    }),
  ),
  hearingAccessibleUnitException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Hearing-accessible unit exception.' }),
  ),
  mobilityAccessibleBathtub: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Mobility-accessible bathtub. A bathtub that accomodates the physically challenged with additional railings or hand grips, a transfer seat or lift, and/or a door to enable walking into the tub.',
    }),
  ),
  mobilityAccessibleBathtubException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Mobility-accessible bathtub exception.' }),
  ),
  mobilityAccessibleShower: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Mobility-accessible shower. A shower with an enlarged door or access point to accommodate a wheelchair or a waterproof seat for the physically challenged.',
    }),
  ),
  mobilityAccessibleShowerException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Mobility-accessible shower exception.' }),
  ),
  mobilityAccessibleToilet: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Mobility-accessible toilet. A toilet with a higher seat, grab bars, and/or a larger area around it to accommodate the physically challenged.',
    }),
  ),
  mobilityAccessibleToiletException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Mobility-accessible toilet exception.' }),
  ),
  mobilityAccessibleUnit: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Mobility-accessible unit. A guestroom designed to accommodate the physical challenges of a guest with mobility and/or auditory and/or visual issues. Usually features enlarged doorways, roll-in showers with seats, bathroom grab bars, and communication equipment for the hearing and sight challenged.',
    }),
  ),
  mobilityAccessibleUnitException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Mobility-accessible unit exception.' }),
  ),
}).annotate({ description: 'Accessibility features of the living area.' })

export type LivingAreaAccessibility = Schema.Schema.Type<typeof LivingAreaAccessibilitySchema>

export const LivingAreaEatingSchema = Schema.Struct({
  coffeeMaker: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Coffee maker. An electric appliance that brews coffee by heating and forcing water through ground coffee.',
    }),
  ),
  coffeeMakerException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Coffee maker exception.' }),
  ),
  cookware: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Cookware. Kitchen pots, pans and utensils used in connection with the preparation of food.',
    }),
  ),
  cookwareException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Cookware exception.' }),
  ),
  dishwasher: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Dishwasher. A counter-height electrical cabinet containing racks for dirty dishware, cookware and cutlery, and a dispenser for soap built into the pull-down door. The cabinet is attached to the plumbing system to facilitate the automatic cleaning of its contents.',
    }),
  ),
  dishwasherException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Dishwasher exception.' }),
  ),
  indoorGrill: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indoor grill. Metal grates built into an indoor cooktop on which food is cooked over an open flame or electric heat source.',
    }),
  ),
  indoorGrillException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Indoor grill exception.' }),
  ),
  kettle: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Kettle. A covered container with a handle and a spout used for boiling water.',
    }),
  ),
  kettleException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Kettle exception.' }),
  ),
  kitchenAvailable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Kitchen available. An area of the guestroom designated for the preparation and storage of food via the presence of a refrigerator, cook top, oven and sink, as well as cutlery, dishes and cookware. Usually includes small appliances such a coffee maker and a microwave. May or may not include an automatic dishwasher.',
    }),
  ),
  kitchenAvailableException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Kitchen available exception.' }),
  ),
  microwave: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Microwave. An electric oven that quickly cooks and heats food by microwave energy. Smaller than a standing or wall mounted oven. Usually placed on a kitchen counter, a shelf or tabletop or mounted above a cooktop.',
    }),
  ),
  microwaveException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Microwave exception.' }),
  ),
  minibar: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Minibar. A small refrigerated cabinet in the guestroom containing bottles/cans of soft drinks, mini bottles of alcohol, and snacks. The items are most commonly available for a fee.',
    }),
  ),
  minibarException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Minibar exception.' }),
  ),
  outdoorGrill: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Outdoor grill. Metal grates on which food is cooked over an open flame or electric heat source. Part of an outdoor apparatus that supports the grates. Also known as barbecue grill or barbecue.',
    }),
  ),
  outdoorGrillException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Outdoor grill exception.' }),
  ),
  oven: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Oven. A temperature controlled, heated metal cabinet powered by gas or electricity in which food is placed for the purpose of cooking or reheating.',
    }),
  ),
  ovenException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Oven exception.' }),
  ),
  refrigerator: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Refrigerator. A large, climate-controlled electrical cabinet with vertical doors. Built for the purpose of chilling and storing perishable foods.',
    }),
  ),
  refrigeratorException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Refrigerator exception.' }),
  ),
  sink: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Sink. A basin with a faucet attached to a water source and used for the purpose of washing and rinsing.',
    }),
  ),
  sinkException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Sink exception.' }),
  ),
  snackbar: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Snackbar. A small cabinet in the guestroom containing snacks. The items are most commonly available for a fee.',
    }),
  ),
  snackbarException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Snackbar exception.' }),
  ),
  stove: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Stove. A kitchen appliance powered by gas or electricity for the purpose of creating a flame or hot surface on which pots of food can be cooked. Also known as cooktop or hob.',
    }),
  ),
  stoveException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Stove exception.' }),
  ),
  teaStation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Tea station. A small area with the supplies needed to heat water and make tea.',
    }),
  ),
  teaStationException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Tea station exception.' }),
  ),
  toaster: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Toaster. A small, temperature controlled electric appliance with rectangular slots at the top that are lined with heated coils for the purpose of browning slices of bread products.',
    }),
  ),
  toasterException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Toaster exception.' }),
  ),
}).annotate({ description: 'Information about eating features in the living area.' })

export type LivingAreaEating = Schema.Schema.Type<typeof LivingAreaEatingSchema>

export const LivingAreaFeaturesSchema = Schema.Struct({
  airConditioning: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Air conditioning. An electrical machine used to cool the temperature of the guestroom.',
    }),
  ),
  airConditioningException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Air conditioning exception.' }),
  ),
  bathtub: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Bathtub. A fixed plumbing feature set on the floor and consisting of a large container that accommodates the body of an adult for the purpose of seated bathing. Includes knobs or fixtures to control the temperature of the water, a faucet through which the water flows, and a drain that can be closed for filling and opened for draining.',
    }),
  ),
  bathtubException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Bathtub exception.' }),
  ),
  bidet: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Bidet. A plumbing fixture attached to a toilet or a low, fixed sink designed for the purpose of washing after toilet use.',
    }),
  ),
  bidetException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Bidet exception.' }),
  ),
  dryer: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Dryer. An electrical machine designed to dry clothing.',
    }),
  ),
  dryerException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Dryer exception.' }),
  ),
  electronicRoomKey: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Electronic room key. A card coded by the check-in computer that is read by the lock on the hotel guestroom door to allow for entry.',
    }),
  ),
  electronicRoomKeyException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Electronic room key exception.' }),
  ),
  fireplace: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Fireplace. A framed opening (aka hearth) at the base of a chimney in which logs or an electrical fire feature are burned to provide a relaxing ambiance or to heat the room. Often made of bricks or stone.',
    }),
  ),
  fireplaceException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Fireplace exception.' }),
  ),
  hairdryer: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Hairdryer. A handheld electric appliance that blows temperature-controlled air for the purpose of drying wet hair. Can be mounted to a bathroom wall or a freestanding device stored in the guestroom's bathroom or closet.",
    }),
  ),
  hairdryerException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Hairdryer exception.' }),
  ),
  heating: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Heating. An electrical machine used to warm the temperature of the guestroom.',
    }),
  ),
  heatingException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Heating exception.' }),
  ),
  inunitSafe: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'In-unit safe. A strong fireproof cabinet with a programmable lock, used for the protected storage of valuables in a guestroom. Often built into a closet.',
    }),
  ),
  inunitSafeException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'In-unit safe exception.' }),
  ),
  inunitWifiAvailable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'In-unit Wifi available. Guests can wirelessly connect to the Internet in the guestroom. Can be free or for a fee.',
    }),
  ),
  inunitWifiAvailableException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'In-unit Wifi available exception.' }),
  ),
  ironingEquipment: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Ironing equipment. A device, usually with a flat metal base, that is heated to smooth, finish, or press clothes and a flat, padded, cloth-covered surface on which the clothes are worked.',
    }),
  ),
  ironingEquipmentException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Ironing equipment exception.' }),
  ),
  payPerViewMovies: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Pay per view movies. Televisions with channels that offer films that can be viewed for a fee, and have an interface to allow the viewer to accept the terms and approve payment.',
    }),
  ),
  payPerViewMoviesException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Pay per view movies exception.' }),
  ),
  privateBathroom: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Private bathroom. A bathroom designated for the express use of the guests staying in a specific guestroom.',
    }),
  ),
  privateBathroomException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Private bathroom exception.' }),
  ),
  shower: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Shower. A fixed plumbing fixture for standing bathing that features a tall spray spout or faucet through which water flows, a knob or knobs that control the water's temperature, and a drain in the floor.",
    }),
  ),
  showerException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Shower exception.' }),
  ),
  toilet: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Toilet. A fixed bathroom feature connected to a sewer or septic system and consisting of a water-flushed bowl with a seat, as well as a device that elicites the water-flushing action. Used for the process and disposal of human waste.',
    }),
  ),
  toiletException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Toilet exception.' }),
  ),
  tv: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'TV. A television is available in the guestroom.' }),
  ),
  tvCasting: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "TV casting. A television equipped with a device through which the video entertainment accessed on a personal computer, phone or tablet can be wirelessly delivered to and viewed on the guestroom's television.",
    }),
  ),
  tvCastingException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'TV exception.' }),
  ),
  tvException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'TV exception.' }),
  ),
  tvStreaming: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'TV streaming. Televisions that embed a range of web-based apps to allow for watching media from those apps.',
    }),
  ),
  tvStreamingException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'TV streaming exception.' }),
  ),
  universalPowerAdapters: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Universal power adapters. A power supply for electronic devices which plugs into a wall for the purpose of converting AC to a single DC voltage. Also know as AC adapter or charger.',
    }),
  ),
  universalPowerAdaptersException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Universal power adapters exception.' }),
  ),
  washer: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Washer. An electrical machine connected to a running water source designed to launder clothing.',
    }),
  ),
  washerException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Washer exception.' }),
  ),
}).annotate({ description: 'Features in the living area.' })

export type LivingAreaFeatures = Schema.Schema.Type<typeof LivingAreaFeaturesSchema>

export const LivingAreaLayoutSchema = Schema.Struct({
  balcony: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Balcony. An outdoor platform attached to a building and surrounded by a short wall, fence or other safety railing. The balcony is accessed through a door in a guestroom or suite and is for use by the guest staying in that room. May or may not include seating or outdoor furniture. Is not located on the ground floor. Also lanai.',
    }),
  ),
  balconyException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Balcony exception.' }),
  ),
  livingAreaSqMeters: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        "Living area sq meters. The measurement in meters of the area of a guestroom's living space.",
    }),
  ),
  livingAreaSqMetersException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Living area sq meters exception.' }),
  ),
  loft: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Loft. A three-walled upper area accessed by stairs or a ladder that overlooks the lower area of a room.',
    }),
  ),
  loftException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Loft exception.' }),
  ),
  nonSmoking: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Non smoking. A guestroom in which the smoking of cigarettes, cigars and pipes is prohibited.',
    }),
  ),
  nonSmokingException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Non smoking exception.' }),
  ),
  patio: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Patio. A paved, outdoor area with seating attached to and accessed through a ground-floor guestroom for use by the occupants of the guestroom.',
    }),
  ),
  patioException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Patio exception.' }),
  ),
  stairs: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Stairs. There are steps leading from one level or story to another in the unit.',
    }),
  ),
  stairsException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Stairs exception.' }),
  ),
}).annotate({ description: 'Information about the layout of the living area.' })

export type LivingAreaLayout = Schema.Schema.Type<typeof LivingAreaLayoutSchema>

export const LivingAreaSleepingSchema = Schema.Struct({
  bedsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Beds count. The number of permanent beds present in a guestroom. Does not include rollaway beds, cribs or sofabeds.',
    }),
  ),
  bedsCountException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Beds count exception.' }),
  ),
  bunkBedsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Bunk beds count. The number of furniture pieces in which one framed mattress is fixed directly above another by means of a physical frame. This allows one person(s) to sleep in the bottom bunk and one person(s) to sleep in the top bunk. Also known as double decker bed.',
    }),
  ),
  bunkBedsCountException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Bunk beds count exception.' }),
  ),
  cribsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Cribs count. The number of small beds for an infant or toddler that the guestroom can obtain. The bed is surrounded by a high railing to prevent the child from falling or climbing out of the bed',
    }),
  ),
  cribsCountException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Cribs count exception.' }),
  ),
  doubleBedsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Double beds count. The number of medium beds measuring 53"W x 75"L (135cm x 191cm). Also known as full size bed.',
    }),
  ),
  doubleBedsCountException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Double beds count exception.' }),
  ),
  featherPillows: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Feather pillows. The option for guests to obtain bed pillows that are stuffed with the feathers and down of ducks or geese.',
    }),
  ),
  featherPillowsException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Feather pillows exception.' }),
  ),
  hypoallergenicBedding: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Hypoallergenic bedding. Bedding such as linens, pillows, mattress covers and/or mattresses that are made of materials known to be resistant to allergens such as mold, dust and dander.',
    }),
  ),
  hypoallergenicBeddingException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Hypoallergenic bedding exception.' }),
  ),
  kingBedsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'King beds count. The number of large beds measuring 76"W x 80"L (193cm x 102cm). Most often meant to accompany two people. Includes California king and super king.',
    }),
  ),
  kingBedsCountException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'King beds count exception.' }),
  ),
  memoryFoamPillows: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Memory foam pillows. The option for guests to obtain bed pillows that are stuffed with a man-made foam that responds to body heat by conforming to the body closely, and then recovers its shape when the pillow cools down.',
    }),
  ),
  memoryFoamPillowsException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Memory foam pillows exception.' }),
  ),
  otherBedsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Other beds count. The number of beds that are not standard mattress and boxspring setups such as Japanese tatami mats, trundle beds, air mattresses and cots.',
    }),
  ),
  otherBedsCountException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Other beds count exception.' }),
  ),
  queenBedsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Queen beds count. The number of medium-large beds measuring 60"W x 80"L (152cm x 102cm).',
    }),
  ),
  queenBedsCountException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Queen beds count exception.' }),
  ),
  rollAwayBedsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Roll away beds count. The number of mattresses on wheeled frames that can be folded in half and rolled away for easy storage that the guestroom can obtain upon request.',
    }),
  ),
  rollAwayBedsCountException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Roll away beds count exception.' }),
  ),
  singleOrTwinBedsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Single or twin count beds. The number of smaller beds measuring 38"W x 75"L (97cm x 191cm) that can accommodate one adult.',
    }),
  ),
  singleOrTwinBedsCountException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Single or twin beds count exception.' }),
  ),
  sofaBedsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Sofa beds count. The number of specially designed sofas that can be made to serve as a bed by lowering its hinged upholstered back to horizontal position or by pulling out a concealed mattress.',
    }),
  ),
  sofaBedsCountException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Sofa beds count exception.' }),
  ),
  syntheticPillows: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Synthetic pillows. The option for guests to obtain bed pillows stuffed with polyester material crafted to reproduce the feel of a pillow stuffed with down and feathers.',
    }),
  ),
  syntheticPillowsException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Synthetic pillows exception.' }),
  ),
}).annotate({ description: 'Information about sleeping features in the living area.' })

export type LivingAreaSleeping = Schema.Schema.Type<typeof LivingAreaSleepingSchema>

export const LivingAreaSchema = Schema.Struct({
  accessibility: Schema.optionalKey(
    LivingAreaAccessibilitySchema.annotate({
      description: 'Accessibility features of the living area.',
    }),
  ),
  eating: Schema.optionalKey(
    LivingAreaEatingSchema.annotate({
      description: 'Information about eating features in the living area.',
    }),
  ),
  features: Schema.optionalKey(
    LivingAreaFeaturesSchema.annotate({ description: 'Features in the living area.' }),
  ),
  layout: Schema.optionalKey(
    LivingAreaLayoutSchema.annotate({
      description: 'Information about the layout of the living area.',
    }),
  ),
  sleeping: Schema.optionalKey(
    LivingAreaSleepingSchema.annotate({
      description: 'Information about sleeping features in the living area.',
    }),
  ),
}).annotate({
  description:
    'An individual room, such as kitchen, bathroom, bedroom, within a bookable guest unit.',
})

export type LivingArea = Schema.Schema.Type<typeof LivingAreaSchema>

export const ViewsFromUnitSchema = Schema.Struct({
  beachView: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Beach view. A guestroom that features a window through which guests can see the beach.',
    }),
  ),
  beachViewException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Beach view exception.' }),
  ),
  cityView: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'City view. A guestroom that features a window through which guests can see the buildings, parks and/or streets of the city.',
    }),
  ),
  cityViewException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'City view exception.' }),
  ),
  gardenView: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Garden view. A guestroom that features a window through which guests can see a garden.',
    }),
  ),
  gardenViewException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Garden view exception.' }),
  ),
  lakeView: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Lake view.' })),
  lakeViewException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Lake view exception.' }),
  ),
  landmarkView: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Landmark view. A guestroom that features a window through which guests can see a landmark such as the countryside, a golf course, the forest, a park, a rain forst, a mountain or a slope.',
    }),
  ),
  landmarkViewException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Landmark view exception.' }),
  ),
  oceanView: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Ocean view. A guestroom that features a window through which guests can see the ocean.',
    }),
  ),
  oceanViewException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Ocean view exception.' }),
  ),
  poolView: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Pool view. A guestroom that features a window through which guests can see the hotel's swimming pool.",
    }),
  ),
  poolViewException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Pool view exception.' }),
  ),
  valleyView: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Valley view. A guestroom that features a window through which guests can see over a valley.',
    }),
  ),
  valleyViewException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Valley view exception.' }),
  ),
}).annotate({ description: 'Views available from the guest unit itself.' })

export type ViewsFromUnit = Schema.Schema.Type<typeof ViewsFromUnitSchema>

export const GuestUnitFeaturesSchema = Schema.Struct({
  bungalowOrVilla: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Bungalow or villa. An independent structure that is part of a hotel or resort that is rented to one party for a vacation stay. The hotel or resort may be completely comprised of bungalows or villas, or they may be one of several guestroom options. Guests in the bungalows or villas most often have the same, if not more, amenities and services offered to guests in other guestroom types.',
    }),
  ),
  bungalowOrVillaException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Bungalow or villa exception.' }),
  ),
  connectingUnitAvailable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Connecting unit available. A guestroom type that features access to an adjacent guestroom for the purpose of booking both rooms. Most often used by families who need more than one room to accommodate the number of people in their group.',
    }),
  ),
  connectingUnitAvailableException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Connecting unit available exception.' }),
  ),
  executiveFloor: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Executive floor. A floor of the hotel where the guestrooms are only bookable by members of the hotel's frequent guest membership program. Benefits of this room class include access to a designated lounge which may or may not feature free breakfast, cocktails or other perks specific to members of the program.",
    }),
  ),
  executiveFloorException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Executive floor exception.' }),
  ),
  maxAdultOccupantsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Max adult occupants count. The total number of adult guests allowed to stay overnight in the guestroom.',
    }),
  ),
  maxAdultOccupantsCountException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Max adult occupants count exception.' }),
  ),
  maxChildOccupantsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Max child occupants count. The total number of children allowed to stay overnight in the room.',
    }),
  ),
  maxChildOccupantsCountException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Max child occupants count exception.' }),
  ),
  maxOccupantsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Max occupants count. The total number of guests allowed to stay overnight in the guestroom.',
    }),
  ),
  maxOccupantsCountException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Max occupants count exception.' }),
  ),
  privateHome: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Private home. A privately owned home (house, townhouse, apartment, cabin, bungalow etc) that may or not serve as the owner's residence, but is rented out in its entirety or by the room(s) to paying guest(s) for vacation stays. Not for lease-based, long-term residency.",
    }),
  ),
  privateHomeException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Private home exception.' }),
  ),
  suite: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Suite. A guestroom category that implies both a bedroom area and a separate living area. There may or may not be full walls and doors separating the two areas, but regardless, they are very distinct. Does not mean a couch or chair in a bedroom.',
    }),
  ),
  suiteException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Suite exception.' }),
  ),
  tier: Schema.optionalKey(
    Schema.Literals(['UNIT_TIER_UNSPECIFIED', 'STANDARD_UNIT', 'DELUXE_UNIT']).annotate({
      description:
        'Tier. Classification of the unit based on available features/amenities. A non-standard tier is only permitted if at least one other unit type falls under the standard tier.',
    }),
  ),
  tierException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Tier exception.' }),
  ),
  totalLivingAreas: Schema.optionalKey(
    LivingAreaSchema.annotate({
      description: 'Features available in the living areas in the guest unit.',
    }),
  ),
  views: Schema.optionalKey(
    ViewsFromUnitSchema.annotate({ description: 'Views available from the guest unit itself.' }),
  ),
}).annotate({ description: 'Features and available amenities in the guest unit.' })

export type GuestUnitFeatures = Schema.Schema.Type<typeof GuestUnitFeaturesSchema>

export const GuestUnitTypeSchema = Schema.Struct({
  codes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Required. Unit or room code identifiers for a single GuestUnitType. Each code must be unique within a Lodging instance.',
    }),
  ),
  features: Schema.optionalKey(
    GuestUnitFeaturesSchema.annotate({
      description: 'Features and available amenities of the GuestUnitType.',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. Short, English label or name of the GuestUnitType. Target <50 chars.',
    }),
  ),
}).annotate({ description: 'A specific type of unit primarily defined by its features.' })

export type GuestUnitType = Schema.Schema.Type<typeof GuestUnitTypeSchema>

export const IncreasedFoodSafetySchema = Schema.Struct({
  diningAreasAdditionalSanitation: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Additional sanitation in dining areas.' }),
  ),
  diningAreasAdditionalSanitationException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Dining areas additional sanitation exception.' }),
  ),
  disposableFlatware: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Disposable flatware.' }),
  ),
  disposableFlatwareException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Disposable flatware exception.' }),
  ),
  foodPreparationAndServingAdditionalSafety: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Additional safety measures during food prep and serving.',
    }),
  ),
  foodPreparationAndServingAdditionalSafetyException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Food preparation and serving additional safety exception.' }),
  ),
  individualPackagedMeals: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Individually-packaged meals.' }),
  ),
  individualPackagedMealsException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Individual packaged meals exception.' }),
  ),
  singleUseFoodMenus: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Single-use menus.' }),
  ),
  singleUseFoodMenusException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Single use food menus exception.' }),
  ),
}).annotate({
  description: 'Increased food safety measures implemented by the hotel during COVID-19.',
})

export type IncreasedFoodSafety = Schema.Schema.Type<typeof IncreasedFoodSafetySchema>

export const MinimizedContactSchema = Schema.Struct({
  contactlessCheckinCheckout: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'No-contact check-in and check-out.' }),
  ),
  contactlessCheckinCheckoutException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Contactless check-in check-out exception.' }),
  ),
  digitalGuestRoomKeys: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Keyless mobile entry to guest rooms.' }),
  ),
  digitalGuestRoomKeysException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Digital guest room keys exception.' }),
  ),
  housekeepingScheduledRequestOnly: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Housekeeping scheduled by request only.' }),
  ),
  housekeepingScheduledRequestOnlyException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Housekeeping scheduled request only exception.' }),
  ),
  noHighTouchItemsCommonAreas: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'High-touch items, such as magazines, removed from common areas.',
    }),
  ),
  noHighTouchItemsCommonAreasException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'No high touch items common areas exception.' }),
  ),
  noHighTouchItemsGuestRooms: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'High-touch items, such as decorative pillows, removed from guest rooms.',
    }),
  ),
  noHighTouchItemsGuestRoomsException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'No high touch items guest rooms exception.' }),
  ),
  plasticKeycardsDisinfected: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Plastic key cards are disinfected or discarded.' }),
  ),
  plasticKeycardsDisinfectedException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Plastic keycards disinfected exception.' }),
  ),
  roomBookingsBuffer: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Buffer maintained between room bookings.' }),
  ),
  roomBookingsBufferException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Room bookings buffer exception.' }),
  ),
}).annotate({ description: 'Minimized contact measures implemented by the hotel during COVID-19.' })

export type MinimizedContact = Schema.Schema.Type<typeof MinimizedContactSchema>

export const PersonalProtectionSchema = Schema.Struct({
  commonAreasOfferSanitizingItems: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Hand-sanitizer and/or sanitizing wipes are offered in common areas.',
    }),
  ),
  commonAreasOfferSanitizingItemsException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Common areas offer sanitizing items exception.' }),
  ),
  faceMaskRequired: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Masks required on the property.' }),
  ),
  faceMaskRequiredException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Face mask required exception.' }),
  ),
  guestRoomHygieneKitsAvailable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'In-room hygiene kits with masks, hand sanitizer, and/or antibacterial wipes.',
    }),
  ),
  guestRoomHygieneKitsAvailableException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Guest room hygiene kits available exception.' }),
  ),
  protectiveEquipmentAvailable: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Masks and/or gloves available for guests.' }),
  ),
  protectiveEquipmentAvailableException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Protective equipment available exception.' }),
  ),
}).annotate({
  description: 'Personal protection measures implemented by the hotel during COVID-19.',
})

export type PersonalProtection = Schema.Schema.Type<typeof PersonalProtectionSchema>

export const PhysicalDistancingSchema = Schema.Struct({
  commonAreasPhysicalDistancingArranged: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Common areas arranged to maintain physical distancing.',
    }),
  ),
  commonAreasPhysicalDistancingArrangedException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Common areas physical distancing arranged exception.' }),
  ),
  physicalDistancingRequired: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Physical distancing required.' }),
  ),
  physicalDistancingRequiredException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Physical distancing required exception.' }),
  ),
  safetyDividers: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Safety dividers at front desk and other locations.' }),
  ),
  safetyDividersException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Safety dividers exception.' }),
  ),
  sharedAreasLimitedOccupancy: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Guest occupancy limited within shared facilities.' }),
  ),
  sharedAreasLimitedOccupancyException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Shared areas limited occupancy exception.' }),
  ),
  wellnessAreasHavePrivateSpaces: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Private spaces designated in spa and wellness areas.',
    }),
  ),
  wellnessAreasHavePrivateSpacesException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Wellness areas have private spaces exception.' }),
  ),
}).annotate({
  description: 'Physical distancing measures implemented by the hotel during COVID-19.',
})

export type PhysicalDistancing = Schema.Schema.Type<typeof PhysicalDistancingSchema>

export const HealthAndSafetySchema = Schema.Struct({
  enhancedCleaning: Schema.optionalKey(
    EnhancedCleaningSchema.annotate({
      description: 'Enhanced cleaning measures implemented by the hotel during COVID-19.',
    }),
  ),
  increasedFoodSafety: Schema.optionalKey(
    IncreasedFoodSafetySchema.annotate({
      description: 'Increased food safety measures implemented by the hotel during COVID-19.',
    }),
  ),
  minimizedContact: Schema.optionalKey(
    MinimizedContactSchema.annotate({
      description: 'Minimized contact measures implemented by the hotel during COVID-19.',
    }),
  ),
  personalProtection: Schema.optionalKey(
    PersonalProtectionSchema.annotate({
      description: 'Personal protection measures implemented by the hotel during COVID-19.',
    }),
  ),
  physicalDistancing: Schema.optionalKey(
    PhysicalDistancingSchema.annotate({
      description: 'Physical distancing measures implemented by the hotel during COVID-19.',
    }),
  ),
}).annotate({ description: 'Health and safety measures implemented by the hotel during COVID-19.' })

export type HealthAndSafety = Schema.Schema.Type<typeof HealthAndSafetySchema>

export const HousekeepingSchema = Schema.Struct({
  dailyHousekeeping: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Daily housekeeping. Guest units are cleaned by hotel staff daily during guest's stay.",
    }),
  ),
  dailyHousekeepingException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Daily housekeeping exception.' }),
  ),
  housekeepingAvailable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Housekeeping available. Guest units are cleaned by hotel staff during guest's stay. Schedule may vary from daily, weekly, or specific days of the week.",
    }),
  ),
  housekeepingAvailableException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Housekeeping available exception.' }),
  ),
  turndownService: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Turndown service. Hotel staff enters guest units to prepare the bed for sleep use. May or may not include some light housekeeping. May or may not include an evening snack or candy. Also known as evening service.',
    }),
  ),
  turndownServiceException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Turndown service exception.' }),
  ),
}).annotate({
  description:
    'Conveniences provided in guest units to facilitate an easier, more comfortable stay.',
})

export type Housekeeping = Schema.Schema.Type<typeof HousekeepingSchema>

export const LodgingMetadataSchema = Schema.Struct({
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The latest time at which the Lodging data is asserted to be true in the real world. This is not necessarily the time at which the request is made.',
    }),
  ),
}).annotate({ description: 'Metadata for the Lodging.' })

export type LodgingMetadata = Schema.Schema.Type<typeof LodgingMetadataSchema>

export const ParkingSchema = Schema.Struct({
  electricCarChargingStations: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Electric car charging stations. Electric power stations, usually located outdoors, into which guests plug their electric cars to receive a charge.',
    }),
  ),
  electricCarChargingStationsException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Electric car charging stations exception.' }),
  ),
  freeParking: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Free parking. The hotel allows the cars of guests to be parked for free. Parking facility may be an outdoor lot or an indoor garage, but must be onsite. Nearby parking does not apply. Parking may be performed by the guest or by hotel staff. Free parking must be available to all guests (limited conditions does not apply).',
    }),
  ),
  freeParkingException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Free parking exception.' }),
  ),
  freeSelfParking: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Free self parking. Guests park their own cars for free. Parking facility may be an outdoor lot or an indoor garage, but must be onsite. Nearby parking does not apply.',
    }),
  ),
  freeSelfParkingException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Free self parking exception.' }),
  ),
  freeValetParking: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Free valet parking. Hotel staff member parks the cars of guests. Parking with this service is free.',
    }),
  ),
  freeValetParkingException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Free valet parking exception.' }),
  ),
  parkingAvailable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Parking available. The hotel allows the cars of guests to be parked. Can be free or for a fee. Parking facility may be an outdoor lot or an indoor garage, but must be onsite. Nearby parking does not apply. Parking may be performed by the guest or by hotel staff.',
    }),
  ),
  parkingAvailableException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Parking available exception.' }),
  ),
  selfParkingAvailable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Self parking available. Guests park their own cars. Parking facility may be an outdoor lot or an indoor garage, but must be onsite. Nearby parking does not apply. Can be free or for a fee.',
    }),
  ),
  selfParkingAvailableException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Self parking available exception.' }),
  ),
  valetParkingAvailable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Valet parking available. Hotel staff member parks the cars of guests. Parking with this service can be free or for a fee.',
    }),
  ),
  valetParkingAvailableException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Valet parking available exception.' }),
  ),
}).annotate({ description: 'Parking options at the property.' })

export type Parking = Schema.Schema.Type<typeof ParkingSchema>

export const PetsSchema = Schema.Struct({
  catsAllowed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Cats allowed. Domesticated felines are permitted at the property and allowed to stay in the guest room of their owner. May or may not require a fee.',
    }),
  ),
  catsAllowedException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Cats allowed exception.' }),
  ),
  dogsAllowed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Dogs allowed. Domesticated canines are permitted at the property and allowed to stay in the guest room of their owner. May or may not require a fee.',
    }),
  ),
  dogsAllowedException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Dogs allowed exception.' }),
  ),
  petsAllowed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Pets allowed. Household animals are allowed at the property and in the specific guest room of their owner. May or may not include dogs, cats, reptiles and/or fish. May or may not require a fee. Service animals are not considered to be pets, so not governed by this policy.',
    }),
  ),
  petsAllowedException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Pets allowed exception.' }),
  ),
  petsAllowedFree: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Pets allowed free. Household animals are allowed at the property and in the specific guest room of their owner for free. May or may not include dogs, cats, reptiles, and/or fish.',
    }),
  ),
  petsAllowedFreeException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Pets allowed free exception.' }),
  ),
}).annotate({ description: 'Policies regarding guest-owned animals.' })

export type Pets = Schema.Schema.Type<typeof PetsSchema>

export const TimeOfDaySchema = Schema.Struct({
  hours: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
    }),
  ),
  minutes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Minutes of hour of day. Must be from 0 to 59.',
    }),
  ),
  nanos: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.',
    }),
  ),
  seconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
    }),
  ),
}).annotate({
  description:
    'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
})

export type TimeOfDay = Schema.Schema.Type<typeof TimeOfDaySchema>

export const PaymentOptionsSchema = Schema.Struct({
  cash: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Cash. The hotel accepts payment by paper/coin currency.',
    }),
  ),
  cashException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Cash exception.' }),
  ),
  cheque: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Cheque. The hotel accepts a printed document issued by the guest's bank in the guest's name as a form of payment.",
    }),
  ),
  chequeException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Cheque exception.' }),
  ),
  creditCard: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Credit card. The hotel accepts payment by a card issued by a bank or credit card company. Also known as charge card, debit card, bank card, or charge plate.',
    }),
  ),
  creditCardException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Credit card exception.' }),
  ),
  debitCard: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Debit card. The hotel accepts a bank-issued card that immediately deducts the charged funds from the guest's bank account upon processing.",
    }),
  ),
  debitCardException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Debit card exception.' }),
  ),
  mobileNfc: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Mobile nfc. The hotel has the compatible computer hardware terminal that reads and charges a payment app on the guest's smartphone without requiring the two devices to make physical contact. Also known as Apple Pay, Google Pay, Samsung Pay.",
    }),
  ),
  mobileNfcException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Mobile nfc exception.' }),
  ),
}).annotate({ description: 'Forms of payment accepted at the property.' })

export type PaymentOptions = Schema.Schema.Type<typeof PaymentOptionsSchema>

export const PoliciesSchema = Schema.Struct({
  allInclusiveAvailable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'All inclusive available. The hotel offers a rate option that includes the cost of the room, meals, activities, and other amenities that might otherwise be charged separately.',
    }),
  ),
  allInclusiveAvailableException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'All inclusive available exception.' }),
  ),
  allInclusiveOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'All inclusive only. The only rate option offered by the hotel is a rate that includes the cost of the room, meals, activities and other amenities that might otherwise be charged separately.',
    }),
  ),
  allInclusiveOnlyException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'All inclusive only exception.' }),
  ),
  checkinTime: Schema.optionalKey(
    TimeOfDaySchema.annotate({
      description:
        'Check-in time. The time of the day at which the hotel begins providing guests access to their unit at the beginning of their stay.',
    }),
  ),
  checkinTimeException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Check-in time exception.' }),
  ),
  checkoutTime: Schema.optionalKey(
    TimeOfDaySchema.annotate({
      description:
        "Check-out time. The time of the day on the last day of a guest's reserved stay at which the guest must vacate their room and settle their bill. Some hotels may offer late or early check out for a fee.",
    }),
  ),
  checkoutTimeException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Check-out time exception.' }),
  ),
  kidsStayFree: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Kids stay free. The children of guests are allowed to stay in the room/suite of a parent or adult without an additional fee. The policy may or may not stipulate a limit of the child's age or the overall number of children allowed.",
    }),
  ),
  kidsStayFreeException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Kids stay free exception.' }),
  ),
  maxChildAge: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Max child age. The hotel allows children up to a certain age to stay in the room/suite of a parent or adult without an additional fee.',
    }),
  ),
  maxChildAgeException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Max child age exception.' }),
  ),
  maxKidsStayFreeCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Max kids stay free count. The hotel allows a specific, defined number of children to stay in the room/suite of a parent or adult without an additional fee.',
    }),
  ),
  maxKidsStayFreeCountException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Max kids stay free count exception.' }),
  ),
  paymentOptions: Schema.optionalKey(
    PaymentOptionsSchema.annotate({ description: 'Forms of payment accepted at the property.' }),
  ),
  smokeFreeProperty: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Smoke free property. Smoking is not allowed inside the building, on balconies, or in outside spaces. Hotels that offer a designated area for guests to smoke are not considered smoke-free properties.',
    }),
  ),
  smokeFreePropertyException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Smoke free property exception.' }),
  ),
}).annotate({ description: 'Property rules that impact guests.' })

export type Policies = Schema.Schema.Type<typeof PoliciesSchema>

export const PoolsSchema = Schema.Struct({
  adultPool: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Adult pool. A pool restricted for use by adults only. Can be indoors or outdoors.',
    }),
  ),
  adultPoolException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Adult pool exception.' }),
  ),
  hotTub: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Hot tub. A man-made pool containing bubbling water maintained at a higher temperature and circulated by aerating jets for the purpose of soaking, relaxation and hydrotherapy. Can be indoors or outdoors. Not used for active swimming. Also known as Jacuzzi. Hot tub must be in a common area where all guests can access it. Does not apply to room-specific hot tubs that are only accessible to guest occupying that room.',
    }),
  ),
  hotTubException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Hot tub exception.' }),
  ),
  indoorPool: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indoor pool. A pool located inside the hotel and available for guests to use for swimming and/or soaking. Use may or may not be restricted to adults and/or children.',
    }),
  ),
  indoorPoolException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Indoor pool exception.' }),
  ),
  indoorPoolsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Indoor pools count. The sum of all indoor pools at the hotel.',
    }),
  ),
  indoorPoolsCountException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Indoor pools count exception.' }),
  ),
  lazyRiver: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Lazy river. A man-made pool or several interconnected recreational pools built to mimic the shape and current of a winding river where guests float in the water on inflated rubber tubes. Can be indoors or outdoors.',
    }),
  ),
  lazyRiverException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Lazy river exception.' }),
  ),
  lifeguard: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Lifeguard. A trained member of the hotel staff stationed by the hotel's indoor or outdoor swimming area and responsible for the safety of swimming guests.",
    }),
  ),
  lifeguardException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Lifeguard exception.' }),
  ),
  outdoorPool: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Outdoor pool. A pool located outside on the grounds of the hotel and available for guests to use for swimming, soaking or recreation. Use may or may not be restricted to adults and/or children.',
    }),
  ),
  outdoorPoolException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Outdoor pool exception.' }),
  ),
  outdoorPoolsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Outdoor pools count. The sum of all outdoor pools at the hotel.',
    }),
  ),
  outdoorPoolsCountException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Outdoor pools count exception.' }),
  ),
  pool: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Pool. The presence of a pool, either indoors or outdoors, for guests to use for swimming and/or soaking. Use may or may not be restricted to adults and/or children.',
    }),
  ),
  poolException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Pool exception.' }),
  ),
  poolsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Pools count. The sum of all pools at the hotel.',
    }),
  ),
  poolsCountException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Pools count exception.' }),
  ),
  wadingPool: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Wading pool. A shallow pool designed for small children to play in. Can be indoors or outdoors. Also known as kiddie pool.',
    }),
  ),
  wadingPoolException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Wading pool exception.' }),
  ),
  waterPark: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Water park. An aquatic recreation area with a large pool or series of pools that has features such as a water slide or tube, wavepool, fountains, rope swings, and/or obstacle course. Can be indoors or outdoors. Also known as adventure pool.',
    }),
  ),
  waterParkException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Water park exception.' }),
  ),
  waterslide: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Waterslide. A continuously wetted chute positioned by an indoor or outdoor pool which people slide down into the water.',
    }),
  ),
  waterslideException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Waterslide exception.' }),
  ),
  wavePool: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Wave pool. A large indoor or outdoor pool with a machine that produces water currents to mimic the ocean's crests.",
    }),
  ),
  wavePoolException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Wave pool exception.' }),
  ),
}).annotate({
  description: 'Swimming pool or recreational water facilities available at the hotel.',
})

export type Pools = Schema.Schema.Type<typeof PoolsSchema>

export const PropertySchema = Schema.Struct({
  builtYear: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Built year. The year that construction of the property was completed.',
    }),
  ),
  builtYearException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Built year exception.' }),
  ),
  floorsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Floors count. The number of stories the building has from the ground floor to the top floor that are accessible to guests.',
    }),
  ),
  floorsCountException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Floors count exception.' }),
  ),
  lastRenovatedYear: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Last renovated year. The year when the most recent renovation of the property was completed. Renovation may include all or any combination of the following: the units, the public spaces, the exterior, or the interior.',
    }),
  ),
  lastRenovatedYearException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Last renovated year exception.' }),
  ),
  roomsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Rooms count. The total number of rooms and suites bookable by guests for an overnight stay. Does not include event space, public spaces, conference rooms, fitness rooms, business centers, spa, salon, restaurants/bars, or shops.',
    }),
  ),
  roomsCountException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Rooms count exception.' }),
  ),
}).annotate({
  description:
    "General factual information about the property's physical structure and important dates.",
})

export type Property = Schema.Schema.Type<typeof PropertySchema>

export const LanguageSpokenSchema = Schema.Struct({
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The BCP-47 language code for the spoken language. Currently accepted codes: ar, de, en, es, fil, fr, hi, id, it, ja, ko, nl, pt, ru, vi, yue, zh.',
    }),
  ),
  spoken: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'At least one member of the staff can speak the language.',
    }),
  ),
  spokenException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Spoken exception.' }),
  ),
}).annotate({ description: 'Language spoken by at least one staff member.' })

export type LanguageSpoken = Schema.Schema.Type<typeof LanguageSpokenSchema>

export const ServicesSchema = Schema.Struct({
  baggageStorage: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Baggage storage. A provision for guests to leave their bags at the hotel when they arrive for their stay before the official check-in time. May or may not apply for guests who wish to leave their bags after check-out and before departing the locale. Also known as bag dropoff.',
    }),
  ),
  baggageStorageException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Baggage storage exception.' }),
  ),
  concierge: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Concierge. Hotel staff member(s) responsible for facilitating an easy, comfortable stay through making reservations for meals, sourcing theater tickets, arranging tours, finding a doctor, making recommendations, and answering questions.',
    }),
  ),
  conciergeException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Concierge exception.' }),
  ),
  convenienceStore: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Convenience store. A shop at the hotel primarily selling snacks, drinks, non-prescription medicines, health and beauty aids, magazines and newspapers.',
    }),
  ),
  convenienceStoreException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Convenience store exception.' }),
  ),
  currencyExchange: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Currency exchange. A staff member or automated machine tasked with the transaction of providing the native currency of the hotel's locale in exchange for the foreign currency provided by a guest.",
    }),
  ),
  currencyExchangeException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Currency exchange exception.' }),
  ),
  elevator: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Elevator. A passenger elevator that transports guests from one story to another. Also known as lift.',
    }),
  ),
  elevatorException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Elevator exception.' }),
  ),
  frontDesk: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Front desk. A counter or desk in the lobby or the immediate interior of the hotel where a member of the staff greets guests and processes the information related to their stay (including check-in and check-out). May or may not be manned and open 24/7.',
    }),
  ),
  frontDeskException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Front desk exception.' }),
  ),
  fullServiceLaundry: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Full service laundry. Laundry and dry cleaning facilitated and handled by the hotel on behalf of the guest. Does not include the provision for guests to do their own laundry in on-site machines.',
    }),
  ),
  fullServiceLaundryException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Full service laundry exception.' }),
  ),
  giftShop: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Gift shop. An on-site store primarily selling souvenirs, mementos and other gift items. May or may not also sell sundries, magazines and newspapers, clothing, or snacks.',
    }),
  ),
  giftShopException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Gift shop exception.' }),
  ),
  languagesSpoken: Schema.optionalKey(
    Schema.Array(LanguageSpokenSchema).annotate({
      description: 'Languages spoken by at least one staff member.',
    }),
  ),
  selfServiceLaundry: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Self service laundry. On-site clothes washers and dryers accessible to guests for the purpose of washing and drying their own clothes. May or may not require payment to use the machines.',
    }),
  ),
  selfServiceLaundryException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Self service laundry exception.' }),
  ),
  socialHour: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Social hour. A reception with complimentary soft drinks, tea, coffee, wine and/or cocktails in the afternoon or evening. Can be hosted by hotel staff or guests may serve themselves. Also known as wine hour. The availability of coffee/tea in the lobby throughout the day does not constitute a social or wine hour.',
    }),
  ),
  socialHourException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Social hour exception.' }),
  ),
  twentyFourHourFrontDesk: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '24hr front desk. Front desk is staffed 24 hours a day.',
    }),
  ),
  twentyFourHourFrontDeskException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: '24hr front desk exception.' }),
  ),
  wakeUpCalls: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Wake up calls. By direction of the guest, a hotel staff member will phone the guest unit at the requested hour. Also known as morning call.',
    }),
  ),
  wakeUpCallsException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Wake up calls exception.' }),
  ),
}).annotate({
  description:
    'Conveniences or help provided by the property to facilitate an easier, more comfortable stay.',
})

export type Services = Schema.Schema.Type<typeof ServicesSchema>

export const SustainabilityCertificationsSchema = Schema.Struct({
  breeamCertification: Schema.optionalKey(
    Schema.Literals([
      'BREEAM_CERTIFICATION_UNSPECIFIED',
      'NO_BREEAM_CERTIFICATION',
      'BREEAM_PASS',
      'BREEAM_GOOD',
      'BREEAM_VERY_GOOD',
      'BREEAM_EXCELLENT',
      'BREEAM_OUTSTANDING',
    ]).annotate({ description: 'BREEAM certification.' }),
  ),
  breeamCertificationException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'BREEAM certification exception.' }),
  ),
  ecoCertifications: Schema.optionalKey(
    Schema.Array(EcoCertificationSchema).annotate({
      description: 'The eco certificates awarded to the hotel.',
    }),
  ),
  leedCertification: Schema.optionalKey(
    Schema.Literals([
      'LEED_CERTIFICATION_UNSPECIFIED',
      'NO_LEED_CERTIFICATION',
      'LEED_CERTIFIED',
      'LEED_SILVER',
      'LEED_GOLD',
      'LEED_PLATINUM',
    ]).annotate({
      description:
        'LEED certification. Deprecated: this field is no longer populated. LEED certification status is now provided directly by USGBC.',
    }),
  ),
  leedCertificationException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({
      description:
        'LEED certification exception. Deprecated: this field is no longer populated. LEED certification status is now provided directly by USGBC.',
    }),
  ),
}).annotate({ description: 'Sustainability certifications the hotel has been awarded.' })

export type SustainabilityCertifications = Schema.Schema.Type<
  typeof SustainabilityCertificationsSchema
>

export const SustainableSourcingSchema = Schema.Struct({
  ecoFriendlyToiletries: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Eco friendly toiletries. Soap, shampoo, lotion, and other toiletries provided for guests have a nationally or internationally recognized sustainability certification, such as USDA Organic, EU Organic, or cruelty-free.',
    }),
  ),
  ecoFriendlyToiletriesException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Eco friendly toiletries exception.' }),
  ),
  locallySourcedFoodAndBeverages: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Locally sourced food and beverages. Property sources locally in order to lower the environmental footprint from reduced transportation and to stimulate the local economy. Products produced less than 62 miles from the establishment are normally considered as locally produced.',
    }),
  ),
  locallySourcedFoodAndBeveragesException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Locally sourced food and beverages exception.' }),
  ),
  organicCageFreeEggs: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Organic cage free eggs. The property sources 100% certified organic and cage-free eggs (shell, liquid, and egg products). Cage-free means hens are able to walk, spread their wings and lay their eggs in nests).',
    }),
  ),
  organicCageFreeEggsException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Organic cage free eggs exception.' }),
  ),
  organicFoodAndBeverages: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Organic food and beverages. At least 25% of food and beverages, by spend, are certified organic. Organic means products that are certified to one of the organic standard listed in the IFOAM family of standards. Qualifying certifications include USDA Organic and EU Organic, among others.',
    }),
  ),
  organicFoodAndBeveragesException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Organic food and beverages exception.' }),
  ),
  responsiblePurchasingPolicy: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Responsible purchasing policy. The property has a responsible procurement policy in place. Responsible means integration of social, ethical, and/or environmental performance factors into the procurement process when selecting suppliers.',
    }),
  ),
  responsiblePurchasingPolicyException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Responsible purchasing policy exception.' }),
  ),
  responsiblySourcesSeafood: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Responsibly sources seafood. The property does not source seafood from the Monterey Bay Aquarium Seafood Watch "avoid" list, and must sustainably source seafood listed as "good alternative," "eco-certified," and "best choice". The property has a policy outlining a commitment to source Marine Stewardship Council (MSC) and/or Aquaculture Stewardship Council (ASC) Chain of Custody certified seafood.',
    }),
  ),
  responsiblySourcesSeafoodException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Responsibly sources seafood exception.' }),
  ),
  veganMeals: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Vegan meals. The property provides vegan menu options for guests. Vegan food does not contain animal products or byproducts.',
    }),
  ),
  veganMealsException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Vegan meals exception.' }),
  ),
  vegetarianMeals: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Vegetarian meals. The property provides vegetarian menu options for guests. Vegetarian food does not contain meat, poultry, fish, or seafood.',
    }),
  ),
  vegetarianMealsException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Vegetarian meals exception.' }),
  ),
}).annotate({ description: 'Sustainable sourcing practices implemented at the hotel.' })

export type SustainableSourcing = Schema.Schema.Type<typeof SustainableSourcingSchema>

export const WasteReductionSchema = Schema.Struct({
  compostableFoodContainersAndCutlery: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Compostable food containers and cutlery. 100% of food service containers and to-go cutlery are compostable, and reusable utensils are offered wherever possible. Compostable materials are capable of undergoing biological decomposition in a compost site, such that material is not visually distinguishable and breaks down into carbon dioxide, water, inorganic compounds, and biomass.',
    }),
  ),
  compostableFoodContainersAndCutleryException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Compostable food containers and cutlery exception.' }),
  ),
  compostsExcessFood: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Composts excess food. The property has a program and/or policy for diverting waste from landfill by composting food and yard waste, either through compost collection and off-site processing or on-site compost processing.',
    }),
  ),
  compostsExcessFoodException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Composts excess food exception.' }),
  ),
  donatesExcessFood: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Donates excess food. The property has a program and/or policy for diverting waste from landfill that may include efforts to donate for human consumption or divert food for animal feed.',
    }),
  ),
  donatesExcessFoodException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Donates excess food exception.' }),
  ),
  foodWasteReductionProgram: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Food waste reduction program. The property has established a food waste reduction and donation program, aiming to reduce food waste by half. These programs typically use tools such as the Hotel Kitchen Toolkit and others to track waste and measure progress.',
    }),
  ),
  foodWasteReductionProgramException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Food waste reduction program exception.' }),
  ),
  noSingleUsePlasticStraws: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'No single use plastic straws. The property bans single-use plastic straws.',
    }),
  ),
  noSingleUsePlasticStrawsException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'No single use plastic straws exception.' }),
  ),
  noSingleUsePlasticWaterBottles: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'No single use plastic water bottles. The property bans single-use plastic water bottles.',
    }),
  ),
  noSingleUsePlasticWaterBottlesException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'No single use plastic water bottles exception.' }),
  ),
  noStyrofoamFoodContainers: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'No styrofoam food containers. The property eliminates the use of Styrofoam in disposable food service items.',
    }),
  ),
  noStyrofoamFoodContainersException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'No styrofoam food containers exception.' }),
  ),
  recyclingProgram: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Recycling program. The property has a recycling program, aligned with LEED waste requirements, and a policy outlining efforts to send less than 50% of waste to landfill. The recycling program includes storage locations for recyclable materials, including mixed paper, corrugated cardboard, glass, plastics, and metals.',
    }),
  ),
  recyclingProgramException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Recycling program exception.' }),
  ),
  refillableToiletryContainers: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Refillable toiletry containers. The property has replaced miniature individual containers with refillable amenity dispensers for shampoo, conditioner, soap, and lotion.',
    }),
  ),
  refillableToiletryContainersException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Refillable toiletry containers exception.' }),
  ),
  safelyDisposesBatteries: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Safely disposes batteries. The property safely stores and disposes batteries.',
    }),
  ),
  safelyDisposesBatteriesException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Safely disposes batteries exception.' }),
  ),
  safelyDisposesElectronics: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Safely disposes electronics. The property has a reputable recycling program that keeps hazardous electronic parts and chemical compounds out of landfills, dumps and other unauthorized abandonment sites, and recycles/reuses applicable materials. (e.g. certified electronics recyclers).',
    }),
  ),
  safelyDisposesElectronicsException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Safely disposes electronics exception.' }),
  ),
  safelyDisposesLightbulbs: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Safely disposes lightbulbs. The property safely stores and disposes lightbulbs.',
    }),
  ),
  safelyDisposesLightbulbsException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Safely disposes lightbulbs exception.' }),
  ),
  safelyHandlesHazardousSubstances: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Safely handles hazardous substances. The property has a hazardous waste management program aligned wit GreenSeal and LEED requirements, and meets all regulatory requirements for hazardous waste disposal and recycling. Hazardous means substances that are classified as "hazardous" by an authoritative body (such as OSHA or DOT), are labeled with signal words such as "Danger," "Caution," "Warning," or are flammable, corrosive, or ignitable. Requirements include: - The property shall maintain records of the efforts it has made to replace the hazardous substances it uses with less hazardous alternatives. - An inventory of the hazardous materials stored on-site. - Products intended for cleaning, dishwashing, laundry, and pool maintenance shall be stored in clearly labeled containers. These containers shall be checked regularly for leaks, and replaced a necessary. - Spill containment devices shall be installed to collect spills, drips, or leaching of chemicals.',
    }),
  ),
  safelyHandlesHazardousSubstancesException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Safely handles hazardous substances exception.' }),
  ),
  soapDonationProgram: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Soap donation program. The property participates in a soap donation program such as Clean the World or something similar.',
    }),
  ),
  soapDonationProgramException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Soap donation program exception.' }),
  ),
  toiletryDonationProgram: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Toiletry donation program. The property participates in a toiletry donation program such as Clean the World or something similar.',
    }),
  ),
  toiletryDonationProgramException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Toiletry donation program exception.' }),
  ),
  waterBottleFillingStations: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Water bottle filling stations. The property offers water stations throughout the building for guest use.',
    }),
  ),
  waterBottleFillingStationsException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Water bottle filling stations exception.' }),
  ),
}).annotate({ description: 'Waste reduction practices implemented at the hotel.' })

export type WasteReduction = Schema.Schema.Type<typeof WasteReductionSchema>

export const WaterConservationSchema = Schema.Struct({
  independentOrganizationAuditsWaterUse: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Independent organization audits water use. The property conducts a water conservation audit every 5 years, the results of which are either verified by a third-party and/or published in external communications. A water conservation audit is a detailed assessment of the facility, providing recommendations to existing operations and procedures to improve water efficiency, available incentives or rebates, and opportunities for improvements through renovations or upgrades. Examples of organizations who conduct credible third party audits include: Engie Impact, and local utility providers (they often provide energy and water audits).',
    }),
  ),
  independentOrganizationAuditsWaterUseException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Independent organization audits water use exception.' }),
  ),
  linenReuseProgram: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Linen reuse program. The property offers a linen reuse program.',
    }),
  ),
  linenReuseProgramException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Linen reuse program exception.' }),
  ),
  towelReuseProgram: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Towel reuse program. The property offers a towel reuse program.',
    }),
  ),
  towelReuseProgramException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Towel reuse program exception.' }),
  ),
  waterSavingShowers: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Water saving showers. All of the property's guest rooms have shower heads that use no more than 2.0 gallons per minute (gpm).",
    }),
  ),
  waterSavingShowersException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Water saving showers exception.' }),
  ),
  waterSavingSinks: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Water saving sinks. All of the property's guest rooms have bathroom faucets that use a maximum of 1.5 gallons per minute (gpm), public restroom faucets do not exceed 0.5 gpm, and kitchen faucets (excluding faucets used exclusively for filling operations) do not exceed 2.2 gpm.",
    }),
  ),
  waterSavingSinksException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Water saving sinks exception.' }),
  ),
  waterSavingToilets: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Water saving toilets. All of the property's toilets use 1.6 gallons per flush, or less.",
    }),
  ),
  waterSavingToiletsException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Water saving toilets exception.' }),
  ),
}).annotate({ description: 'Water conservation practices implemented at the hotel.' })

export type WaterConservation = Schema.Schema.Type<typeof WaterConservationSchema>

export const SustainabilitySchema = Schema.Struct({
  energyEfficiency: Schema.optionalKey(
    EnergyEfficiencySchema.annotate({
      description: 'Energy efficiency practices implemented at the hotel.',
    }),
  ),
  sustainabilityCertifications: Schema.optionalKey(
    SustainabilityCertificationsSchema.annotate({
      description: 'Sustainability certifications the hotel has been awarded.',
    }),
  ),
  sustainableSourcing: Schema.optionalKey(
    SustainableSourcingSchema.annotate({
      description: 'Sustainable sourcing practices implemented at the hotel.',
    }),
  ),
  wasteReduction: Schema.optionalKey(
    WasteReductionSchema.annotate({
      description: 'Waste reduction practices implemented at the hotel.',
    }),
  ),
  waterConservation: Schema.optionalKey(
    WaterConservationSchema.annotate({
      description: 'Water conservation practices implemented at the hotel.',
    }),
  ),
}).annotate({ description: 'Sustainability practices implemented at the hotel.' })

export type Sustainability = Schema.Schema.Type<typeof SustainabilitySchema>

export const TransportationSchema = Schema.Struct({
  airportShuttle: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Airport shuttle. The hotel provides guests with a chauffeured van or bus to and from the airport. Can be free or for a fee. Guests may share the vehicle with other guests unknown to them. Applies if the hotel has a third-party shuttle service (office/desk etc.) within the hotel. As long as hotel provides this service, it doesn't matter if it's directly with them or a third party they work with. Does not apply if guest has to coordinate with an entity outside/other than the hotel.",
    }),
  ),
  airportShuttleException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Airport shuttle exception.' }),
  ),
  carRentalOnProperty: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Car rental on property. A branch of a rental car company with a processing desk in the hotel. Available cars for rent may be awaiting at the hotel or in a nearby lot.',
    }),
  ),
  carRentalOnPropertyException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Car rental on property exception.' }),
  ),
  freeAirportShuttle: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Free airport shuttle. Airport shuttle is free to guests. Must be free to all guests without any conditions.',
    }),
  ),
  freeAirportShuttleException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Free airport shuttle exception.' }),
  ),
  freePrivateCarService: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Free private car service. Private chauffeured car service is free to guests.',
    }),
  ),
  freePrivateCarServiceException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Free private car service exception.' }),
  ),
  localShuttle: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Local shuttle. A car, van or bus provided by the hotel to transport guests to destinations within a specified range of distance around the hotel. Usually shopping and/or convention centers, downtown districts, or beaches. Can be free or for a fee.',
    }),
  ),
  localShuttleException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Local shuttle exception.' }),
  ),
  privateCarService: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Private car service. Hotel provides a private chauffeured car to transport guests to destinations. Passengers in the car are either alone or are known to one another and have requested the car together. Service can be free or for a fee and travel distance is usually limited to a specific range. Not a taxi.',
    }),
  ),
  privateCarServiceException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Private car service exception.' }),
  ),
  transfer: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Transfer. Hotel provides a shuttle service or car service to take guests to and from the nearest airport or train station. Can be free or for a fee. Guests may share the vehicle with other guests unknown to them.',
    }),
  ),
  transferException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Transfer exception.' }),
  ),
}).annotate({ description: 'Vehicles or vehicular services facilitated or owned by the property.' })

export type Transportation = Schema.Schema.Type<typeof TransportationSchema>

export const WellnessSchema = Schema.Struct({
  doctorOnCall: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Doctor on call. The hotel has a contract with a medical professional who provides services to hotel guests should they fall ill during their stay. The doctor may or may not have an on-site office or be at the hotel at all times.',
    }),
  ),
  doctorOnCallException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Doctor on call exception.' }),
  ),
  ellipticalMachine: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Elliptical machine. An electric, stationary fitness machine with pedals that simulates climbing, walking or running and provides a user-controlled range of speeds and tensions. May not have arm-controlled levers to work out the upper body as well. Commonly found in a gym, fitness room, health center, or health club.',
    }),
  ),
  ellipticalMachineException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Elliptical machine exception.' }),
  ),
  fitnessCenter: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Fitness center. A room or building at the hotel containing equipment to promote physical activity, such as treadmills, elliptical machines, stationary bikes, weight machines, free weights, and/or stretching mats. Use of the fitness center can be free or for a fee. May or may not be staffed. May or may not offer instructor-led classes in various styles of physical conditioning. May or may not be open 24/7. May or may not include locker rooms and showers. Also known as health club, gym, fitness room, health center.',
    }),
  ),
  fitnessCenterException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Fitness center exception.' }),
  ),
  freeFitnessCenter: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Free fitness center. Guests may use the fitness center for free.',
    }),
  ),
  freeFitnessCenterException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Free fitness center exception.' }),
  ),
  freeWeights: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Free weights. Individual handheld fitness equipment of varied weights used for upper body strength training or bodybuilding. Also known as barbells, dumbbells, or kettlebells. Often stored on a rack with the weights arranged from light to heavy. Commonly found in a gym, fitness room, health center, or health club.',
    }),
  ),
  freeWeightsException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Free weights exception.' }),
  ),
  massage: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Massage. A service provided by a trained massage therapist involving the physical manipulation of a guest's muscles in order to achieve relaxation or pain relief.",
    }),
  ),
  massageException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Massage exception.' }),
  ),
  salon: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Salon. A room at the hotel where professionals provide hair styling services such as shampooing, blow drying, hair dos, hair cutting and hair coloring. Also known as hairdresser or beauty salon.',
    }),
  ),
  salonException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Salon exception.' }),
  ),
  sauna: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Sauna. A wood-paneled room heated to a high temperature where guests sit on built-in wood benches for the purpose of perspiring and relaxing their muscles. Can be dry or slightly wet heat. Not a steam room.',
    }),
  ),
  saunaException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Sauna exception.' }),
  ),
  spa: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Spa. A designated area, room or building at the hotel offering health and beauty treatment through such means as steam baths, exercise equipment, and massage. May also offer facials, nail care, and hair care. Services are usually available by appointment and for an additional fee. Does not apply if hotel only offers a steam room; must offer other beauty and/or health treatments as well.',
    }),
  ),
  spaException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Spa exception.' }),
  ),
  treadmill: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Treadmill. An electric stationary fitness machine that simulates a moving path to promote walking or running within a range of user-controlled speeds and inclines. Also known as running machine. Commonly found in a gym, fitness room, health center, or health club.',
    }),
  ),
  treadmillException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Treadmill exception.' }),
  ),
  weightMachine: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Weight machine. Non-electronic fitness equipment designed for the user to target the exertion of different muscles. Usually incorporates a padded seat, a stack of flat weights and various bars and pulleys. May be designed for toning a specific part of the body or may involve different user-controlled settings, hardware and pulleys so as to provide an overall workout in one machine. Commonly found in a gym, fitness center, fitness room, or health club.',
    }),
  ),
  weightMachineException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Weight machine exception.' }),
  ),
}).annotate({
  description:
    'Guest facilities at the property to promote or maintain health, beauty, and fitness.',
})

export type Wellness = Schema.Schema.Type<typeof WellnessSchema>

export const LodgingSchema = Schema.Struct({
  accessibility: Schema.optionalKey(
    AccessibilitySchema.annotate({
      description:
        'Physical adaptations made to the property in consideration of varying levels of human physical ability.',
    }),
  ),
  activities: Schema.optionalKey(
    ActivitiesSchema.annotate({
      description: 'Amenities and features related to leisure and play.',
    }),
  ),
  allUnits: Schema.optionalKey(
    GuestUnitFeaturesSchema.annotate({
      description: 'Output only. All units on the property have at least these attributes.',
      readOnly: true,
    }),
  ),
  business: Schema.optionalKey(
    BusinessSchema.annotate({
      description: 'Features of the property of specific interest to the business traveler.',
    }),
  ),
  commonLivingArea: Schema.optionalKey(
    LivingAreaSchema.annotate({
      description: 'Features of the shared living areas available in this Lodging.',
    }),
  ),
  connectivity: Schema.optionalKey(
    ConnectivitySchema.annotate({
      description:
        'The ways in which the property provides guests with the ability to access the internet.',
    }),
  ),
  families: Schema.optionalKey(
    FamiliesSchema.annotate({
      description: 'Services and amenities for families and young guests.',
    }),
  ),
  foodAndDrink: Schema.optionalKey(
    FoodAndDrinkSchema.annotate({
      description: 'Meals, snacks, and beverages available at the property.',
    }),
  ),
  guestUnits: Schema.optionalKey(
    Schema.Array(GuestUnitTypeSchema).annotate({
      description: 'Individual GuestUnitTypes that are available in this Lodging.',
    }),
  ),
  healthAndSafety: Schema.optionalKey(
    HealthAndSafetySchema.annotate({
      description: 'Health and safety measures implemented by the hotel during COVID-19.',
    }),
  ),
  housekeeping: Schema.optionalKey(
    HousekeepingSchema.annotate({
      description:
        'Conveniences provided in guest units to facilitate an easier, more comfortable stay.',
    }),
  ),
  metadata: Schema.optionalKey(
    LodgingMetadataSchema.annotate({ description: 'Required. Metadata for the lodging.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Google identifier for this location in the form: `locations/{location_id}/lodging`',
    }),
  ),
  parking: Schema.optionalKey(
    ParkingSchema.annotate({ description: 'Parking options at the property.' }),
  ),
  pets: Schema.optionalKey(
    PetsSchema.annotate({ description: 'Policies regarding guest-owned animals.' }),
  ),
  policies: Schema.optionalKey(
    PoliciesSchema.annotate({ description: 'Property rules that impact guests.' }),
  ),
  pools: Schema.optionalKey(
    PoolsSchema.annotate({
      description: 'Swimming pool or recreational water facilities available at the hotel.',
    }),
  ),
  property: Schema.optionalKey(
    PropertySchema.annotate({
      description:
        "General factual information about the property's physical structure and important dates.",
    }),
  ),
  services: Schema.optionalKey(
    ServicesSchema.annotate({
      description:
        'Conveniences or help provided by the property to facilitate an easier, more comfortable stay.',
    }),
  ),
  someUnits: Schema.optionalKey(
    GuestUnitFeaturesSchema.annotate({
      description: 'Output only. Some units on the property have as much as these attributes.',
      readOnly: true,
    }),
  ),
  sustainability: Schema.optionalKey(
    SustainabilitySchema.annotate({
      description: 'Sustainability practices implemented at the hotel.',
    }),
  ),
  transportation: Schema.optionalKey(
    TransportationSchema.annotate({
      description: 'Vehicles or vehicular services facilitated or owned by the property.',
    }),
  ),
  wellness: Schema.optionalKey(
    WellnessSchema.annotate({
      description:
        'Guest facilities at the property to promote or maintain health, beauty, and fitness.',
    }),
  ),
}).annotate({ description: 'Lodging of a location that provides accomodations.' })

export type Lodging = Schema.Schema.Type<typeof LodgingSchema>

export const GetGoogleUpdatedLodgingResponseSchema = Schema.Struct({
  diffMask: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The fields in the Lodging that have been updated by Google. Repeated field items are not individually specified.',
    }),
  ),
  lodging: Schema.optionalKey(
    LodgingSchema.annotate({ description: 'Required. The Google updated Lodging.' }),
  ),
}).annotate({ description: 'Response message for LodgingService.GetGoogleUpdatedLodging' })

export type GetGoogleUpdatedLodgingResponse = Schema.Schema.Type<
  typeof GetGoogleUpdatedLodgingResponseSchema
>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

export const getV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      readMask: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(LodgingSchema),
})

export const patchV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(LodgingSchema),
  response: Schema.toStandardSchemaV1(LodgingSchema),
})

export const getV1NameGetGoogleUpdatedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      readMask: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetGoogleUpdatedLodgingResponseSchema),
})
