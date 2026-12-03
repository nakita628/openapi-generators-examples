import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AccessibilitySchema = type({
  'mobilityAccessible?': type('boolean').describe(
    'Mobility accessible. Throughout the property there are physical adaptations to ease the stay of a person in a wheelchair, such as auto-opening doors, wide elevators, wide bathrooms or ramps.',
  ),
  'mobilityAccessibleElevator?': type('boolean').describe(
    'Mobility accessible elevator. A lift that transports people from one level to another and is built to accommodate a wheelchair-using passenger owing to the width of its doors and placement of call buttons.',
  ),
  'mobilityAccessibleElevatorException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Mobility accessible elevator exception.'),
  'mobilityAccessibleException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Mobility accessible exception.'),
  'mobilityAccessibleParking?': type('boolean').describe(
    'Mobility accessible parking. The presence of a marked, designated area of prescribed size in which only registered, labeled vehicles transporting a person with physical challenges may park.',
  ),
  'mobilityAccessibleParkingException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Mobility accessible parking exception.'),
  'mobilityAccessiblePool?': type('boolean').describe(
    'Mobility accessible pool. A swimming pool equipped with a mechanical chair that can be lowered and raised for the purpose of moving physically challenged guests into and out of the pool. May be powered by electricity or water. Also known as pool lift.',
  ),
  'mobilityAccessiblePoolException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Mobility accessible pool exception.'),
}).describe(
  'Physical adaptations made to the property in consideration of varying levels of human physical ability.',
)

export type Accessibility = typeof AccessibilitySchema.infer

export const ActivitiesSchema = type({
  'beachAccess?': type('boolean').describe(
    "Beach access. The hotel property is in close proximity to a beach and offers a way to get to that beach. This can include a route to the beach such as stairs down if hotel is on a bluff, or a short trail. Not the same as beachfront (with beach access, the hotel's proximity is close to but not right on the beach).",
  ),
  'beachAccessException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Beach access exception.'),
  'beachFront?': type('boolean').describe(
    'Breach front. The hotel property is physically located on the beach alongside an ocean, sea, gulf, or bay. It is not on a lake, river, stream, or pond. The hotel is not separated from the beach by a public road allowing vehicular, pedestrian, or bicycle traffic.',
  ),
  'beachFrontException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Beach front exception.'),
  'bicycleRental?': type('boolean').describe(
    'Bicycle rental. The hotel owns bicycles that it permits guests to borrow and use. Can be free or for a fee.',
  ),
  'bicycleRentalException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Bicycle rental exception.'),
  'boutiqueStores?': type('boolean').describe(
    'Boutique stores. There are stores selling clothing, jewelry, art and decor either on hotel premises or very close by. Does not refer to the hotel gift shop or convenience store.',
  ),
  'boutiqueStoresException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Boutique stores exception.'),
  'casino?': type('boolean').describe(
    'Casino. A space designated for gambling and gaming featuring croupier-run table and card games, as well as electronic slot machines. May be on hotel premises or located nearby.',
  ),
  'casinoException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Casino exception.'),
  'freeBicycleRental?': type('boolean').describe(
    'Free bicycle rental. The hotel owns bicycles that it permits guests to borrow and use for free.',
  ),
  'freeBicycleRentalException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Free bicycle rental exception.'),
  'freeWatercraftRental?': type('boolean').describe(
    'Free watercraft rental. The hotel owns watercraft that it permits guests to borrow and use for free.',
  ),
  'freeWatercraftRentalException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Free Watercraft rental exception.'),
  'gameRoom?': type('boolean').describe(
    'Game room. There is a room at the hotel containing electronic machines for play such as pinball, prize machines, driving simulators, and other items commonly found at a family fun center or arcade. May also include non-electronic games like pool, foosball, darts, and more. May or may not be designed for children. Also known as arcade, fun room, or family fun center.',
  ),
  'gameRoomException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Game room exception.'),
  'golf?': type('boolean').describe(
    'Golf. There is a golf course on hotel grounds or there is a nearby, independently run golf course that allows use by hotel guests. Can be free or for a fee.',
  ),
  'golfException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Golf exception.'),
  'horsebackRiding?': type('boolean').describe(
    'Horseback riding. The hotel has a horse barn onsite or an affiliation with a nearby barn to allow for guests to sit astride a horse and direct it to walk, trot, cantor, gallop and/or jump. Can be in a riding ring, on designated paths, or in the wilderness. May or may not involve instruction.',
  ),
  'horsebackRidingException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Horseback riding exception.'),
  'nightclub?': type('boolean').describe(
    'Nightclub. There is a room at the hotel with a bar, a dance floor, and seating where designated staffers play dance music. There may also be a designated area for the performance of live music, singing and comedy acts.',
  ),
  'nightclubException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Nightclub exception.'),
  'privateBeach?': type('boolean').describe(
    'Private beach. The beach which is in close proximity to the hotel is open only to guests.',
  ),
  'privateBeachException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Private beach exception.'),
  'scuba?': type('boolean').describe(
    'Scuba. The provision for guests to dive under naturally occurring water fitted with a self-contained underwater breathing apparatus (SCUBA) for the purpose of exploring underwater life. Apparatus consists of a tank providing oxygen to the diver through a mask. Requires certification of the diver and supervision. The hotel may have the activity at its own waterfront or have an affiliation with a nearby facility. Required equipment is most often supplied to guests. Can be free or for a fee. Not snorkeling. Not done in a swimming pool.',
  ),
  'scubaException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Scuba exception.'),
  'snorkeling?': type('boolean').describe(
    'Snorkeling. The provision for guests to participate in a recreational water activity in which swimmers wear a diving mask, a simple, shaped breathing tube and flippers/swim fins for the purpose of exploring below the surface of an ocean, gulf or lake. Does not usually require user certification or professional supervision. Equipment may or may not be available for rent or purchase. Not scuba diving.',
  ),
  'snorkelingException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Snorkeling exception.'),
  'tennis?': type('boolean').describe(
    'Tennis. The hotel has the requisite court(s) on site or has an affiliation with a nearby facility for the purpose of providing guests with the opportunity to play a two-sided court-based game in which players use a stringed racquet to hit a ball across a net to the side of the opposing player. The court can be indoors or outdoors. Instructors, racquets and balls may or may not be provided.',
  ),
  'tennisException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Tennis exception.'),
  'waterSkiing?': type('boolean').describe(
    'Water skiing. The provision of giving guests the opportunity to be pulled across naturally occurring water while standing on skis and holding a tow rope attached to a motorboat. Can occur on hotel premises or at a nearby waterfront. Most often performed in a lake or ocean.',
  ),
  'waterSkiingException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Water skiing exception.'),
  'watercraftRental?': type('boolean').describe(
    'Watercraft rental. The hotel owns water vessels that it permits guests to borrow and use. Can be free or for a fee. Watercraft may include boats, pedal boats, rowboats, sailboats, powerboats, canoes, kayaks, or personal watercraft (such as a Jet Ski).',
  ),
  'watercraftRentalException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Watercraft rental exception.'),
}).describe('Amenities and features related to leisure and play.')

export type Activities = typeof ActivitiesSchema.infer

export const BusinessSchema = type({
  'businessCenter?': type('boolean').describe(
    'Business center. A designated room at the hotel with one or more desks and equipped with guest-use computers, printers, fax machines and/or photocopiers. May or may not be open 24/7. May or may not require a key to access. Not a meeting room or conference room.',
  ),
  'businessCenterException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Business center exception.'),
  'meetingRooms?': type('boolean').describe(
    'Meeting rooms. Rooms at the hotel designated for business-related gatherings. Rooms are usually equipped with tables or desks, office chairs and audio/visual facilities to allow for presentations and conference calls. Also known as conference rooms.',
  ),
  'meetingRoomsCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Meeting rooms count. The number of meeting rooms at the property.'),
  'meetingRoomsCountException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Meeting rooms count exception.'),
  'meetingRoomsException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Meeting rooms exception.'),
}).describe('Features of the property of specific interest to the business traveler.')

export type Business = typeof BusinessSchema.infer

export const ConnectivitySchema = type({
  'freeWifi?': type('boolean').describe('Free wifi. The hotel offers guests wifi for free.'),
  'freeWifiException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Free wifi exception.'),
  'publicAreaWifiAvailable?': type('boolean').describe(
    'Public area wifi available. Guests have the ability to wirelessly connect to the internet in the areas of the hotel accessible to anyone. Can be free or for a fee.',
  ),
  'publicAreaWifiAvailableException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Public area wifi available exception.'),
  'publicInternetTerminal?': type('boolean').describe(
    'Public internet terminal. An area of the hotel supplied with computers and designated for the purpose of providing guests with the ability to access the internet.',
  ),
  'publicInternetTerminalException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Public internet terminal exception.'),
  'wifiAvailable?': type('boolean').describe(
    'Wifi available. The hotel provides the ability for guests to wirelessly connect to the internet. Can be in the public areas of the hotel and/or in the guest rooms. Can be free or for a fee.',
  ),
  'wifiAvailableException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Wifi available exception.'),
}).describe(
  'The ways in which the property provides guests with the ability to access the internet.',
)

export type Connectivity = typeof ConnectivitySchema.infer

export const EcoCertificationSchema = type({
  'awarded?': type('boolean').describe('Whether the eco certificate was awarded or not.'),
  'awardedException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Awarded exception.'),
  'ecoCertificate?': type
    .enumerated(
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
    )
    .describe('Required. The eco certificate.'),
}).describe('An eco certificate awarded to the hotel.')

export type EcoCertification = typeof EcoCertificationSchema.infer

export const EnergyEfficiencySchema = type({
  'carbonFreeEnergySources?': type('boolean').describe(
    'Carbon free energy sources. Property sources carbon-free electricity via at least one of the following methods: on-site clean energy generation, power purchase agreement(s) with clean energy generators, green power provided by electricity supplier, or purchases of Energy Attribute Certificates (such as Renewable Energy Certificates or Guarantees of Origin).',
  ),
  'carbonFreeEnergySourcesException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Carbon free energy sources exception.'),
  'energyConservationProgram?': type('boolean').describe(
    'Energy conservation program. The property tracks corporate-level Scope 1 and 2 GHG emissions, and Scope 3 emissions if available. The property has a commitment to implement initiatives that reduce GHG emissions year over year. The property has shown an absolute reduction in emissions for at least 2 years. Emissions are either verfied by a third-party and/or published in external communications.',
  ),
  'energyConservationProgramException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Energy conservation program exception.'),
  'energyEfficientHeatingAndCoolingSystems?': type('boolean').describe(
    "Energy efficient heating and cooling systems. The property doesn't use chlorofluorocarbon (CFC)-based refrigerants in heating, ventilating, and air-conditioning systems unless a third-party audit shows it's not economically feasible. The CFC-based refrigerants which are used should have a Global Warming Potential (GWP) ≤ 10. The property uses occupancy sensors on HVAC systems in back-of-house spaces, meeting rooms, and other low-traffic areas.",
  ),
  'energyEfficientHeatingAndCoolingSystemsException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Energy efficient heating and cooling systems exception.'),
  'energyEfficientLighting?': type('boolean').describe(
    "Energy efficient lighting. At least 75% of the property's lighting is energy efficient, using lighting that is more than 45 lumens per watt – typically LED or CFL lightbulbs.",
  ),
  'energyEfficientLightingException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Energy efficient lighting exception.'),
  'energySavingThermostats?': type('boolean').describe(
    'Energy saving thermostats. The property installed energy-saving thermostats throughout the building to conserve energy when rooms or areas are not in use. Energy-saving thermostats are devices that control heating/cooling in the building by learning temperature preferences and automatically adjusting to energy-saving temperatures as the default. The thermostats are automatically set to a temperature between 68-78 degrees F (20-26 °C), depending on seasonality. In the winter, set the thermostat to 68°F (20°C) when the room is occupied, lowering room temperature when unoccupied. In the summer, set the thermostat to 78°F (26°C) when the room is occupied.',
  ),
  'energySavingThermostatsException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Energy saving thermostats exception.'),
  'greenBuildingDesign?': type('boolean').describe(
    'Output only. Green building design. True if BREEAM-* or LEED-* certified.',
  ),
  'greenBuildingDesignException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Output only. Green building design exception.'),
  'independentOrganizationAuditsEnergyUse?': type('boolean').describe(
    'Independent organization audits energy use. The property conducts an energy audit at least every 5 years, the results of which are either verified by a third-party and/or published in external communications. An energy audit is a detailed assessment of the facility which provides recommendations to existing operations and procedures to improve energy efficiency, available incentives or rebates,and opportunities for improvements through renovations or upgrades. Examples of organizations that conduct credible third party audits include: Engie Impact, DNV GL (EU), Dexma, and local utility providers (they often provide energy and water audits).',
  ),
  'independentOrganizationAuditsEnergyUseException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Independent organization audits energy use exception.'),
}).describe('Energy efficiency practices implemented at the hotel.')

export type EnergyEfficiency = typeof EnergyEfficiencySchema.infer

export const EnhancedCleaningSchema = type({
  'commercialGradeDisinfectantCleaning?': type('boolean').describe(
    'Commercial-grade disinfectant used to clean the property.',
  ),
  'commercialGradeDisinfectantCleaningException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Commercial grade disinfectant cleaning exception.'),
  'commonAreasEnhancedCleaning?': type('boolean').describe('Enhanced cleaning of common areas.'),
  'commonAreasEnhancedCleaningException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Common areas enhanced cleaning exception.'),
  'employeesTrainedCleaningProcedures?': type('boolean').describe(
    'Employees trained in COVID-19 cleaning procedures.',
  ),
  'employeesTrainedCleaningProceduresException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Employees trained cleaning procedures exception.'),
  'employeesTrainedThoroughHandWashing?': type('boolean').describe(
    'Employees trained in thorough hand-washing.',
  ),
  'employeesTrainedThoroughHandWashingException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Employees trained thorough hand washing exception.'),
  'employeesWearProtectiveEquipment?': type('boolean').describe(
    'Employees wear masks, face shields, and/or gloves.',
  ),
  'employeesWearProtectiveEquipmentException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Employees wear protective equipment exception.'),
  'guestRoomsEnhancedCleaning?': type('boolean').describe('Enhanced cleaning of guest rooms.'),
  'guestRoomsEnhancedCleaningException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Guest rooms enhanced cleaning exception.'),
}).describe('Enhanced cleaning measures implemented by the hotel during COVID-19.')

export type EnhancedCleaning = typeof EnhancedCleaningSchema.infer

export const FamiliesSchema = type({
  'babysitting?': type('boolean').describe(
    'Babysitting. Child care that is offered by hotel staffers or coordinated by hotel staffers with local child care professionals. Can be free or for a fee.',
  ),
  'babysittingException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Babysitting exception.'),
  'kidsActivities?': type('boolean').describe(
    'Kids activities. Recreational options such as sports, films, crafts and games designed for the enjoyment of children and offered at the hotel. May or may not be supervised. May or may not be at a designated time or place. Cab be free or for a fee.',
  ),
  'kidsActivitiesException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Kids activities exception.'),
  'kidsClub?': type('boolean').describe(
    'Kids club. An organized program of group activities held at the hotel and designed for the enjoyment of children. Facilitated by hotel staff (or staff procured by the hotel) in an area(s) designated for the purpose of entertaining children without their parents. May include games, outings, water sports, team sports, arts and crafts, and films. Usually has set hours. Can be free or for a fee. Also known as Kids Camp or Kids program.',
  ),
  'kidsClubException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Kids club exception.'),
  'kidsFriendly?': type('boolean').describe(
    "Kids friendly. The hotel has one or more special features for families with children, such as reduced rates, child-sized beds, kids' club, babysitting service, or suitable place to play on premises.",
  ),
  'kidsFriendlyException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Kids friendly exception.'),
}).describe('Services and amenities for families and young guests.')

export type Families = typeof FamiliesSchema.infer

export const FoodAndDrinkSchema = type({
  'bar?': type('boolean').describe(
    "Bar. A designated room, lounge or area of an on-site restaurant with seating at a counter behind which a hotel staffer takes the guest's order and provides the requested alcoholic drink. Can be indoors or outdoors. Also known as Pub.",
  ),
  'barException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Bar exception.'),
  'breakfastAvailable?': type('boolean').describe(
    'Breakfast available. The morning meal is offered to all guests. Can be free or for a fee.',
  ),
  'breakfastAvailableException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Breakfast available exception.'),
  'breakfastBuffet?': type('boolean').describe(
    'Breakfast buffet. Breakfast meal service where guests serve themselves from a variety of dishes/foods that are put out on a table.',
  ),
  'breakfastBuffetException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Breakfast buffet exception.'),
  'buffet?': type('boolean').describe(
    'Buffet. A type of meal where guests serve themselves from a variety of dishes/foods that are put out on a table. Includes lunch and/or dinner meals. A breakfast-only buffet is not sufficient.',
  ),
  'buffetException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Buffet exception.'),
  'dinnerBuffet?': type('boolean').describe(
    'Dinner buffet. Dinner meal service where guests serve themselves from a variety of dishes/foods that are put out on a table.',
  ),
  'dinnerBuffetException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Dinner buffet exception.'),
  'freeBreakfast?': type('boolean').describe(
    'Free breakfast. Breakfast is offered for free to all guests. Does not apply if limited to certain room packages.',
  ),
  'freeBreakfastException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Free breakfast exception.'),
  'restaurant?': type('boolean').describe(
    'Restaurant. A business onsite at the hotel that is open to the public as well as guests, and offers meals and beverages to consume at tables or counters. May or may not include table service. Also known as cafe, buffet, eatery. A "breakfast room" where the hotel serves breakfast only to guests (not the general public) does not count as a restaurant.',
  ),
  'restaurantException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Restaurant exception.'),
  'restaurantsCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Restaurants count. The number of restaurants at the hotel.'),
  'restaurantsCountException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Restaurants count exception.'),
  'roomService?': type('boolean').describe(
    "Room service. A hotel staffer delivers meals prepared onsite to a guest's room as per their request. May or may not be available during specific hours. Services should be available to all guests (not based on rate/room booked/reward program, etc).",
  ),
  'roomServiceException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Room service exception.'),
  'tableService?': type('boolean').describe(
    "Table service. A restaurant in which a staff member is assigned to a guest's table to take their order, deliver and clear away food, and deliver the bill, if applicable. Also known as sit-down restaurant.",
  ),
  'tableServiceException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Table service exception.'),
  'twentyFourHourRoomService?': type('boolean').describe(
    '24hr room service. Room service is available 24 hours a day.',
  ),
  'twentyFourHourRoomServiceException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('24hr room service exception.'),
  'vendingMachine?': type('boolean').describe(
    'Vending machine. A glass-fronted mechanized cabinet displaying and dispensing snacks and beverages for purchase by coins, paper money and/or credit cards.',
  ),
  'vendingMachineException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Vending machine exception.'),
}).describe('Meals, snacks, and beverages available at the property.')

export type FoodAndDrink = typeof FoodAndDrinkSchema.infer

export const LivingAreaAccessibilitySchema = type({
  'adaCompliantUnit?': type('boolean').describe(
    'ADA compliant unit. A guestroom designed to accommodate the physical challenges of a guest with mobility and/or auditory and/or visual issues, as determined by legislative policy. Usually features enlarged doorways, roll-in showers with seats, bathroom grab bars, and communication equipment for the hearing and sight challenged.',
  ),
  'adaCompliantUnitException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('ADA compliant unit exception.'),
  'hearingAccessibleDoorbell?': type('boolean').describe(
    'Hearing-accessible doorbell. A visual indicator(s) of a knock or ring at the door.',
  ),
  'hearingAccessibleDoorbellException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Hearing-accessible doorbell exception.'),
  'hearingAccessibleFireAlarm?': type('boolean').describe(
    'Hearing-accessible fire alarm. A device that gives warning of a fire through flashing lights.',
  ),
  'hearingAccessibleFireAlarmException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Hearing-accessible fire alarm exception.'),
  'hearingAccessibleUnit?': type('boolean').describe(
    'Hearing-accessible unit. A guestroom designed to accommodate the physical challenges of a guest with auditory issues.',
  ),
  'hearingAccessibleUnitException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Hearing-accessible unit exception.'),
  'mobilityAccessibleBathtub?': type('boolean').describe(
    'Mobility-accessible bathtub. A bathtub that accomodates the physically challenged with additional railings or hand grips, a transfer seat or lift, and/or a door to enable walking into the tub.',
  ),
  'mobilityAccessibleBathtubException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Mobility-accessible bathtub exception.'),
  'mobilityAccessibleShower?': type('boolean').describe(
    'Mobility-accessible shower. A shower with an enlarged door or access point to accommodate a wheelchair or a waterproof seat for the physically challenged.',
  ),
  'mobilityAccessibleShowerException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Mobility-accessible shower exception.'),
  'mobilityAccessibleToilet?': type('boolean').describe(
    'Mobility-accessible toilet. A toilet with a higher seat, grab bars, and/or a larger area around it to accommodate the physically challenged.',
  ),
  'mobilityAccessibleToiletException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Mobility-accessible toilet exception.'),
  'mobilityAccessibleUnit?': type('boolean').describe(
    'Mobility-accessible unit. A guestroom designed to accommodate the physical challenges of a guest with mobility and/or auditory and/or visual issues. Usually features enlarged doorways, roll-in showers with seats, bathroom grab bars, and communication equipment for the hearing and sight challenged.',
  ),
  'mobilityAccessibleUnitException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Mobility-accessible unit exception.'),
}).describe('Accessibility features of the living area.')

export type LivingAreaAccessibility = typeof LivingAreaAccessibilitySchema.infer

export const LivingAreaEatingSchema = type({
  'coffeeMaker?': type('boolean').describe(
    'Coffee maker. An electric appliance that brews coffee by heating and forcing water through ground coffee.',
  ),
  'coffeeMakerException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Coffee maker exception.'),
  'cookware?': type('boolean').describe(
    'Cookware. Kitchen pots, pans and utensils used in connection with the preparation of food.',
  ),
  'cookwareException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Cookware exception.'),
  'dishwasher?': type('boolean').describe(
    'Dishwasher. A counter-height electrical cabinet containing racks for dirty dishware, cookware and cutlery, and a dispenser for soap built into the pull-down door. The cabinet is attached to the plumbing system to facilitate the automatic cleaning of its contents.',
  ),
  'dishwasherException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Dishwasher exception.'),
  'indoorGrill?': type('boolean').describe(
    'Indoor grill. Metal grates built into an indoor cooktop on which food is cooked over an open flame or electric heat source.',
  ),
  'indoorGrillException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Indoor grill exception.'),
  'kettle?': type('boolean').describe(
    'Kettle. A covered container with a handle and a spout used for boiling water.',
  ),
  'kettleException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Kettle exception.'),
  'kitchenAvailable?': type('boolean').describe(
    'Kitchen available. An area of the guestroom designated for the preparation and storage of food via the presence of a refrigerator, cook top, oven and sink, as well as cutlery, dishes and cookware. Usually includes small appliances such a coffee maker and a microwave. May or may not include an automatic dishwasher.',
  ),
  'kitchenAvailableException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Kitchen available exception.'),
  'microwave?': type('boolean').describe(
    'Microwave. An electric oven that quickly cooks and heats food by microwave energy. Smaller than a standing or wall mounted oven. Usually placed on a kitchen counter, a shelf or tabletop or mounted above a cooktop.',
  ),
  'microwaveException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Microwave exception.'),
  'minibar?': type('boolean').describe(
    'Minibar. A small refrigerated cabinet in the guestroom containing bottles/cans of soft drinks, mini bottles of alcohol, and snacks. The items are most commonly available for a fee.',
  ),
  'minibarException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Minibar exception.'),
  'outdoorGrill?': type('boolean').describe(
    'Outdoor grill. Metal grates on which food is cooked over an open flame or electric heat source. Part of an outdoor apparatus that supports the grates. Also known as barbecue grill or barbecue.',
  ),
  'outdoorGrillException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Outdoor grill exception.'),
  'oven?': type('boolean').describe(
    'Oven. A temperature controlled, heated metal cabinet powered by gas or electricity in which food is placed for the purpose of cooking or reheating.',
  ),
  'ovenException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Oven exception.'),
  'refrigerator?': type('boolean').describe(
    'Refrigerator. A large, climate-controlled electrical cabinet with vertical doors. Built for the purpose of chilling and storing perishable foods.',
  ),
  'refrigeratorException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Refrigerator exception.'),
  'sink?': type('boolean').describe(
    'Sink. A basin with a faucet attached to a water source and used for the purpose of washing and rinsing.',
  ),
  'sinkException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Sink exception.'),
  'snackbar?': type('boolean').describe(
    'Snackbar. A small cabinet in the guestroom containing snacks. The items are most commonly available for a fee.',
  ),
  'snackbarException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Snackbar exception.'),
  'stove?': type('boolean').describe(
    'Stove. A kitchen appliance powered by gas or electricity for the purpose of creating a flame or hot surface on which pots of food can be cooked. Also known as cooktop or hob.',
  ),
  'stoveException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Stove exception.'),
  'teaStation?': type('boolean').describe(
    'Tea station. A small area with the supplies needed to heat water and make tea.',
  ),
  'teaStationException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Tea station exception.'),
  'toaster?': type('boolean').describe(
    'Toaster. A small, temperature controlled electric appliance with rectangular slots at the top that are lined with heated coils for the purpose of browning slices of bread products.',
  ),
  'toasterException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Toaster exception.'),
}).describe('Information about eating features in the living area.')

export type LivingAreaEating = typeof LivingAreaEatingSchema.infer

export const LivingAreaFeaturesSchema = type({
  'airConditioning?': type('boolean').describe(
    'Air conditioning. An electrical machine used to cool the temperature of the guestroom.',
  ),
  'airConditioningException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Air conditioning exception.'),
  'bathtub?': type('boolean').describe(
    'Bathtub. A fixed plumbing feature set on the floor and consisting of a large container that accommodates the body of an adult for the purpose of seated bathing. Includes knobs or fixtures to control the temperature of the water, a faucet through which the water flows, and a drain that can be closed for filling and opened for draining.',
  ),
  'bathtubException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Bathtub exception.'),
  'bidet?': type('boolean').describe(
    'Bidet. A plumbing fixture attached to a toilet or a low, fixed sink designed for the purpose of washing after toilet use.',
  ),
  'bidetException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Bidet exception.'),
  'dryer?': type('boolean').describe('Dryer. An electrical machine designed to dry clothing.'),
  'dryerException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Dryer exception.'),
  'electronicRoomKey?': type('boolean').describe(
    'Electronic room key. A card coded by the check-in computer that is read by the lock on the hotel guestroom door to allow for entry.',
  ),
  'electronicRoomKeyException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Electronic room key exception.'),
  'fireplace?': type('boolean').describe(
    'Fireplace. A framed opening (aka hearth) at the base of a chimney in which logs or an electrical fire feature are burned to provide a relaxing ambiance or to heat the room. Often made of bricks or stone.',
  ),
  'fireplaceException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Fireplace exception.'),
  'hairdryer?': type('boolean').describe(
    "Hairdryer. A handheld electric appliance that blows temperature-controlled air for the purpose of drying wet hair. Can be mounted to a bathroom wall or a freestanding device stored in the guestroom's bathroom or closet.",
  ),
  'hairdryerException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Hairdryer exception.'),
  'heating?': type('boolean').describe(
    'Heating. An electrical machine used to warm the temperature of the guestroom.',
  ),
  'heatingException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Heating exception.'),
  'inunitSafe?': type('boolean').describe(
    'In-unit safe. A strong fireproof cabinet with a programmable lock, used for the protected storage of valuables in a guestroom. Often built into a closet.',
  ),
  'inunitSafeException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('In-unit safe exception.'),
  'inunitWifiAvailable?': type('boolean').describe(
    'In-unit Wifi available. Guests can wirelessly connect to the Internet in the guestroom. Can be free or for a fee.',
  ),
  'inunitWifiAvailableException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('In-unit Wifi available exception.'),
  'ironingEquipment?': type('boolean').describe(
    'Ironing equipment. A device, usually with a flat metal base, that is heated to smooth, finish, or press clothes and a flat, padded, cloth-covered surface on which the clothes are worked.',
  ),
  'ironingEquipmentException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Ironing equipment exception.'),
  'payPerViewMovies?': type('boolean').describe(
    'Pay per view movies. Televisions with channels that offer films that can be viewed for a fee, and have an interface to allow the viewer to accept the terms and approve payment.',
  ),
  'payPerViewMoviesException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Pay per view movies exception.'),
  'privateBathroom?': type('boolean').describe(
    'Private bathroom. A bathroom designated for the express use of the guests staying in a specific guestroom.',
  ),
  'privateBathroomException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Private bathroom exception.'),
  'shower?': type('boolean').describe(
    "Shower. A fixed plumbing fixture for standing bathing that features a tall spray spout or faucet through which water flows, a knob or knobs that control the water's temperature, and a drain in the floor.",
  ),
  'showerException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Shower exception.'),
  'toilet?': type('boolean').describe(
    'Toilet. A fixed bathroom feature connected to a sewer or septic system and consisting of a water-flushed bowl with a seat, as well as a device that elicites the water-flushing action. Used for the process and disposal of human waste.',
  ),
  'toiletException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Toilet exception.'),
  'tv?': type('boolean').describe('TV. A television is available in the guestroom.'),
  'tvCasting?': type('boolean').describe(
    "TV casting. A television equipped with a device through which the video entertainment accessed on a personal computer, phone or tablet can be wirelessly delivered to and viewed on the guestroom's television.",
  ),
  'tvCastingException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('TV exception.'),
  'tvException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('TV exception.'),
  'tvStreaming?': type('boolean').describe(
    'TV streaming. Televisions that embed a range of web-based apps to allow for watching media from those apps.',
  ),
  'tvStreamingException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('TV streaming exception.'),
  'universalPowerAdapters?': type('boolean').describe(
    'Universal power adapters. A power supply for electronic devices which plugs into a wall for the purpose of converting AC to a single DC voltage. Also know as AC adapter or charger.',
  ),
  'universalPowerAdaptersException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Universal power adapters exception.'),
  'washer?': type('boolean').describe(
    'Washer. An electrical machine connected to a running water source designed to launder clothing.',
  ),
  'washerException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Washer exception.'),
}).describe('Features in the living area.')

export type LivingAreaFeatures = typeof LivingAreaFeaturesSchema.infer

export const LivingAreaLayoutSchema = type({
  'balcony?': type('boolean').describe(
    'Balcony. An outdoor platform attached to a building and surrounded by a short wall, fence or other safety railing. The balcony is accessed through a door in a guestroom or suite and is for use by the guest staying in that room. May or may not include seating or outdoor furniture. Is not located on the ground floor. Also lanai.',
  ),
  'balconyException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Balcony exception.'),
  'livingAreaSqMeters?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      "Living area sq meters. The measurement in meters of the area of a guestroom's living space.",
    ),
  'livingAreaSqMetersException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Living area sq meters exception.'),
  'loft?': type('boolean').describe(
    'Loft. A three-walled upper area accessed by stairs or a ladder that overlooks the lower area of a room.',
  ),
  'loftException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Loft exception.'),
  'nonSmoking?': type('boolean').describe(
    'Non smoking. A guestroom in which the smoking of cigarettes, cigars and pipes is prohibited.',
  ),
  'nonSmokingException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Non smoking exception.'),
  'patio?': type('boolean').describe(
    'Patio. A paved, outdoor area with seating attached to and accessed through a ground-floor guestroom for use by the occupants of the guestroom.',
  ),
  'patioException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Patio exception.'),
  'stairs?': type('boolean').describe(
    'Stairs. There are steps leading from one level or story to another in the unit.',
  ),
  'stairsException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Stairs exception.'),
}).describe('Information about the layout of the living area.')

export type LivingAreaLayout = typeof LivingAreaLayoutSchema.infer

export const LivingAreaSleepingSchema = type({
  'bedsCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Beds count. The number of permanent beds present in a guestroom. Does not include rollaway beds, cribs or sofabeds.',
  ),
  'bedsCountException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Beds count exception.'),
  'bunkBedsCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Bunk beds count. The number of furniture pieces in which one framed mattress is fixed directly above another by means of a physical frame. This allows one person(s) to sleep in the bottom bunk and one person(s) to sleep in the top bunk. Also known as double decker bed.',
  ),
  'bunkBedsCountException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Bunk beds count exception.'),
  'cribsCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Cribs count. The number of small beds for an infant or toddler that the guestroom can obtain. The bed is surrounded by a high railing to prevent the child from falling or climbing out of the bed',
  ),
  'cribsCountException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Cribs count exception.'),
  'doubleBedsCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Double beds count. The number of medium beds measuring 53"W x 75"L (135cm x 191cm). Also known as full size bed.',
  ),
  'doubleBedsCountException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Double beds count exception.'),
  'featherPillows?': type('boolean').describe(
    'Feather pillows. The option for guests to obtain bed pillows that are stuffed with the feathers and down of ducks or geese.',
  ),
  'featherPillowsException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Feather pillows exception.'),
  'hypoallergenicBedding?': type('boolean').describe(
    'Hypoallergenic bedding. Bedding such as linens, pillows, mattress covers and/or mattresses that are made of materials known to be resistant to allergens such as mold, dust and dander.',
  ),
  'hypoallergenicBeddingException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Hypoallergenic bedding exception.'),
  'kingBedsCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'King beds count. The number of large beds measuring 76"W x 80"L (193cm x 102cm). Most often meant to accompany two people. Includes California king and super king.',
  ),
  'kingBedsCountException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('King beds count exception.'),
  'memoryFoamPillows?': type('boolean').describe(
    'Memory foam pillows. The option for guests to obtain bed pillows that are stuffed with a man-made foam that responds to body heat by conforming to the body closely, and then recovers its shape when the pillow cools down.',
  ),
  'memoryFoamPillowsException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Memory foam pillows exception.'),
  'otherBedsCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Other beds count. The number of beds that are not standard mattress and boxspring setups such as Japanese tatami mats, trundle beds, air mattresses and cots.',
  ),
  'otherBedsCountException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Other beds count exception.'),
  'queenBedsCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Queen beds count. The number of medium-large beds measuring 60"W x 80"L (152cm x 102cm).',
  ),
  'queenBedsCountException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Queen beds count exception.'),
  'rollAwayBedsCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Roll away beds count. The number of mattresses on wheeled frames that can be folded in half and rolled away for easy storage that the guestroom can obtain upon request.',
  ),
  'rollAwayBedsCountException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Roll away beds count exception.'),
  'singleOrTwinBedsCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Single or twin count beds. The number of smaller beds measuring 38"W x 75"L (97cm x 191cm) that can accommodate one adult.',
  ),
  'singleOrTwinBedsCountException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Single or twin beds count exception.'),
  'sofaBedsCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Sofa beds count. The number of specially designed sofas that can be made to serve as a bed by lowering its hinged upholstered back to horizontal position or by pulling out a concealed mattress.',
  ),
  'sofaBedsCountException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Sofa beds count exception.'),
  'syntheticPillows?': type('boolean').describe(
    'Synthetic pillows. The option for guests to obtain bed pillows stuffed with polyester material crafted to reproduce the feel of a pillow stuffed with down and feathers.',
  ),
  'syntheticPillowsException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Synthetic pillows exception.'),
}).describe('Information about sleeping features in the living area.')

export type LivingAreaSleeping = typeof LivingAreaSleepingSchema.infer

export const LivingAreaSchema = type({
  'accessibility?': LivingAreaAccessibilitySchema.describe(
    'Accessibility features of the living area.',
  ),
  'eating?': LivingAreaEatingSchema.describe(
    'Information about eating features in the living area.',
  ),
  'features?': LivingAreaFeaturesSchema.describe('Features in the living area.'),
  'layout?': LivingAreaLayoutSchema.describe('Information about the layout of the living area.'),
  'sleeping?': LivingAreaSleepingSchema.describe(
    'Information about sleeping features in the living area.',
  ),
}).describe('An individual room, such as kitchen, bathroom, bedroom, within a bookable guest unit.')

export type LivingArea = typeof LivingAreaSchema.infer

export const ViewsFromUnitSchema = type({
  'beachView?': type('boolean').describe(
    'Beach view. A guestroom that features a window through which guests can see the beach.',
  ),
  'beachViewException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Beach view exception.'),
  'cityView?': type('boolean').describe(
    'City view. A guestroom that features a window through which guests can see the buildings, parks and/or streets of the city.',
  ),
  'cityViewException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('City view exception.'),
  'gardenView?': type('boolean').describe(
    'Garden view. A guestroom that features a window through which guests can see a garden.',
  ),
  'gardenViewException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Garden view exception.'),
  'lakeView?': type('boolean').describe('Lake view.'),
  'lakeViewException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Lake view exception.'),
  'landmarkView?': type('boolean').describe(
    'Landmark view. A guestroom that features a window through which guests can see a landmark such as the countryside, a golf course, the forest, a park, a rain forst, a mountain or a slope.',
  ),
  'landmarkViewException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Landmark view exception.'),
  'oceanView?': type('boolean').describe(
    'Ocean view. A guestroom that features a window through which guests can see the ocean.',
  ),
  'oceanViewException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Ocean view exception.'),
  'poolView?': type('boolean').describe(
    "Pool view. A guestroom that features a window through which guests can see the hotel's swimming pool.",
  ),
  'poolViewException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Pool view exception.'),
  'valleyView?': type('boolean').describe(
    'Valley view. A guestroom that features a window through which guests can see over a valley.',
  ),
  'valleyViewException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Valley view exception.'),
}).describe('Views available from the guest unit itself.')

export type ViewsFromUnit = typeof ViewsFromUnitSchema.infer

export const GuestUnitFeaturesSchema = type({
  'bungalowOrVilla?': type('boolean').describe(
    'Bungalow or villa. An independent structure that is part of a hotel or resort that is rented to one party for a vacation stay. The hotel or resort may be completely comprised of bungalows or villas, or they may be one of several guestroom options. Guests in the bungalows or villas most often have the same, if not more, amenities and services offered to guests in other guestroom types.',
  ),
  'bungalowOrVillaException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Bungalow or villa exception.'),
  'connectingUnitAvailable?': type('boolean').describe(
    'Connecting unit available. A guestroom type that features access to an adjacent guestroom for the purpose of booking both rooms. Most often used by families who need more than one room to accommodate the number of people in their group.',
  ),
  'connectingUnitAvailableException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Connecting unit available exception.'),
  'executiveFloor?': type('boolean').describe(
    "Executive floor. A floor of the hotel where the guestrooms are only bookable by members of the hotel's frequent guest membership program. Benefits of this room class include access to a designated lounge which may or may not feature free breakfast, cocktails or other perks specific to members of the program.",
  ),
  'executiveFloorException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Executive floor exception.'),
  'maxAdultOccupantsCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Max adult occupants count. The total number of adult guests allowed to stay overnight in the guestroom.',
  ),
  'maxAdultOccupantsCountException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Max adult occupants count exception.'),
  'maxChildOccupantsCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Max child occupants count. The total number of children allowed to stay overnight in the room.',
  ),
  'maxChildOccupantsCountException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Max child occupants count exception.'),
  'maxOccupantsCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Max occupants count. The total number of guests allowed to stay overnight in the guestroom.',
  ),
  'maxOccupantsCountException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Max occupants count exception.'),
  'privateHome?': type('boolean').describe(
    "Private home. A privately owned home (house, townhouse, apartment, cabin, bungalow etc) that may or not serve as the owner's residence, but is rented out in its entirety or by the room(s) to paying guest(s) for vacation stays. Not for lease-based, long-term residency.",
  ),
  'privateHomeException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Private home exception.'),
  'suite?': type('boolean').describe(
    'Suite. A guestroom category that implies both a bedroom area and a separate living area. There may or may not be full walls and doors separating the two areas, but regardless, they are very distinct. Does not mean a couch or chair in a bedroom.',
  ),
  'suiteException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Suite exception.'),
  'tier?': type("'UNIT_TIER_UNSPECIFIED' | 'STANDARD_UNIT' | 'DELUXE_UNIT'").describe(
    'Tier. Classification of the unit based on available features/amenities. A non-standard tier is only permitted if at least one other unit type falls under the standard tier.',
  ),
  'tierException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Tier exception.'),
  'totalLivingAreas?': LivingAreaSchema.describe(
    'Features available in the living areas in the guest unit.',
  ),
  'views?': ViewsFromUnitSchema.describe('Views available from the guest unit itself.'),
}).describe('Features and available amenities in the guest unit.')

export type GuestUnitFeatures = typeof GuestUnitFeaturesSchema.infer

export const GuestUnitTypeSchema = type({
  'codes?': type('string[]').describe(
    'Required. Unit or room code identifiers for a single GuestUnitType. Each code must be unique within a Lodging instance.',
  ),
  'features?': GuestUnitFeaturesSchema.describe(
    'Features and available amenities of the GuestUnitType.',
  ),
  'label?': type('string').describe(
    'Required. Short, English label or name of the GuestUnitType. Target <50 chars.',
  ),
}).describe('A specific type of unit primarily defined by its features.')

export type GuestUnitType = typeof GuestUnitTypeSchema.infer

export const IncreasedFoodSafetySchema = type({
  'diningAreasAdditionalSanitation?': type('boolean').describe(
    'Additional sanitation in dining areas.',
  ),
  'diningAreasAdditionalSanitationException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Dining areas additional sanitation exception.'),
  'disposableFlatware?': type('boolean').describe('Disposable flatware.'),
  'disposableFlatwareException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Disposable flatware exception.'),
  'foodPreparationAndServingAdditionalSafety?': type('boolean').describe(
    'Additional safety measures during food prep and serving.',
  ),
  'foodPreparationAndServingAdditionalSafetyException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Food preparation and serving additional safety exception.'),
  'individualPackagedMeals?': type('boolean').describe('Individually-packaged meals.'),
  'individualPackagedMealsException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Individual packaged meals exception.'),
  'singleUseFoodMenus?': type('boolean').describe('Single-use menus.'),
  'singleUseFoodMenusException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Single use food menus exception.'),
}).describe('Increased food safety measures implemented by the hotel during COVID-19.')

export type IncreasedFoodSafety = typeof IncreasedFoodSafetySchema.infer

export const MinimizedContactSchema = type({
  'contactlessCheckinCheckout?': type('boolean').describe('No-contact check-in and check-out.'),
  'contactlessCheckinCheckoutException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Contactless check-in check-out exception.'),
  'digitalGuestRoomKeys?': type('boolean').describe('Keyless mobile entry to guest rooms.'),
  'digitalGuestRoomKeysException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Digital guest room keys exception.'),
  'housekeepingScheduledRequestOnly?': type('boolean').describe(
    'Housekeeping scheduled by request only.',
  ),
  'housekeepingScheduledRequestOnlyException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Housekeeping scheduled request only exception.'),
  'noHighTouchItemsCommonAreas?': type('boolean').describe(
    'High-touch items, such as magazines, removed from common areas.',
  ),
  'noHighTouchItemsCommonAreasException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('No high touch items common areas exception.'),
  'noHighTouchItemsGuestRooms?': type('boolean').describe(
    'High-touch items, such as decorative pillows, removed from guest rooms.',
  ),
  'noHighTouchItemsGuestRoomsException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('No high touch items guest rooms exception.'),
  'plasticKeycardsDisinfected?': type('boolean').describe(
    'Plastic key cards are disinfected or discarded.',
  ),
  'plasticKeycardsDisinfectedException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Plastic keycards disinfected exception.'),
  'roomBookingsBuffer?': type('boolean').describe('Buffer maintained between room bookings.'),
  'roomBookingsBufferException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Room bookings buffer exception.'),
}).describe('Minimized contact measures implemented by the hotel during COVID-19.')

export type MinimizedContact = typeof MinimizedContactSchema.infer

export const PersonalProtectionSchema = type({
  'commonAreasOfferSanitizingItems?': type('boolean').describe(
    'Hand-sanitizer and/or sanitizing wipes are offered in common areas.',
  ),
  'commonAreasOfferSanitizingItemsException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Common areas offer sanitizing items exception.'),
  'faceMaskRequired?': type('boolean').describe('Masks required on the property.'),
  'faceMaskRequiredException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Face mask required exception.'),
  'guestRoomHygieneKitsAvailable?': type('boolean').describe(
    'In-room hygiene kits with masks, hand sanitizer, and/or antibacterial wipes.',
  ),
  'guestRoomHygieneKitsAvailableException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Guest room hygiene kits available exception.'),
  'protectiveEquipmentAvailable?': type('boolean').describe(
    'Masks and/or gloves available for guests.',
  ),
  'protectiveEquipmentAvailableException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Protective equipment available exception.'),
}).describe('Personal protection measures implemented by the hotel during COVID-19.')

export type PersonalProtection = typeof PersonalProtectionSchema.infer

export const PhysicalDistancingSchema = type({
  'commonAreasPhysicalDistancingArranged?': type('boolean').describe(
    'Common areas arranged to maintain physical distancing.',
  ),
  'commonAreasPhysicalDistancingArrangedException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Common areas physical distancing arranged exception.'),
  'physicalDistancingRequired?': type('boolean').describe('Physical distancing required.'),
  'physicalDistancingRequiredException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Physical distancing required exception.'),
  'safetyDividers?': type('boolean').describe('Safety dividers at front desk and other locations.'),
  'safetyDividersException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Safety dividers exception.'),
  'sharedAreasLimitedOccupancy?': type('boolean').describe(
    'Guest occupancy limited within shared facilities.',
  ),
  'sharedAreasLimitedOccupancyException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Shared areas limited occupancy exception.'),
  'wellnessAreasHavePrivateSpaces?': type('boolean').describe(
    'Private spaces designated in spa and wellness areas.',
  ),
  'wellnessAreasHavePrivateSpacesException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Wellness areas have private spaces exception.'),
}).describe('Physical distancing measures implemented by the hotel during COVID-19.')

export type PhysicalDistancing = typeof PhysicalDistancingSchema.infer

export const HealthAndSafetySchema = type({
  'enhancedCleaning?': EnhancedCleaningSchema.describe(
    'Enhanced cleaning measures implemented by the hotel during COVID-19.',
  ),
  'increasedFoodSafety?': IncreasedFoodSafetySchema.describe(
    'Increased food safety measures implemented by the hotel during COVID-19.',
  ),
  'minimizedContact?': MinimizedContactSchema.describe(
    'Minimized contact measures implemented by the hotel during COVID-19.',
  ),
  'personalProtection?': PersonalProtectionSchema.describe(
    'Personal protection measures implemented by the hotel during COVID-19.',
  ),
  'physicalDistancing?': PhysicalDistancingSchema.describe(
    'Physical distancing measures implemented by the hotel during COVID-19.',
  ),
}).describe('Health and safety measures implemented by the hotel during COVID-19.')

export type HealthAndSafety = typeof HealthAndSafetySchema.infer

export const HousekeepingSchema = type({
  'dailyHousekeeping?': type('boolean').describe(
    "Daily housekeeping. Guest units are cleaned by hotel staff daily during guest's stay.",
  ),
  'dailyHousekeepingException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Daily housekeeping exception.'),
  'housekeepingAvailable?': type('boolean').describe(
    "Housekeeping available. Guest units are cleaned by hotel staff during guest's stay. Schedule may vary from daily, weekly, or specific days of the week.",
  ),
  'housekeepingAvailableException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Housekeeping available exception.'),
  'turndownService?': type('boolean').describe(
    'Turndown service. Hotel staff enters guest units to prepare the bed for sleep use. May or may not include some light housekeeping. May or may not include an evening snack or candy. Also known as evening service.',
  ),
  'turndownServiceException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Turndown service exception.'),
}).describe('Conveniences provided in guest units to facilitate an easier, more comfortable stay.')

export type Housekeeping = typeof HousekeepingSchema.infer

export const LodgingMetadataSchema = type({
  'updateTime?': type('string').describe(
    'Required. The latest time at which the Lodging data is asserted to be true in the real world. This is not necessarily the time at which the request is made.',
  ),
}).describe('Metadata for the Lodging.')

export type LodgingMetadata = typeof LodgingMetadataSchema.infer

export const ParkingSchema = type({
  'electricCarChargingStations?': type('boolean').describe(
    'Electric car charging stations. Electric power stations, usually located outdoors, into which guests plug their electric cars to receive a charge.',
  ),
  'electricCarChargingStationsException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Electric car charging stations exception.'),
  'freeParking?': type('boolean').describe(
    'Free parking. The hotel allows the cars of guests to be parked for free. Parking facility may be an outdoor lot or an indoor garage, but must be onsite. Nearby parking does not apply. Parking may be performed by the guest or by hotel staff. Free parking must be available to all guests (limited conditions does not apply).',
  ),
  'freeParkingException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Free parking exception.'),
  'freeSelfParking?': type('boolean').describe(
    'Free self parking. Guests park their own cars for free. Parking facility may be an outdoor lot or an indoor garage, but must be onsite. Nearby parking does not apply.',
  ),
  'freeSelfParkingException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Free self parking exception.'),
  'freeValetParking?': type('boolean').describe(
    'Free valet parking. Hotel staff member parks the cars of guests. Parking with this service is free.',
  ),
  'freeValetParkingException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Free valet parking exception.'),
  'parkingAvailable?': type('boolean').describe(
    'Parking available. The hotel allows the cars of guests to be parked. Can be free or for a fee. Parking facility may be an outdoor lot or an indoor garage, but must be onsite. Nearby parking does not apply. Parking may be performed by the guest or by hotel staff.',
  ),
  'parkingAvailableException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Parking available exception.'),
  'selfParkingAvailable?': type('boolean').describe(
    'Self parking available. Guests park their own cars. Parking facility may be an outdoor lot or an indoor garage, but must be onsite. Nearby parking does not apply. Can be free or for a fee.',
  ),
  'selfParkingAvailableException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Self parking available exception.'),
  'valetParkingAvailable?': type('boolean').describe(
    'Valet parking available. Hotel staff member parks the cars of guests. Parking with this service can be free or for a fee.',
  ),
  'valetParkingAvailableException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Valet parking available exception.'),
}).describe('Parking options at the property.')

export type Parking = typeof ParkingSchema.infer

export const PetsSchema = type({
  'catsAllowed?': type('boolean').describe(
    'Cats allowed. Domesticated felines are permitted at the property and allowed to stay in the guest room of their owner. May or may not require a fee.',
  ),
  'catsAllowedException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Cats allowed exception.'),
  'dogsAllowed?': type('boolean').describe(
    'Dogs allowed. Domesticated canines are permitted at the property and allowed to stay in the guest room of their owner. May or may not require a fee.',
  ),
  'dogsAllowedException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Dogs allowed exception.'),
  'petsAllowed?': type('boolean').describe(
    'Pets allowed. Household animals are allowed at the property and in the specific guest room of their owner. May or may not include dogs, cats, reptiles and/or fish. May or may not require a fee. Service animals are not considered to be pets, so not governed by this policy.',
  ),
  'petsAllowedException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Pets allowed exception.'),
  'petsAllowedFree?': type('boolean').describe(
    'Pets allowed free. Household animals are allowed at the property and in the specific guest room of their owner for free. May or may not include dogs, cats, reptiles, and/or fish.',
  ),
  'petsAllowedFreeException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Pets allowed free exception.'),
}).describe('Policies regarding guest-owned animals.')

export type Pets = typeof PetsSchema.infer

export const TimeOfDaySchema = type({
  'hours?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
  ),
  'minutes?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Minutes of hour of day. Must be from 0 to 59.',
  ),
  'nanos?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.',
  ),
  'seconds?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
  ),
}).describe(
  'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
)

export type TimeOfDay = typeof TimeOfDaySchema.infer

export const PaymentOptionsSchema = type({
  'cash?': type('boolean').describe('Cash. The hotel accepts payment by paper/coin currency.'),
  'cashException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Cash exception.'),
  'cheque?': type('boolean').describe(
    "Cheque. The hotel accepts a printed document issued by the guest's bank in the guest's name as a form of payment.",
  ),
  'chequeException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Cheque exception.'),
  'creditCard?': type('boolean').describe(
    'Credit card. The hotel accepts payment by a card issued by a bank or credit card company. Also known as charge card, debit card, bank card, or charge plate.',
  ),
  'creditCardException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Credit card exception.'),
  'debitCard?': type('boolean').describe(
    "Debit card. The hotel accepts a bank-issued card that immediately deducts the charged funds from the guest's bank account upon processing.",
  ),
  'debitCardException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Debit card exception.'),
  'mobileNfc?': type('boolean').describe(
    "Mobile nfc. The hotel has the compatible computer hardware terminal that reads and charges a payment app on the guest's smartphone without requiring the two devices to make physical contact. Also known as Apple Pay, Google Pay, Samsung Pay.",
  ),
  'mobileNfcException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Mobile nfc exception.'),
}).describe('Forms of payment accepted at the property.')

export type PaymentOptions = typeof PaymentOptionsSchema.infer

export const PoliciesSchema = type({
  'allInclusiveAvailable?': type('boolean').describe(
    'All inclusive available. The hotel offers a rate option that includes the cost of the room, meals, activities, and other amenities that might otherwise be charged separately.',
  ),
  'allInclusiveAvailableException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('All inclusive available exception.'),
  'allInclusiveOnly?': type('boolean').describe(
    'All inclusive only. The only rate option offered by the hotel is a rate that includes the cost of the room, meals, activities and other amenities that might otherwise be charged separately.',
  ),
  'allInclusiveOnlyException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('All inclusive only exception.'),
  'checkinTime?': TimeOfDaySchema.describe(
    'Check-in time. The time of the day at which the hotel begins providing guests access to their unit at the beginning of their stay.',
  ),
  'checkinTimeException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Check-in time exception.'),
  'checkoutTime?': TimeOfDaySchema.describe(
    "Check-out time. The time of the day on the last day of a guest's reserved stay at which the guest must vacate their room and settle their bill. Some hotels may offer late or early check out for a fee.",
  ),
  'checkoutTimeException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Check-out time exception.'),
  'kidsStayFree?': type('boolean').describe(
    "Kids stay free. The children of guests are allowed to stay in the room/suite of a parent or adult without an additional fee. The policy may or may not stipulate a limit of the child's age or the overall number of children allowed.",
  ),
  'kidsStayFreeException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Kids stay free exception.'),
  'maxChildAge?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Max child age. The hotel allows children up to a certain age to stay in the room/suite of a parent or adult without an additional fee.',
  ),
  'maxChildAgeException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Max child age exception.'),
  'maxKidsStayFreeCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Max kids stay free count. The hotel allows a specific, defined number of children to stay in the room/suite of a parent or adult without an additional fee.',
  ),
  'maxKidsStayFreeCountException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Max kids stay free count exception.'),
  'paymentOptions?': PaymentOptionsSchema.describe('Forms of payment accepted at the property.'),
  'smokeFreeProperty?': type('boolean').describe(
    'Smoke free property. Smoking is not allowed inside the building, on balconies, or in outside spaces. Hotels that offer a designated area for guests to smoke are not considered smoke-free properties.',
  ),
  'smokeFreePropertyException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Smoke free property exception.'),
}).describe('Property rules that impact guests.')

export type Policies = typeof PoliciesSchema.infer

export const PoolsSchema = type({
  'adultPool?': type('boolean').describe(
    'Adult pool. A pool restricted for use by adults only. Can be indoors or outdoors.',
  ),
  'adultPoolException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Adult pool exception.'),
  'hotTub?': type('boolean').describe(
    'Hot tub. A man-made pool containing bubbling water maintained at a higher temperature and circulated by aerating jets for the purpose of soaking, relaxation and hydrotherapy. Can be indoors or outdoors. Not used for active swimming. Also known as Jacuzzi. Hot tub must be in a common area where all guests can access it. Does not apply to room-specific hot tubs that are only accessible to guest occupying that room.',
  ),
  'hotTubException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Hot tub exception.'),
  'indoorPool?': type('boolean').describe(
    'Indoor pool. A pool located inside the hotel and available for guests to use for swimming and/or soaking. Use may or may not be restricted to adults and/or children.',
  ),
  'indoorPoolException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Indoor pool exception.'),
  'indoorPoolsCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Indoor pools count. The sum of all indoor pools at the hotel.'),
  'indoorPoolsCountException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Indoor pools count exception.'),
  'lazyRiver?': type('boolean').describe(
    'Lazy river. A man-made pool or several interconnected recreational pools built to mimic the shape and current of a winding river where guests float in the water on inflated rubber tubes. Can be indoors or outdoors.',
  ),
  'lazyRiverException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Lazy river exception.'),
  'lifeguard?': type('boolean').describe(
    "Lifeguard. A trained member of the hotel staff stationed by the hotel's indoor or outdoor swimming area and responsible for the safety of swimming guests.",
  ),
  'lifeguardException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Lifeguard exception.'),
  'outdoorPool?': type('boolean').describe(
    'Outdoor pool. A pool located outside on the grounds of the hotel and available for guests to use for swimming, soaking or recreation. Use may or may not be restricted to adults and/or children.',
  ),
  'outdoorPoolException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Outdoor pool exception.'),
  'outdoorPoolsCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Outdoor pools count. The sum of all outdoor pools at the hotel.'),
  'outdoorPoolsCountException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Outdoor pools count exception.'),
  'pool?': type('boolean').describe(
    'Pool. The presence of a pool, either indoors or outdoors, for guests to use for swimming and/or soaking. Use may or may not be restricted to adults and/or children.',
  ),
  'poolException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Pool exception.'),
  'poolsCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Pools count. The sum of all pools at the hotel.',
  ),
  'poolsCountException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Pools count exception.'),
  'wadingPool?': type('boolean').describe(
    'Wading pool. A shallow pool designed for small children to play in. Can be indoors or outdoors. Also known as kiddie pool.',
  ),
  'wadingPoolException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Wading pool exception.'),
  'waterPark?': type('boolean').describe(
    'Water park. An aquatic recreation area with a large pool or series of pools that has features such as a water slide or tube, wavepool, fountains, rope swings, and/or obstacle course. Can be indoors or outdoors. Also known as adventure pool.',
  ),
  'waterParkException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Water park exception.'),
  'waterslide?': type('boolean').describe(
    'Waterslide. A continuously wetted chute positioned by an indoor or outdoor pool which people slide down into the water.',
  ),
  'waterslideException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Waterslide exception.'),
  'wavePool?': type('boolean').describe(
    "Wave pool. A large indoor or outdoor pool with a machine that produces water currents to mimic the ocean's crests.",
  ),
  'wavePoolException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Wave pool exception.'),
}).describe('Swimming pool or recreational water facilities available at the hotel.')

export type Pools = typeof PoolsSchema.infer

export const PropertySchema = type({
  'builtYear?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Built year. The year that construction of the property was completed.',
  ),
  'builtYearException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Built year exception.'),
  'floorsCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Floors count. The number of stories the building has from the ground floor to the top floor that are accessible to guests.',
  ),
  'floorsCountException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Floors count exception.'),
  'lastRenovatedYear?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Last renovated year. The year when the most recent renovation of the property was completed. Renovation may include all or any combination of the following: the units, the public spaces, the exterior, or the interior.',
  ),
  'lastRenovatedYearException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Last renovated year exception.'),
  'roomsCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Rooms count. The total number of rooms and suites bookable by guests for an overnight stay. Does not include event space, public spaces, conference rooms, fitness rooms, business centers, spa, salon, restaurants/bars, or shops.',
  ),
  'roomsCountException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Rooms count exception.'),
}).describe(
  "General factual information about the property's physical structure and important dates.",
)

export type Property = typeof PropertySchema.infer

export const LanguageSpokenSchema = type({
  'languageCode?': type('string').describe(
    'Required. The BCP-47 language code for the spoken language. Currently accepted codes: ar, de, en, es, fil, fr, hi, id, it, ja, ko, nl, pt, ru, vi, yue, zh.',
  ),
  'spoken?': type('boolean').describe('At least one member of the staff can speak the language.'),
  'spokenException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Spoken exception.'),
}).describe('Language spoken by at least one staff member.')

export type LanguageSpoken = typeof LanguageSpokenSchema.infer

export const ServicesSchema = type({
  'baggageStorage?': type('boolean').describe(
    'Baggage storage. A provision for guests to leave their bags at the hotel when they arrive for their stay before the official check-in time. May or may not apply for guests who wish to leave their bags after check-out and before departing the locale. Also known as bag dropoff.',
  ),
  'baggageStorageException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Baggage storage exception.'),
  'concierge?': type('boolean').describe(
    'Concierge. Hotel staff member(s) responsible for facilitating an easy, comfortable stay through making reservations for meals, sourcing theater tickets, arranging tours, finding a doctor, making recommendations, and answering questions.',
  ),
  'conciergeException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Concierge exception.'),
  'convenienceStore?': type('boolean').describe(
    'Convenience store. A shop at the hotel primarily selling snacks, drinks, non-prescription medicines, health and beauty aids, magazines and newspapers.',
  ),
  'convenienceStoreException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Convenience store exception.'),
  'currencyExchange?': type('boolean').describe(
    "Currency exchange. A staff member or automated machine tasked with the transaction of providing the native currency of the hotel's locale in exchange for the foreign currency provided by a guest.",
  ),
  'currencyExchangeException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Currency exchange exception.'),
  'elevator?': type('boolean').describe(
    'Elevator. A passenger elevator that transports guests from one story to another. Also known as lift.',
  ),
  'elevatorException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Elevator exception.'),
  'frontDesk?': type('boolean').describe(
    'Front desk. A counter or desk in the lobby or the immediate interior of the hotel where a member of the staff greets guests and processes the information related to their stay (including check-in and check-out). May or may not be manned and open 24/7.',
  ),
  'frontDeskException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Front desk exception.'),
  'fullServiceLaundry?': type('boolean').describe(
    'Full service laundry. Laundry and dry cleaning facilitated and handled by the hotel on behalf of the guest. Does not include the provision for guests to do their own laundry in on-site machines.',
  ),
  'fullServiceLaundryException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Full service laundry exception.'),
  'giftShop?': type('boolean').describe(
    'Gift shop. An on-site store primarily selling souvenirs, mementos and other gift items. May or may not also sell sundries, magazines and newspapers, clothing, or snacks.',
  ),
  'giftShopException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Gift shop exception.'),
  'languagesSpoken?': type(LanguageSpokenSchema)
    .array()
    .describe('Languages spoken by at least one staff member.'),
  'selfServiceLaundry?': type('boolean').describe(
    'Self service laundry. On-site clothes washers and dryers accessible to guests for the purpose of washing and drying their own clothes. May or may not require payment to use the machines.',
  ),
  'selfServiceLaundryException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Self service laundry exception.'),
  'socialHour?': type('boolean').describe(
    'Social hour. A reception with complimentary soft drinks, tea, coffee, wine and/or cocktails in the afternoon or evening. Can be hosted by hotel staff or guests may serve themselves. Also known as wine hour. The availability of coffee/tea in the lobby throughout the day does not constitute a social or wine hour.',
  ),
  'socialHourException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Social hour exception.'),
  'twentyFourHourFrontDesk?': type('boolean').describe(
    '24hr front desk. Front desk is staffed 24 hours a day.',
  ),
  'twentyFourHourFrontDeskException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('24hr front desk exception.'),
  'wakeUpCalls?': type('boolean').describe(
    'Wake up calls. By direction of the guest, a hotel staff member will phone the guest unit at the requested hour. Also known as morning call.',
  ),
  'wakeUpCallsException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Wake up calls exception.'),
}).describe(
  'Conveniences or help provided by the property to facilitate an easier, more comfortable stay.',
)

export type Services = typeof ServicesSchema.infer

export const SustainabilityCertificationsSchema = type({
  'breeamCertification?': type(
    "'BREEAM_CERTIFICATION_UNSPECIFIED' | 'NO_BREEAM_CERTIFICATION' | 'BREEAM_PASS' | 'BREEAM_GOOD' | 'BREEAM_VERY_GOOD' | 'BREEAM_EXCELLENT' | 'BREEAM_OUTSTANDING'",
  ).describe('BREEAM certification.'),
  'breeamCertificationException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('BREEAM certification exception.'),
  'ecoCertifications?': type(EcoCertificationSchema)
    .array()
    .describe('The eco certificates awarded to the hotel.'),
  'leedCertification?': type(
    "'LEED_CERTIFICATION_UNSPECIFIED' | 'NO_LEED_CERTIFICATION' | 'LEED_CERTIFIED' | 'LEED_SILVER' | 'LEED_GOLD' | 'LEED_PLATINUM'",
  ).describe(
    'LEED certification. Deprecated: this field is no longer populated. LEED certification status is now provided directly by USGBC.',
  ),
  'leedCertificationException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe(
    'LEED certification exception. Deprecated: this field is no longer populated. LEED certification status is now provided directly by USGBC.',
  ),
}).describe('Sustainability certifications the hotel has been awarded.')

export type SustainabilityCertifications = typeof SustainabilityCertificationsSchema.infer

export const SustainableSourcingSchema = type({
  'ecoFriendlyToiletries?': type('boolean').describe(
    'Eco friendly toiletries. Soap, shampoo, lotion, and other toiletries provided for guests have a nationally or internationally recognized sustainability certification, such as USDA Organic, EU Organic, or cruelty-free.',
  ),
  'ecoFriendlyToiletriesException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Eco friendly toiletries exception.'),
  'locallySourcedFoodAndBeverages?': type('boolean').describe(
    'Locally sourced food and beverages. Property sources locally in order to lower the environmental footprint from reduced transportation and to stimulate the local economy. Products produced less than 62 miles from the establishment are normally considered as locally produced.',
  ),
  'locallySourcedFoodAndBeveragesException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Locally sourced food and beverages exception.'),
  'organicCageFreeEggs?': type('boolean').describe(
    'Organic cage free eggs. The property sources 100% certified organic and cage-free eggs (shell, liquid, and egg products). Cage-free means hens are able to walk, spread their wings and lay their eggs in nests).',
  ),
  'organicCageFreeEggsException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Organic cage free eggs exception.'),
  'organicFoodAndBeverages?': type('boolean').describe(
    'Organic food and beverages. At least 25% of food and beverages, by spend, are certified organic. Organic means products that are certified to one of the organic standard listed in the IFOAM family of standards. Qualifying certifications include USDA Organic and EU Organic, among others.',
  ),
  'organicFoodAndBeveragesException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Organic food and beverages exception.'),
  'responsiblePurchasingPolicy?': type('boolean').describe(
    'Responsible purchasing policy. The property has a responsible procurement policy in place. Responsible means integration of social, ethical, and/or environmental performance factors into the procurement process when selecting suppliers.',
  ),
  'responsiblePurchasingPolicyException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Responsible purchasing policy exception.'),
  'responsiblySourcesSeafood?': type('boolean').describe(
    'Responsibly sources seafood. The property does not source seafood from the Monterey Bay Aquarium Seafood Watch "avoid" list, and must sustainably source seafood listed as "good alternative," "eco-certified," and "best choice". The property has a policy outlining a commitment to source Marine Stewardship Council (MSC) and/or Aquaculture Stewardship Council (ASC) Chain of Custody certified seafood.',
  ),
  'responsiblySourcesSeafoodException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Responsibly sources seafood exception.'),
  'veganMeals?': type('boolean').describe(
    'Vegan meals. The property provides vegan menu options for guests. Vegan food does not contain animal products or byproducts.',
  ),
  'veganMealsException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Vegan meals exception.'),
  'vegetarianMeals?': type('boolean').describe(
    'Vegetarian meals. The property provides vegetarian menu options for guests. Vegetarian food does not contain meat, poultry, fish, or seafood.',
  ),
  'vegetarianMealsException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Vegetarian meals exception.'),
}).describe('Sustainable sourcing practices implemented at the hotel.')

export type SustainableSourcing = typeof SustainableSourcingSchema.infer

export const WasteReductionSchema = type({
  'compostableFoodContainersAndCutlery?': type('boolean').describe(
    'Compostable food containers and cutlery. 100% of food service containers and to-go cutlery are compostable, and reusable utensils are offered wherever possible. Compostable materials are capable of undergoing biological decomposition in a compost site, such that material is not visually distinguishable and breaks down into carbon dioxide, water, inorganic compounds, and biomass.',
  ),
  'compostableFoodContainersAndCutleryException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Compostable food containers and cutlery exception.'),
  'compostsExcessFood?': type('boolean').describe(
    'Composts excess food. The property has a program and/or policy for diverting waste from landfill by composting food and yard waste, either through compost collection and off-site processing or on-site compost processing.',
  ),
  'compostsExcessFoodException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Composts excess food exception.'),
  'donatesExcessFood?': type('boolean').describe(
    'Donates excess food. The property has a program and/or policy for diverting waste from landfill that may include efforts to donate for human consumption or divert food for animal feed.',
  ),
  'donatesExcessFoodException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Donates excess food exception.'),
  'foodWasteReductionProgram?': type('boolean').describe(
    'Food waste reduction program. The property has established a food waste reduction and donation program, aiming to reduce food waste by half. These programs typically use tools such as the Hotel Kitchen Toolkit and others to track waste and measure progress.',
  ),
  'foodWasteReductionProgramException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Food waste reduction program exception.'),
  'noSingleUsePlasticStraws?': type('boolean').describe(
    'No single use plastic straws. The property bans single-use plastic straws.',
  ),
  'noSingleUsePlasticStrawsException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('No single use plastic straws exception.'),
  'noSingleUsePlasticWaterBottles?': type('boolean').describe(
    'No single use plastic water bottles. The property bans single-use plastic water bottles.',
  ),
  'noSingleUsePlasticWaterBottlesException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('No single use plastic water bottles exception.'),
  'noStyrofoamFoodContainers?': type('boolean').describe(
    'No styrofoam food containers. The property eliminates the use of Styrofoam in disposable food service items.',
  ),
  'noStyrofoamFoodContainersException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('No styrofoam food containers exception.'),
  'recyclingProgram?': type('boolean').describe(
    'Recycling program. The property has a recycling program, aligned with LEED waste requirements, and a policy outlining efforts to send less than 50% of waste to landfill. The recycling program includes storage locations for recyclable materials, including mixed paper, corrugated cardboard, glass, plastics, and metals.',
  ),
  'recyclingProgramException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Recycling program exception.'),
  'refillableToiletryContainers?': type('boolean').describe(
    'Refillable toiletry containers. The property has replaced miniature individual containers with refillable amenity dispensers for shampoo, conditioner, soap, and lotion.',
  ),
  'refillableToiletryContainersException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Refillable toiletry containers exception.'),
  'safelyDisposesBatteries?': type('boolean').describe(
    'Safely disposes batteries. The property safely stores and disposes batteries.',
  ),
  'safelyDisposesBatteriesException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Safely disposes batteries exception.'),
  'safelyDisposesElectronics?': type('boolean').describe(
    'Safely disposes electronics. The property has a reputable recycling program that keeps hazardous electronic parts and chemical compounds out of landfills, dumps and other unauthorized abandonment sites, and recycles/reuses applicable materials. (e.g. certified electronics recyclers).',
  ),
  'safelyDisposesElectronicsException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Safely disposes electronics exception.'),
  'safelyDisposesLightbulbs?': type('boolean').describe(
    'Safely disposes lightbulbs. The property safely stores and disposes lightbulbs.',
  ),
  'safelyDisposesLightbulbsException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Safely disposes lightbulbs exception.'),
  'safelyHandlesHazardousSubstances?': type('boolean').describe(
    'Safely handles hazardous substances. The property has a hazardous waste management program aligned wit GreenSeal and LEED requirements, and meets all regulatory requirements for hazardous waste disposal and recycling. Hazardous means substances that are classified as "hazardous" by an authoritative body (such as OSHA or DOT), are labeled with signal words such as "Danger," "Caution," "Warning," or are flammable, corrosive, or ignitable. Requirements include: - The property shall maintain records of the efforts it has made to replace the hazardous substances it uses with less hazardous alternatives. - An inventory of the hazardous materials stored on-site. - Products intended for cleaning, dishwashing, laundry, and pool maintenance shall be stored in clearly labeled containers. These containers shall be checked regularly for leaks, and replaced a necessary. - Spill containment devices shall be installed to collect spills, drips, or leaching of chemicals.',
  ),
  'safelyHandlesHazardousSubstancesException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Safely handles hazardous substances exception.'),
  'soapDonationProgram?': type('boolean').describe(
    'Soap donation program. The property participates in a soap donation program such as Clean the World or something similar.',
  ),
  'soapDonationProgramException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Soap donation program exception.'),
  'toiletryDonationProgram?': type('boolean').describe(
    'Toiletry donation program. The property participates in a toiletry donation program such as Clean the World or something similar.',
  ),
  'toiletryDonationProgramException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Toiletry donation program exception.'),
  'waterBottleFillingStations?': type('boolean').describe(
    'Water bottle filling stations. The property offers water stations throughout the building for guest use.',
  ),
  'waterBottleFillingStationsException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Water bottle filling stations exception.'),
}).describe('Waste reduction practices implemented at the hotel.')

export type WasteReduction = typeof WasteReductionSchema.infer

export const WaterConservationSchema = type({
  'independentOrganizationAuditsWaterUse?': type('boolean').describe(
    'Independent organization audits water use. The property conducts a water conservation audit every 5 years, the results of which are either verified by a third-party and/or published in external communications. A water conservation audit is a detailed assessment of the facility, providing recommendations to existing operations and procedures to improve water efficiency, available incentives or rebates, and opportunities for improvements through renovations or upgrades. Examples of organizations who conduct credible third party audits include: Engie Impact, and local utility providers (they often provide energy and water audits).',
  ),
  'independentOrganizationAuditsWaterUseException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Independent organization audits water use exception.'),
  'linenReuseProgram?': type('boolean').describe(
    'Linen reuse program. The property offers a linen reuse program.',
  ),
  'linenReuseProgramException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Linen reuse program exception.'),
  'towelReuseProgram?': type('boolean').describe(
    'Towel reuse program. The property offers a towel reuse program.',
  ),
  'towelReuseProgramException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Towel reuse program exception.'),
  'waterSavingShowers?': type('boolean').describe(
    "Water saving showers. All of the property's guest rooms have shower heads that use no more than 2.0 gallons per minute (gpm).",
  ),
  'waterSavingShowersException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Water saving showers exception.'),
  'waterSavingSinks?': type('boolean').describe(
    "Water saving sinks. All of the property's guest rooms have bathroom faucets that use a maximum of 1.5 gallons per minute (gpm), public restroom faucets do not exceed 0.5 gpm, and kitchen faucets (excluding faucets used exclusively for filling operations) do not exceed 2.2 gpm.",
  ),
  'waterSavingSinksException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Water saving sinks exception.'),
  'waterSavingToilets?': type('boolean').describe(
    "Water saving toilets. All of the property's toilets use 1.6 gallons per flush, or less.",
  ),
  'waterSavingToiletsException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Water saving toilets exception.'),
}).describe('Water conservation practices implemented at the hotel.')

export type WaterConservation = typeof WaterConservationSchema.infer

export const SustainabilitySchema = type({
  'energyEfficiency?': EnergyEfficiencySchema.describe(
    'Energy efficiency practices implemented at the hotel.',
  ),
  'sustainabilityCertifications?': SustainabilityCertificationsSchema.describe(
    'Sustainability certifications the hotel has been awarded.',
  ),
  'sustainableSourcing?': SustainableSourcingSchema.describe(
    'Sustainable sourcing practices implemented at the hotel.',
  ),
  'wasteReduction?': WasteReductionSchema.describe(
    'Waste reduction practices implemented at the hotel.',
  ),
  'waterConservation?': WaterConservationSchema.describe(
    'Water conservation practices implemented at the hotel.',
  ),
}).describe('Sustainability practices implemented at the hotel.')

export type Sustainability = typeof SustainabilitySchema.infer

export const TransportationSchema = type({
  'airportShuttle?': type('boolean').describe(
    "Airport shuttle. The hotel provides guests with a chauffeured van or bus to and from the airport. Can be free or for a fee. Guests may share the vehicle with other guests unknown to them. Applies if the hotel has a third-party shuttle service (office/desk etc.) within the hotel. As long as hotel provides this service, it doesn't matter if it's directly with them or a third party they work with. Does not apply if guest has to coordinate with an entity outside/other than the hotel.",
  ),
  'airportShuttleException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Airport shuttle exception.'),
  'carRentalOnProperty?': type('boolean').describe(
    'Car rental on property. A branch of a rental car company with a processing desk in the hotel. Available cars for rent may be awaiting at the hotel or in a nearby lot.',
  ),
  'carRentalOnPropertyException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Car rental on property exception.'),
  'freeAirportShuttle?': type('boolean').describe(
    'Free airport shuttle. Airport shuttle is free to guests. Must be free to all guests without any conditions.',
  ),
  'freeAirportShuttleException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Free airport shuttle exception.'),
  'freePrivateCarService?': type('boolean').describe(
    'Free private car service. Private chauffeured car service is free to guests.',
  ),
  'freePrivateCarServiceException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Free private car service exception.'),
  'localShuttle?': type('boolean').describe(
    'Local shuttle. A car, van or bus provided by the hotel to transport guests to destinations within a specified range of distance around the hotel. Usually shopping and/or convention centers, downtown districts, or beaches. Can be free or for a fee.',
  ),
  'localShuttleException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Local shuttle exception.'),
  'privateCarService?': type('boolean').describe(
    'Private car service. Hotel provides a private chauffeured car to transport guests to destinations. Passengers in the car are either alone or are known to one another and have requested the car together. Service can be free or for a fee and travel distance is usually limited to a specific range. Not a taxi.',
  ),
  'privateCarServiceException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Private car service exception.'),
  'transfer?': type('boolean').describe(
    'Transfer. Hotel provides a shuttle service or car service to take guests to and from the nearest airport or train station. Can be free or for a fee. Guests may share the vehicle with other guests unknown to them.',
  ),
  'transferException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Transfer exception.'),
}).describe('Vehicles or vehicular services facilitated or owned by the property.')

export type Transportation = typeof TransportationSchema.infer

export const WellnessSchema = type({
  'doctorOnCall?': type('boolean').describe(
    'Doctor on call. The hotel has a contract with a medical professional who provides services to hotel guests should they fall ill during their stay. The doctor may or may not have an on-site office or be at the hotel at all times.',
  ),
  'doctorOnCallException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Doctor on call exception.'),
  'ellipticalMachine?': type('boolean').describe(
    'Elliptical machine. An electric, stationary fitness machine with pedals that simulates climbing, walking or running and provides a user-controlled range of speeds and tensions. May not have arm-controlled levers to work out the upper body as well. Commonly found in a gym, fitness room, health center, or health club.',
  ),
  'ellipticalMachineException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Elliptical machine exception.'),
  'fitnessCenter?': type('boolean').describe(
    'Fitness center. A room or building at the hotel containing equipment to promote physical activity, such as treadmills, elliptical machines, stationary bikes, weight machines, free weights, and/or stretching mats. Use of the fitness center can be free or for a fee. May or may not be staffed. May or may not offer instructor-led classes in various styles of physical conditioning. May or may not be open 24/7. May or may not include locker rooms and showers. Also known as health club, gym, fitness room, health center.',
  ),
  'fitnessCenterException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Fitness center exception.'),
  'freeFitnessCenter?': type('boolean').describe(
    'Free fitness center. Guests may use the fitness center for free.',
  ),
  'freeFitnessCenterException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Free fitness center exception.'),
  'freeWeights?': type('boolean').describe(
    'Free weights. Individual handheld fitness equipment of varied weights used for upper body strength training or bodybuilding. Also known as barbells, dumbbells, or kettlebells. Often stored on a rack with the weights arranged from light to heavy. Commonly found in a gym, fitness room, health center, or health club.',
  ),
  'freeWeightsException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Free weights exception.'),
  'massage?': type('boolean').describe(
    "Massage. A service provided by a trained massage therapist involving the physical manipulation of a guest's muscles in order to achieve relaxation or pain relief.",
  ),
  'massageException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Massage exception.'),
  'salon?': type('boolean').describe(
    'Salon. A room at the hotel where professionals provide hair styling services such as shampooing, blow drying, hair dos, hair cutting and hair coloring. Also known as hairdresser or beauty salon.',
  ),
  'salonException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Salon exception.'),
  'sauna?': type('boolean').describe(
    'Sauna. A wood-paneled room heated to a high temperature where guests sit on built-in wood benches for the purpose of perspiring and relaxing their muscles. Can be dry or slightly wet heat. Not a steam room.',
  ),
  'saunaException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Sauna exception.'),
  'spa?': type('boolean').describe(
    'Spa. A designated area, room or building at the hotel offering health and beauty treatment through such means as steam baths, exercise equipment, and massage. May also offer facials, nail care, and hair care. Services are usually available by appointment and for an additional fee. Does not apply if hotel only offers a steam room; must offer other beauty and/or health treatments as well.',
  ),
  'spaException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Spa exception.'),
  'treadmill?': type('boolean').describe(
    'Treadmill. An electric stationary fitness machine that simulates a moving path to promote walking or running within a range of user-controlled speeds and inclines. Also known as running machine. Commonly found in a gym, fitness room, health center, or health club.',
  ),
  'treadmillException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Treadmill exception.'),
  'weightMachine?': type('boolean').describe(
    'Weight machine. Non-electronic fitness equipment designed for the user to target the exertion of different muscles. Usually incorporates a padded seat, a stack of flat weights and various bars and pulleys. May be designed for toning a specific part of the body or may involve different user-controlled settings, hardware and pulleys so as to provide an overall workout in one machine. Commonly found in a gym, fitness center, fitness room, or health club.',
  ),
  'weightMachineException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Weight machine exception.'),
}).describe('Guest facilities at the property to promote or maintain health, beauty, and fitness.')

export type Wellness = typeof WellnessSchema.infer

export const LodgingSchema = type({
  'accessibility?': AccessibilitySchema.describe(
    'Physical adaptations made to the property in consideration of varying levels of human physical ability.',
  ),
  'activities?': ActivitiesSchema.describe('Amenities and features related to leisure and play.'),
  'allUnits?': GuestUnitFeaturesSchema.describe(
    'Output only. All units on the property have at least these attributes.',
  ),
  'business?': BusinessSchema.describe(
    'Features of the property of specific interest to the business traveler.',
  ),
  'commonLivingArea?': LivingAreaSchema.describe(
    'Features of the shared living areas available in this Lodging.',
  ),
  'connectivity?': ConnectivitySchema.describe(
    'The ways in which the property provides guests with the ability to access the internet.',
  ),
  'families?': FamiliesSchema.describe('Services and amenities for families and young guests.'),
  'foodAndDrink?': FoodAndDrinkSchema.describe(
    'Meals, snacks, and beverages available at the property.',
  ),
  'guestUnits?': type(GuestUnitTypeSchema)
    .array()
    .describe('Individual GuestUnitTypes that are available in this Lodging.'),
  'healthAndSafety?': HealthAndSafetySchema.describe(
    'Health and safety measures implemented by the hotel during COVID-19.',
  ),
  'housekeeping?': HousekeepingSchema.describe(
    'Conveniences provided in guest units to facilitate an easier, more comfortable stay.',
  ),
  'metadata?': LodgingMetadataSchema.describe('Required. Metadata for the lodging.'),
  'name?': type('string').describe(
    'Required. Google identifier for this location in the form: `locations/{location_id}/lodging`',
  ),
  'parking?': ParkingSchema.describe('Parking options at the property.'),
  'pets?': PetsSchema.describe('Policies regarding guest-owned animals.'),
  'policies?': PoliciesSchema.describe('Property rules that impact guests.'),
  'pools?': PoolsSchema.describe(
    'Swimming pool or recreational water facilities available at the hotel.',
  ),
  'property?': PropertySchema.describe(
    "General factual information about the property's physical structure and important dates.",
  ),
  'services?': ServicesSchema.describe(
    'Conveniences or help provided by the property to facilitate an easier, more comfortable stay.',
  ),
  'someUnits?': GuestUnitFeaturesSchema.describe(
    'Output only. Some units on the property have as much as these attributes.',
  ),
  'sustainability?': SustainabilitySchema.describe(
    'Sustainability practices implemented at the hotel.',
  ),
  'transportation?': TransportationSchema.describe(
    'Vehicles or vehicular services facilitated or owned by the property.',
  ),
  'wellness?': WellnessSchema.describe(
    'Guest facilities at the property to promote or maintain health, beauty, and fitness.',
  ),
}).describe('Lodging of a location that provides accomodations.')

export type Lodging = typeof LodgingSchema.infer

export const GetGoogleUpdatedLodgingResponseSchema = type({
  'diffMask?': type('string').describe(
    'Required. The fields in the Lodging that have been updated by Google. Repeated field items are not individually specified.',
  ),
  'lodging?': LodgingSchema.describe('Required. The Google updated Lodging.'),
}).describe('Response message for LodgingService.GetGoogleUpdatedLodging')

export type GetGoogleUpdatedLodgingResponse = typeof GetGoogleUpdatedLodgingResponseSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

export const getV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'readMask?': 'string',
    })['~standard'],
  },
  response: { '~standard': LodgingSchema['~standard'] },
})

export const patchV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': LodgingSchema['~standard'] },
  response: { '~standard': LodgingSchema['~standard'] },
})

export const getV1NameGetGoogleUpdatedHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'readMask?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetGoogleUpdatedLodgingResponseSchema['~standard'] },
})
