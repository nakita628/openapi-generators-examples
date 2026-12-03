import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AccessibilitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        mobilityAccessible: v.pipe(
          v.boolean(),
          v.description(
            'Mobility accessible. Throughout the property there are physical adaptations to ease the stay of a person in a wheelchair, such as auto-opening doors, wide elevators, wide bathrooms or ramps.',
          ),
        ),
        mobilityAccessibleElevator: v.pipe(
          v.boolean(),
          v.description(
            'Mobility accessible elevator. A lift that transports people from one level to another and is built to accommodate a wheelchair-using passenger owing to the width of its doors and placement of call buttons.',
          ),
        ),
        mobilityAccessibleElevatorException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Mobility accessible elevator exception.'),
        ),
        mobilityAccessibleException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Mobility accessible exception.'),
        ),
        mobilityAccessibleParking: v.pipe(
          v.boolean(),
          v.description(
            'Mobility accessible parking. The presence of a marked, designated area of prescribed size in which only registered, labeled vehicles transporting a person with physical challenges may park.',
          ),
        ),
        mobilityAccessibleParkingException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Mobility accessible parking exception.'),
        ),
        mobilityAccessiblePool: v.pipe(
          v.boolean(),
          v.description(
            'Mobility accessible pool. A swimming pool equipped with a mechanical chair that can be lowered and raised for the purpose of moving physically challenged guests into and out of the pool. May be powered by electricity or water. Also known as pool lift.',
          ),
        ),
        mobilityAccessiblePoolException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Mobility accessible pool exception.'),
        ),
      }),
    ),
    v.description(
      'Physical adaptations made to the property in consideration of varying levels of human physical ability.',
    ),
  ),
  v.metadata({ ref: 'Accessibility' }),
)

export type Accessibility = v.InferOutput<typeof AccessibilitySchema>

export const ActivitiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        beachAccess: v.pipe(
          v.boolean(),
          v.description(
            "Beach access. The hotel property is in close proximity to a beach and offers a way to get to that beach. This can include a route to the beach such as stairs down if hotel is on a bluff, or a short trail. Not the same as beachfront (with beach access, the hotel's proximity is close to but not right on the beach).",
          ),
        ),
        beachAccessException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Beach access exception.'),
        ),
        beachFront: v.pipe(
          v.boolean(),
          v.description(
            'Breach front. The hotel property is physically located on the beach alongside an ocean, sea, gulf, or bay. It is not on a lake, river, stream, or pond. The hotel is not separated from the beach by a public road allowing vehicular, pedestrian, or bicycle traffic.',
          ),
        ),
        beachFrontException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Beach front exception.'),
        ),
        bicycleRental: v.pipe(
          v.boolean(),
          v.description(
            'Bicycle rental. The hotel owns bicycles that it permits guests to borrow and use. Can be free or for a fee.',
          ),
        ),
        bicycleRentalException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Bicycle rental exception.'),
        ),
        boutiqueStores: v.pipe(
          v.boolean(),
          v.description(
            'Boutique stores. There are stores selling clothing, jewelry, art and decor either on hotel premises or very close by. Does not refer to the hotel gift shop or convenience store.',
          ),
        ),
        boutiqueStoresException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Boutique stores exception.'),
        ),
        casino: v.pipe(
          v.boolean(),
          v.description(
            'Casino. A space designated for gambling and gaming featuring croupier-run table and card games, as well as electronic slot machines. May be on hotel premises or located nearby.',
          ),
        ),
        casinoException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Casino exception.'),
        ),
        freeBicycleRental: v.pipe(
          v.boolean(),
          v.description(
            'Free bicycle rental. The hotel owns bicycles that it permits guests to borrow and use for free.',
          ),
        ),
        freeBicycleRentalException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Free bicycle rental exception.'),
        ),
        freeWatercraftRental: v.pipe(
          v.boolean(),
          v.description(
            'Free watercraft rental. The hotel owns watercraft that it permits guests to borrow and use for free.',
          ),
        ),
        freeWatercraftRentalException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Free Watercraft rental exception.'),
        ),
        gameRoom: v.pipe(
          v.boolean(),
          v.description(
            'Game room. There is a room at the hotel containing electronic machines for play such as pinball, prize machines, driving simulators, and other items commonly found at a family fun center or arcade. May also include non-electronic games like pool, foosball, darts, and more. May or may not be designed for children. Also known as arcade, fun room, or family fun center.',
          ),
        ),
        gameRoomException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Game room exception.'),
        ),
        golf: v.pipe(
          v.boolean(),
          v.description(
            'Golf. There is a golf course on hotel grounds or there is a nearby, independently run golf course that allows use by hotel guests. Can be free or for a fee.',
          ),
        ),
        golfException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Golf exception.'),
        ),
        horsebackRiding: v.pipe(
          v.boolean(),
          v.description(
            'Horseback riding. The hotel has a horse barn onsite or an affiliation with a nearby barn to allow for guests to sit astride a horse and direct it to walk, trot, cantor, gallop and/or jump. Can be in a riding ring, on designated paths, or in the wilderness. May or may not involve instruction.',
          ),
        ),
        horsebackRidingException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Horseback riding exception.'),
        ),
        nightclub: v.pipe(
          v.boolean(),
          v.description(
            'Nightclub. There is a room at the hotel with a bar, a dance floor, and seating where designated staffers play dance music. There may also be a designated area for the performance of live music, singing and comedy acts.',
          ),
        ),
        nightclubException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Nightclub exception.'),
        ),
        privateBeach: v.pipe(
          v.boolean(),
          v.description(
            'Private beach. The beach which is in close proximity to the hotel is open only to guests.',
          ),
        ),
        privateBeachException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Private beach exception.'),
        ),
        scuba: v.pipe(
          v.boolean(),
          v.description(
            'Scuba. The provision for guests to dive under naturally occurring water fitted with a self-contained underwater breathing apparatus (SCUBA) for the purpose of exploring underwater life. Apparatus consists of a tank providing oxygen to the diver through a mask. Requires certification of the diver and supervision. The hotel may have the activity at its own waterfront or have an affiliation with a nearby facility. Required equipment is most often supplied to guests. Can be free or for a fee. Not snorkeling. Not done in a swimming pool.',
          ),
        ),
        scubaException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Scuba exception.'),
        ),
        snorkeling: v.pipe(
          v.boolean(),
          v.description(
            'Snorkeling. The provision for guests to participate in a recreational water activity in which swimmers wear a diving mask, a simple, shaped breathing tube and flippers/swim fins for the purpose of exploring below the surface of an ocean, gulf or lake. Does not usually require user certification or professional supervision. Equipment may or may not be available for rent or purchase. Not scuba diving.',
          ),
        ),
        snorkelingException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Snorkeling exception.'),
        ),
        tennis: v.pipe(
          v.boolean(),
          v.description(
            'Tennis. The hotel has the requisite court(s) on site or has an affiliation with a nearby facility for the purpose of providing guests with the opportunity to play a two-sided court-based game in which players use a stringed racquet to hit a ball across a net to the side of the opposing player. The court can be indoors or outdoors. Instructors, racquets and balls may or may not be provided.',
          ),
        ),
        tennisException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Tennis exception.'),
        ),
        waterSkiing: v.pipe(
          v.boolean(),
          v.description(
            'Water skiing. The provision of giving guests the opportunity to be pulled across naturally occurring water while standing on skis and holding a tow rope attached to a motorboat. Can occur on hotel premises or at a nearby waterfront. Most often performed in a lake or ocean.',
          ),
        ),
        waterSkiingException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Water skiing exception.'),
        ),
        watercraftRental: v.pipe(
          v.boolean(),
          v.description(
            'Watercraft rental. The hotel owns water vessels that it permits guests to borrow and use. Can be free or for a fee. Watercraft may include boats, pedal boats, rowboats, sailboats, powerboats, canoes, kayaks, or personal watercraft (such as a Jet Ski).',
          ),
        ),
        watercraftRentalException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Watercraft rental exception.'),
        ),
      }),
    ),
    v.description('Amenities and features related to leisure and play.'),
  ),
  v.metadata({ ref: 'Activities' }),
)

export type Activities = v.InferOutput<typeof ActivitiesSchema>

export const BusinessSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        businessCenter: v.pipe(
          v.boolean(),
          v.description(
            'Business center. A designated room at the hotel with one or more desks and equipped with guest-use computers, printers, fax machines and/or photocopiers. May or may not be open 24/7. May or may not require a key to access. Not a meeting room or conference room.',
          ),
        ),
        businessCenterException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Business center exception.'),
        ),
        meetingRooms: v.pipe(
          v.boolean(),
          v.description(
            'Meeting rooms. Rooms at the hotel designated for business-related gatherings. Rooms are usually equipped with tables or desks, office chairs and audio/visual facilities to allow for presentations and conference calls. Also known as conference rooms.',
          ),
        ),
        meetingRoomsCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Meeting rooms count. The number of meeting rooms at the property.'),
        ),
        meetingRoomsCountException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Meeting rooms count exception.'),
        ),
        meetingRoomsException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Meeting rooms exception.'),
        ),
      }),
    ),
    v.description('Features of the property of specific interest to the business traveler.'),
  ),
  v.metadata({ ref: 'Business' }),
)

export type Business = v.InferOutput<typeof BusinessSchema>

export const ConnectivitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        freeWifi: v.pipe(
          v.boolean(),
          v.description('Free wifi. The hotel offers guests wifi for free.'),
        ),
        freeWifiException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Free wifi exception.'),
        ),
        publicAreaWifiAvailable: v.pipe(
          v.boolean(),
          v.description(
            'Public area wifi available. Guests have the ability to wirelessly connect to the internet in the areas of the hotel accessible to anyone. Can be free or for a fee.',
          ),
        ),
        publicAreaWifiAvailableException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Public area wifi available exception.'),
        ),
        publicInternetTerminal: v.pipe(
          v.boolean(),
          v.description(
            'Public internet terminal. An area of the hotel supplied with computers and designated for the purpose of providing guests with the ability to access the internet.',
          ),
        ),
        publicInternetTerminalException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Public internet terminal exception.'),
        ),
        wifiAvailable: v.pipe(
          v.boolean(),
          v.description(
            'Wifi available. The hotel provides the ability for guests to wirelessly connect to the internet. Can be in the public areas of the hotel and/or in the guest rooms. Can be free or for a fee.',
          ),
        ),
        wifiAvailableException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Wifi available exception.'),
        ),
      }),
    ),
    v.description(
      'The ways in which the property provides guests with the ability to access the internet.',
    ),
  ),
  v.metadata({ ref: 'Connectivity' }),
)

export type Connectivity = v.InferOutput<typeof ConnectivitySchema>

export const EcoCertificationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        awarded: v.pipe(
          v.boolean(),
          v.description('Whether the eco certificate was awarded or not.'),
        ),
        awardedException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Awarded exception.'),
        ),
        ecoCertificate: v.pipe(
          v.picklist([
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
          ]),
          v.description('Required. The eco certificate.'),
        ),
      }),
    ),
    v.description('An eco certificate awarded to the hotel.'),
  ),
  v.metadata({ ref: 'EcoCertification' }),
)

export type EcoCertification = v.InferOutput<typeof EcoCertificationSchema>

export const EnergyEfficiencySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        carbonFreeEnergySources: v.pipe(
          v.boolean(),
          v.description(
            'Carbon free energy sources. Property sources carbon-free electricity via at least one of the following methods: on-site clean energy generation, power purchase agreement(s) with clean energy generators, green power provided by electricity supplier, or purchases of Energy Attribute Certificates (such as Renewable Energy Certificates or Guarantees of Origin).',
          ),
        ),
        carbonFreeEnergySourcesException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Carbon free energy sources exception.'),
        ),
        energyConservationProgram: v.pipe(
          v.boolean(),
          v.description(
            'Energy conservation program. The property tracks corporate-level Scope 1 and 2 GHG emissions, and Scope 3 emissions if available. The property has a commitment to implement initiatives that reduce GHG emissions year over year. The property has shown an absolute reduction in emissions for at least 2 years. Emissions are either verfied by a third-party and/or published in external communications.',
          ),
        ),
        energyConservationProgramException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Energy conservation program exception.'),
        ),
        energyEfficientHeatingAndCoolingSystems: v.pipe(
          v.boolean(),
          v.description(
            "Energy efficient heating and cooling systems. The property doesn't use chlorofluorocarbon (CFC)-based refrigerants in heating, ventilating, and air-conditioning systems unless a third-party audit shows it's not economically feasible. The CFC-based refrigerants which are used should have a Global Warming Potential (GWP) ≤ 10. The property uses occupancy sensors on HVAC systems in back-of-house spaces, meeting rooms, and other low-traffic areas.",
          ),
        ),
        energyEfficientHeatingAndCoolingSystemsException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Energy efficient heating and cooling systems exception.'),
        ),
        energyEfficientLighting: v.pipe(
          v.boolean(),
          v.description(
            "Energy efficient lighting. At least 75% of the property's lighting is energy efficient, using lighting that is more than 45 lumens per watt – typically LED or CFL lightbulbs.",
          ),
        ),
        energyEfficientLightingException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Energy efficient lighting exception.'),
        ),
        energySavingThermostats: v.pipe(
          v.boolean(),
          v.description(
            'Energy saving thermostats. The property installed energy-saving thermostats throughout the building to conserve energy when rooms or areas are not in use. Energy-saving thermostats are devices that control heating/cooling in the building by learning temperature preferences and automatically adjusting to energy-saving temperatures as the default. The thermostats are automatically set to a temperature between 68-78 degrees F (20-26 °C), depending on seasonality. In the winter, set the thermostat to 68°F (20°C) when the room is occupied, lowering room temperature when unoccupied. In the summer, set the thermostat to 78°F (26°C) when the room is occupied.',
          ),
        ),
        energySavingThermostatsException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Energy saving thermostats exception.'),
        ),
        greenBuildingDesign: v.pipe(
          v.boolean(),
          v.description(
            'Output only. Green building design. True if BREEAM-* or LEED-* certified.',
          ),
          v.metadata({ readOnly: true }),
        ),
        greenBuildingDesignException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Output only. Green building design exception.'),
          v.metadata({ readOnly: true }),
        ),
        independentOrganizationAuditsEnergyUse: v.pipe(
          v.boolean(),
          v.description(
            'Independent organization audits energy use. The property conducts an energy audit at least every 5 years, the results of which are either verified by a third-party and/or published in external communications. An energy audit is a detailed assessment of the facility which provides recommendations to existing operations and procedures to improve energy efficiency, available incentives or rebates,and opportunities for improvements through renovations or upgrades. Examples of organizations that conduct credible third party audits include: Engie Impact, DNV GL (EU), Dexma, and local utility providers (they often provide energy and water audits).',
          ),
        ),
        independentOrganizationAuditsEnergyUseException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Independent organization audits energy use exception.'),
        ),
      }),
    ),
    v.description('Energy efficiency practices implemented at the hotel.'),
  ),
  v.metadata({ ref: 'EnergyEfficiency' }),
)

export type EnergyEfficiency = v.InferOutput<typeof EnergyEfficiencySchema>

export const EnhancedCleaningSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        commercialGradeDisinfectantCleaning: v.pipe(
          v.boolean(),
          v.description('Commercial-grade disinfectant used to clean the property.'),
        ),
        commercialGradeDisinfectantCleaningException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Commercial grade disinfectant cleaning exception.'),
        ),
        commonAreasEnhancedCleaning: v.pipe(
          v.boolean(),
          v.description('Enhanced cleaning of common areas.'),
        ),
        commonAreasEnhancedCleaningException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Common areas enhanced cleaning exception.'),
        ),
        employeesTrainedCleaningProcedures: v.pipe(
          v.boolean(),
          v.description('Employees trained in COVID-19 cleaning procedures.'),
        ),
        employeesTrainedCleaningProceduresException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Employees trained cleaning procedures exception.'),
        ),
        employeesTrainedThoroughHandWashing: v.pipe(
          v.boolean(),
          v.description('Employees trained in thorough hand-washing.'),
        ),
        employeesTrainedThoroughHandWashingException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Employees trained thorough hand washing exception.'),
        ),
        employeesWearProtectiveEquipment: v.pipe(
          v.boolean(),
          v.description('Employees wear masks, face shields, and/or gloves.'),
        ),
        employeesWearProtectiveEquipmentException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Employees wear protective equipment exception.'),
        ),
        guestRoomsEnhancedCleaning: v.pipe(
          v.boolean(),
          v.description('Enhanced cleaning of guest rooms.'),
        ),
        guestRoomsEnhancedCleaningException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Guest rooms enhanced cleaning exception.'),
        ),
      }),
    ),
    v.description('Enhanced cleaning measures implemented by the hotel during COVID-19.'),
  ),
  v.metadata({ ref: 'EnhancedCleaning' }),
)

export type EnhancedCleaning = v.InferOutput<typeof EnhancedCleaningSchema>

export const FamiliesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        babysitting: v.pipe(
          v.boolean(),
          v.description(
            'Babysitting. Child care that is offered by hotel staffers or coordinated by hotel staffers with local child care professionals. Can be free or for a fee.',
          ),
        ),
        babysittingException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Babysitting exception.'),
        ),
        kidsActivities: v.pipe(
          v.boolean(),
          v.description(
            'Kids activities. Recreational options such as sports, films, crafts and games designed for the enjoyment of children and offered at the hotel. May or may not be supervised. May or may not be at a designated time or place. Cab be free or for a fee.',
          ),
        ),
        kidsActivitiesException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Kids activities exception.'),
        ),
        kidsClub: v.pipe(
          v.boolean(),
          v.description(
            'Kids club. An organized program of group activities held at the hotel and designed for the enjoyment of children. Facilitated by hotel staff (or staff procured by the hotel) in an area(s) designated for the purpose of entertaining children without their parents. May include games, outings, water sports, team sports, arts and crafts, and films. Usually has set hours. Can be free or for a fee. Also known as Kids Camp or Kids program.',
          ),
        ),
        kidsClubException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Kids club exception.'),
        ),
        kidsFriendly: v.pipe(
          v.boolean(),
          v.description(
            "Kids friendly. The hotel has one or more special features for families with children, such as reduced rates, child-sized beds, kids' club, babysitting service, or suitable place to play on premises.",
          ),
        ),
        kidsFriendlyException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Kids friendly exception.'),
        ),
      }),
    ),
    v.description('Services and amenities for families and young guests.'),
  ),
  v.metadata({ ref: 'Families' }),
)

export type Families = v.InferOutput<typeof FamiliesSchema>

export const FoodAndDrinkSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bar: v.pipe(
          v.boolean(),
          v.description(
            "Bar. A designated room, lounge or area of an on-site restaurant with seating at a counter behind which a hotel staffer takes the guest's order and provides the requested alcoholic drink. Can be indoors or outdoors. Also known as Pub.",
          ),
        ),
        barException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Bar exception.'),
        ),
        breakfastAvailable: v.pipe(
          v.boolean(),
          v.description(
            'Breakfast available. The morning meal is offered to all guests. Can be free or for a fee.',
          ),
        ),
        breakfastAvailableException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Breakfast available exception.'),
        ),
        breakfastBuffet: v.pipe(
          v.boolean(),
          v.description(
            'Breakfast buffet. Breakfast meal service where guests serve themselves from a variety of dishes/foods that are put out on a table.',
          ),
        ),
        breakfastBuffetException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Breakfast buffet exception.'),
        ),
        buffet: v.pipe(
          v.boolean(),
          v.description(
            'Buffet. A type of meal where guests serve themselves from a variety of dishes/foods that are put out on a table. Includes lunch and/or dinner meals. A breakfast-only buffet is not sufficient.',
          ),
        ),
        buffetException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Buffet exception.'),
        ),
        dinnerBuffet: v.pipe(
          v.boolean(),
          v.description(
            'Dinner buffet. Dinner meal service where guests serve themselves from a variety of dishes/foods that are put out on a table.',
          ),
        ),
        dinnerBuffetException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Dinner buffet exception.'),
        ),
        freeBreakfast: v.pipe(
          v.boolean(),
          v.description(
            'Free breakfast. Breakfast is offered for free to all guests. Does not apply if limited to certain room packages.',
          ),
        ),
        freeBreakfastException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Free breakfast exception.'),
        ),
        restaurant: v.pipe(
          v.boolean(),
          v.description(
            'Restaurant. A business onsite at the hotel that is open to the public as well as guests, and offers meals and beverages to consume at tables or counters. May or may not include table service. Also known as cafe, buffet, eatery. A "breakfast room" where the hotel serves breakfast only to guests (not the general public) does not count as a restaurant.',
          ),
        ),
        restaurantException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Restaurant exception.'),
        ),
        restaurantsCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Restaurants count. The number of restaurants at the hotel.'),
        ),
        restaurantsCountException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Restaurants count exception.'),
        ),
        roomService: v.pipe(
          v.boolean(),
          v.description(
            "Room service. A hotel staffer delivers meals prepared onsite to a guest's room as per their request. May or may not be available during specific hours. Services should be available to all guests (not based on rate/room booked/reward program, etc).",
          ),
        ),
        roomServiceException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Room service exception.'),
        ),
        tableService: v.pipe(
          v.boolean(),
          v.description(
            "Table service. A restaurant in which a staff member is assigned to a guest's table to take their order, deliver and clear away food, and deliver the bill, if applicable. Also known as sit-down restaurant.",
          ),
        ),
        tableServiceException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Table service exception.'),
        ),
        twentyFourHourRoomService: v.pipe(
          v.boolean(),
          v.description('24hr room service. Room service is available 24 hours a day.'),
        ),
        twentyFourHourRoomServiceException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('24hr room service exception.'),
        ),
        vendingMachine: v.pipe(
          v.boolean(),
          v.description(
            'Vending machine. A glass-fronted mechanized cabinet displaying and dispensing snacks and beverages for purchase by coins, paper money and/or credit cards.',
          ),
        ),
        vendingMachineException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Vending machine exception.'),
        ),
      }),
    ),
    v.description('Meals, snacks, and beverages available at the property.'),
  ),
  v.metadata({ ref: 'FoodAndDrink' }),
)

export type FoodAndDrink = v.InferOutput<typeof FoodAndDrinkSchema>

export const LivingAreaAccessibilitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        adaCompliantUnit: v.pipe(
          v.boolean(),
          v.description(
            'ADA compliant unit. A guestroom designed to accommodate the physical challenges of a guest with mobility and/or auditory and/or visual issues, as determined by legislative policy. Usually features enlarged doorways, roll-in showers with seats, bathroom grab bars, and communication equipment for the hearing and sight challenged.',
          ),
        ),
        adaCompliantUnitException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('ADA compliant unit exception.'),
        ),
        hearingAccessibleDoorbell: v.pipe(
          v.boolean(),
          v.description(
            'Hearing-accessible doorbell. A visual indicator(s) of a knock or ring at the door.',
          ),
        ),
        hearingAccessibleDoorbellException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Hearing-accessible doorbell exception.'),
        ),
        hearingAccessibleFireAlarm: v.pipe(
          v.boolean(),
          v.description(
            'Hearing-accessible fire alarm. A device that gives warning of a fire through flashing lights.',
          ),
        ),
        hearingAccessibleFireAlarmException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Hearing-accessible fire alarm exception.'),
        ),
        hearingAccessibleUnit: v.pipe(
          v.boolean(),
          v.description(
            'Hearing-accessible unit. A guestroom designed to accommodate the physical challenges of a guest with auditory issues.',
          ),
        ),
        hearingAccessibleUnitException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Hearing-accessible unit exception.'),
        ),
        mobilityAccessibleBathtub: v.pipe(
          v.boolean(),
          v.description(
            'Mobility-accessible bathtub. A bathtub that accomodates the physically challenged with additional railings or hand grips, a transfer seat or lift, and/or a door to enable walking into the tub.',
          ),
        ),
        mobilityAccessibleBathtubException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Mobility-accessible bathtub exception.'),
        ),
        mobilityAccessibleShower: v.pipe(
          v.boolean(),
          v.description(
            'Mobility-accessible shower. A shower with an enlarged door or access point to accommodate a wheelchair or a waterproof seat for the physically challenged.',
          ),
        ),
        mobilityAccessibleShowerException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Mobility-accessible shower exception.'),
        ),
        mobilityAccessibleToilet: v.pipe(
          v.boolean(),
          v.description(
            'Mobility-accessible toilet. A toilet with a higher seat, grab bars, and/or a larger area around it to accommodate the physically challenged.',
          ),
        ),
        mobilityAccessibleToiletException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Mobility-accessible toilet exception.'),
        ),
        mobilityAccessibleUnit: v.pipe(
          v.boolean(),
          v.description(
            'Mobility-accessible unit. A guestroom designed to accommodate the physical challenges of a guest with mobility and/or auditory and/or visual issues. Usually features enlarged doorways, roll-in showers with seats, bathroom grab bars, and communication equipment for the hearing and sight challenged.',
          ),
        ),
        mobilityAccessibleUnitException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Mobility-accessible unit exception.'),
        ),
      }),
    ),
    v.description('Accessibility features of the living area.'),
  ),
  v.metadata({ ref: 'LivingAreaAccessibility' }),
)

export type LivingAreaAccessibility = v.InferOutput<typeof LivingAreaAccessibilitySchema>

export const LivingAreaEatingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        coffeeMaker: v.pipe(
          v.boolean(),
          v.description(
            'Coffee maker. An electric appliance that brews coffee by heating and forcing water through ground coffee.',
          ),
        ),
        coffeeMakerException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Coffee maker exception.'),
        ),
        cookware: v.pipe(
          v.boolean(),
          v.description(
            'Cookware. Kitchen pots, pans and utensils used in connection with the preparation of food.',
          ),
        ),
        cookwareException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Cookware exception.'),
        ),
        dishwasher: v.pipe(
          v.boolean(),
          v.description(
            'Dishwasher. A counter-height electrical cabinet containing racks for dirty dishware, cookware and cutlery, and a dispenser for soap built into the pull-down door. The cabinet is attached to the plumbing system to facilitate the automatic cleaning of its contents.',
          ),
        ),
        dishwasherException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Dishwasher exception.'),
        ),
        indoorGrill: v.pipe(
          v.boolean(),
          v.description(
            'Indoor grill. Metal grates built into an indoor cooktop on which food is cooked over an open flame or electric heat source.',
          ),
        ),
        indoorGrillException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Indoor grill exception.'),
        ),
        kettle: v.pipe(
          v.boolean(),
          v.description(
            'Kettle. A covered container with a handle and a spout used for boiling water.',
          ),
        ),
        kettleException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Kettle exception.'),
        ),
        kitchenAvailable: v.pipe(
          v.boolean(),
          v.description(
            'Kitchen available. An area of the guestroom designated for the preparation and storage of food via the presence of a refrigerator, cook top, oven and sink, as well as cutlery, dishes and cookware. Usually includes small appliances such a coffee maker and a microwave. May or may not include an automatic dishwasher.',
          ),
        ),
        kitchenAvailableException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Kitchen available exception.'),
        ),
        microwave: v.pipe(
          v.boolean(),
          v.description(
            'Microwave. An electric oven that quickly cooks and heats food by microwave energy. Smaller than a standing or wall mounted oven. Usually placed on a kitchen counter, a shelf or tabletop or mounted above a cooktop.',
          ),
        ),
        microwaveException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Microwave exception.'),
        ),
        minibar: v.pipe(
          v.boolean(),
          v.description(
            'Minibar. A small refrigerated cabinet in the guestroom containing bottles/cans of soft drinks, mini bottles of alcohol, and snacks. The items are most commonly available for a fee.',
          ),
        ),
        minibarException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Minibar exception.'),
        ),
        outdoorGrill: v.pipe(
          v.boolean(),
          v.description(
            'Outdoor grill. Metal grates on which food is cooked over an open flame or electric heat source. Part of an outdoor apparatus that supports the grates. Also known as barbecue grill or barbecue.',
          ),
        ),
        outdoorGrillException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Outdoor grill exception.'),
        ),
        oven: v.pipe(
          v.boolean(),
          v.description(
            'Oven. A temperature controlled, heated metal cabinet powered by gas or electricity in which food is placed for the purpose of cooking or reheating.',
          ),
        ),
        ovenException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Oven exception.'),
        ),
        refrigerator: v.pipe(
          v.boolean(),
          v.description(
            'Refrigerator. A large, climate-controlled electrical cabinet with vertical doors. Built for the purpose of chilling and storing perishable foods.',
          ),
        ),
        refrigeratorException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Refrigerator exception.'),
        ),
        sink: v.pipe(
          v.boolean(),
          v.description(
            'Sink. A basin with a faucet attached to a water source and used for the purpose of washing and rinsing.',
          ),
        ),
        sinkException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Sink exception.'),
        ),
        snackbar: v.pipe(
          v.boolean(),
          v.description(
            'Snackbar. A small cabinet in the guestroom containing snacks. The items are most commonly available for a fee.',
          ),
        ),
        snackbarException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Snackbar exception.'),
        ),
        stove: v.pipe(
          v.boolean(),
          v.description(
            'Stove. A kitchen appliance powered by gas or electricity for the purpose of creating a flame or hot surface on which pots of food can be cooked. Also known as cooktop or hob.',
          ),
        ),
        stoveException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Stove exception.'),
        ),
        teaStation: v.pipe(
          v.boolean(),
          v.description(
            'Tea station. A small area with the supplies needed to heat water and make tea.',
          ),
        ),
        teaStationException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Tea station exception.'),
        ),
        toaster: v.pipe(
          v.boolean(),
          v.description(
            'Toaster. A small, temperature controlled electric appliance with rectangular slots at the top that are lined with heated coils for the purpose of browning slices of bread products.',
          ),
        ),
        toasterException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Toaster exception.'),
        ),
      }),
    ),
    v.description('Information about eating features in the living area.'),
  ),
  v.metadata({ ref: 'LivingAreaEating' }),
)

export type LivingAreaEating = v.InferOutput<typeof LivingAreaEatingSchema>

export const LivingAreaFeaturesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        airConditioning: v.pipe(
          v.boolean(),
          v.description(
            'Air conditioning. An electrical machine used to cool the temperature of the guestroom.',
          ),
        ),
        airConditioningException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Air conditioning exception.'),
        ),
        bathtub: v.pipe(
          v.boolean(),
          v.description(
            'Bathtub. A fixed plumbing feature set on the floor and consisting of a large container that accommodates the body of an adult for the purpose of seated bathing. Includes knobs or fixtures to control the temperature of the water, a faucet through which the water flows, and a drain that can be closed for filling and opened for draining.',
          ),
        ),
        bathtubException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Bathtub exception.'),
        ),
        bidet: v.pipe(
          v.boolean(),
          v.description(
            'Bidet. A plumbing fixture attached to a toilet or a low, fixed sink designed for the purpose of washing after toilet use.',
          ),
        ),
        bidetException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Bidet exception.'),
        ),
        dryer: v.pipe(
          v.boolean(),
          v.description('Dryer. An electrical machine designed to dry clothing.'),
        ),
        dryerException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Dryer exception.'),
        ),
        electronicRoomKey: v.pipe(
          v.boolean(),
          v.description(
            'Electronic room key. A card coded by the check-in computer that is read by the lock on the hotel guestroom door to allow for entry.',
          ),
        ),
        electronicRoomKeyException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Electronic room key exception.'),
        ),
        fireplace: v.pipe(
          v.boolean(),
          v.description(
            'Fireplace. A framed opening (aka hearth) at the base of a chimney in which logs or an electrical fire feature are burned to provide a relaxing ambiance or to heat the room. Often made of bricks or stone.',
          ),
        ),
        fireplaceException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Fireplace exception.'),
        ),
        hairdryer: v.pipe(
          v.boolean(),
          v.description(
            "Hairdryer. A handheld electric appliance that blows temperature-controlled air for the purpose of drying wet hair. Can be mounted to a bathroom wall or a freestanding device stored in the guestroom's bathroom or closet.",
          ),
        ),
        hairdryerException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Hairdryer exception.'),
        ),
        heating: v.pipe(
          v.boolean(),
          v.description(
            'Heating. An electrical machine used to warm the temperature of the guestroom.',
          ),
        ),
        heatingException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Heating exception.'),
        ),
        inunitSafe: v.pipe(
          v.boolean(),
          v.description(
            'In-unit safe. A strong fireproof cabinet with a programmable lock, used for the protected storage of valuables in a guestroom. Often built into a closet.',
          ),
        ),
        inunitSafeException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('In-unit safe exception.'),
        ),
        inunitWifiAvailable: v.pipe(
          v.boolean(),
          v.description(
            'In-unit Wifi available. Guests can wirelessly connect to the Internet in the guestroom. Can be free or for a fee.',
          ),
        ),
        inunitWifiAvailableException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('In-unit Wifi available exception.'),
        ),
        ironingEquipment: v.pipe(
          v.boolean(),
          v.description(
            'Ironing equipment. A device, usually with a flat metal base, that is heated to smooth, finish, or press clothes and a flat, padded, cloth-covered surface on which the clothes are worked.',
          ),
        ),
        ironingEquipmentException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Ironing equipment exception.'),
        ),
        payPerViewMovies: v.pipe(
          v.boolean(),
          v.description(
            'Pay per view movies. Televisions with channels that offer films that can be viewed for a fee, and have an interface to allow the viewer to accept the terms and approve payment.',
          ),
        ),
        payPerViewMoviesException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Pay per view movies exception.'),
        ),
        privateBathroom: v.pipe(
          v.boolean(),
          v.description(
            'Private bathroom. A bathroom designated for the express use of the guests staying in a specific guestroom.',
          ),
        ),
        privateBathroomException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Private bathroom exception.'),
        ),
        shower: v.pipe(
          v.boolean(),
          v.description(
            "Shower. A fixed plumbing fixture for standing bathing that features a tall spray spout or faucet through which water flows, a knob or knobs that control the water's temperature, and a drain in the floor.",
          ),
        ),
        showerException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Shower exception.'),
        ),
        toilet: v.pipe(
          v.boolean(),
          v.description(
            'Toilet. A fixed bathroom feature connected to a sewer or septic system and consisting of a water-flushed bowl with a seat, as well as a device that elicites the water-flushing action. Used for the process and disposal of human waste.',
          ),
        ),
        toiletException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Toilet exception.'),
        ),
        tv: v.pipe(v.boolean(), v.description('TV. A television is available in the guestroom.')),
        tvCasting: v.pipe(
          v.boolean(),
          v.description(
            "TV casting. A television equipped with a device through which the video entertainment accessed on a personal computer, phone or tablet can be wirelessly delivered to and viewed on the guestroom's television.",
          ),
        ),
        tvCastingException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('TV exception.'),
        ),
        tvException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('TV exception.'),
        ),
        tvStreaming: v.pipe(
          v.boolean(),
          v.description(
            'TV streaming. Televisions that embed a range of web-based apps to allow for watching media from those apps.',
          ),
        ),
        tvStreamingException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('TV streaming exception.'),
        ),
        universalPowerAdapters: v.pipe(
          v.boolean(),
          v.description(
            'Universal power adapters. A power supply for electronic devices which plugs into a wall for the purpose of converting AC to a single DC voltage. Also know as AC adapter or charger.',
          ),
        ),
        universalPowerAdaptersException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Universal power adapters exception.'),
        ),
        washer: v.pipe(
          v.boolean(),
          v.description(
            'Washer. An electrical machine connected to a running water source designed to launder clothing.',
          ),
        ),
        washerException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Washer exception.'),
        ),
      }),
    ),
    v.description('Features in the living area.'),
  ),
  v.metadata({ ref: 'LivingAreaFeatures' }),
)

export type LivingAreaFeatures = v.InferOutput<typeof LivingAreaFeaturesSchema>

export const LivingAreaLayoutSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        balcony: v.pipe(
          v.boolean(),
          v.description(
            'Balcony. An outdoor platform attached to a building and surrounded by a short wall, fence or other safety railing. The balcony is accessed through a door in a guestroom or suite and is for use by the guest staying in that room. May or may not include seating or outdoor furniture. Is not located on the ground floor. Also lanai.',
          ),
        ),
        balconyException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Balcony exception.'),
        ),
        livingAreaSqMeters: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            "Living area sq meters. The measurement in meters of the area of a guestroom's living space.",
          ),
        ),
        livingAreaSqMetersException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Living area sq meters exception.'),
        ),
        loft: v.pipe(
          v.boolean(),
          v.description(
            'Loft. A three-walled upper area accessed by stairs or a ladder that overlooks the lower area of a room.',
          ),
        ),
        loftException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Loft exception.'),
        ),
        nonSmoking: v.pipe(
          v.boolean(),
          v.description(
            'Non smoking. A guestroom in which the smoking of cigarettes, cigars and pipes is prohibited.',
          ),
        ),
        nonSmokingException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Non smoking exception.'),
        ),
        patio: v.pipe(
          v.boolean(),
          v.description(
            'Patio. A paved, outdoor area with seating attached to and accessed through a ground-floor guestroom for use by the occupants of the guestroom.',
          ),
        ),
        patioException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Patio exception.'),
        ),
        stairs: v.pipe(
          v.boolean(),
          v.description(
            'Stairs. There are steps leading from one level or story to another in the unit.',
          ),
        ),
        stairsException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Stairs exception.'),
        ),
      }),
    ),
    v.description('Information about the layout of the living area.'),
  ),
  v.metadata({ ref: 'LivingAreaLayout' }),
)

export type LivingAreaLayout = v.InferOutput<typeof LivingAreaLayoutSchema>

export const LivingAreaSleepingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bedsCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Beds count. The number of permanent beds present in a guestroom. Does not include rollaway beds, cribs or sofabeds.',
          ),
        ),
        bedsCountException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Beds count exception.'),
        ),
        bunkBedsCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Bunk beds count. The number of furniture pieces in which one framed mattress is fixed directly above another by means of a physical frame. This allows one person(s) to sleep in the bottom bunk and one person(s) to sleep in the top bunk. Also known as double decker bed.',
          ),
        ),
        bunkBedsCountException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Bunk beds count exception.'),
        ),
        cribsCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Cribs count. The number of small beds for an infant or toddler that the guestroom can obtain. The bed is surrounded by a high railing to prevent the child from falling or climbing out of the bed',
          ),
        ),
        cribsCountException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Cribs count exception.'),
        ),
        doubleBedsCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Double beds count. The number of medium beds measuring 53"W x 75"L (135cm x 191cm). Also known as full size bed.',
          ),
        ),
        doubleBedsCountException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Double beds count exception.'),
        ),
        featherPillows: v.pipe(
          v.boolean(),
          v.description(
            'Feather pillows. The option for guests to obtain bed pillows that are stuffed with the feathers and down of ducks or geese.',
          ),
        ),
        featherPillowsException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Feather pillows exception.'),
        ),
        hypoallergenicBedding: v.pipe(
          v.boolean(),
          v.description(
            'Hypoallergenic bedding. Bedding such as linens, pillows, mattress covers and/or mattresses that are made of materials known to be resistant to allergens such as mold, dust and dander.',
          ),
        ),
        hypoallergenicBeddingException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Hypoallergenic bedding exception.'),
        ),
        kingBedsCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'King beds count. The number of large beds measuring 76"W x 80"L (193cm x 102cm). Most often meant to accompany two people. Includes California king and super king.',
          ),
        ),
        kingBedsCountException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('King beds count exception.'),
        ),
        memoryFoamPillows: v.pipe(
          v.boolean(),
          v.description(
            'Memory foam pillows. The option for guests to obtain bed pillows that are stuffed with a man-made foam that responds to body heat by conforming to the body closely, and then recovers its shape when the pillow cools down.',
          ),
        ),
        memoryFoamPillowsException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Memory foam pillows exception.'),
        ),
        otherBedsCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Other beds count. The number of beds that are not standard mattress and boxspring setups such as Japanese tatami mats, trundle beds, air mattresses and cots.',
          ),
        ),
        otherBedsCountException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Other beds count exception.'),
        ),
        queenBedsCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Queen beds count. The number of medium-large beds measuring 60"W x 80"L (152cm x 102cm).',
          ),
        ),
        queenBedsCountException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Queen beds count exception.'),
        ),
        rollAwayBedsCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Roll away beds count. The number of mattresses on wheeled frames that can be folded in half and rolled away for easy storage that the guestroom can obtain upon request.',
          ),
        ),
        rollAwayBedsCountException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Roll away beds count exception.'),
        ),
        singleOrTwinBedsCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Single or twin count beds. The number of smaller beds measuring 38"W x 75"L (97cm x 191cm) that can accommodate one adult.',
          ),
        ),
        singleOrTwinBedsCountException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Single or twin beds count exception.'),
        ),
        sofaBedsCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Sofa beds count. The number of specially designed sofas that can be made to serve as a bed by lowering its hinged upholstered back to horizontal position or by pulling out a concealed mattress.',
          ),
        ),
        sofaBedsCountException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Sofa beds count exception.'),
        ),
        syntheticPillows: v.pipe(
          v.boolean(),
          v.description(
            'Synthetic pillows. The option for guests to obtain bed pillows stuffed with polyester material crafted to reproduce the feel of a pillow stuffed with down and feathers.',
          ),
        ),
        syntheticPillowsException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Synthetic pillows exception.'),
        ),
      }),
    ),
    v.description('Information about sleeping features in the living area.'),
  ),
  v.metadata({ ref: 'LivingAreaSleeping' }),
)

export type LivingAreaSleeping = v.InferOutput<typeof LivingAreaSleepingSchema>

export const LivingAreaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        accessibility: v.pipe(
          LivingAreaAccessibilitySchema,
          v.description('Accessibility features of the living area.'),
        ),
        eating: v.pipe(
          LivingAreaEatingSchema,
          v.description('Information about eating features in the living area.'),
        ),
        features: v.pipe(LivingAreaFeaturesSchema, v.description('Features in the living area.')),
        layout: v.pipe(
          LivingAreaLayoutSchema,
          v.description('Information about the layout of the living area.'),
        ),
        sleeping: v.pipe(
          LivingAreaSleepingSchema,
          v.description('Information about sleeping features in the living area.'),
        ),
      }),
    ),
    v.description(
      'An individual room, such as kitchen, bathroom, bedroom, within a bookable guest unit.',
    ),
  ),
  v.metadata({ ref: 'LivingArea' }),
)

export type LivingArea = v.InferOutput<typeof LivingAreaSchema>

export const ViewsFromUnitSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        beachView: v.pipe(
          v.boolean(),
          v.description(
            'Beach view. A guestroom that features a window through which guests can see the beach.',
          ),
        ),
        beachViewException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Beach view exception.'),
        ),
        cityView: v.pipe(
          v.boolean(),
          v.description(
            'City view. A guestroom that features a window through which guests can see the buildings, parks and/or streets of the city.',
          ),
        ),
        cityViewException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('City view exception.'),
        ),
        gardenView: v.pipe(
          v.boolean(),
          v.description(
            'Garden view. A guestroom that features a window through which guests can see a garden.',
          ),
        ),
        gardenViewException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Garden view exception.'),
        ),
        lakeView: v.pipe(v.boolean(), v.description('Lake view.')),
        lakeViewException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Lake view exception.'),
        ),
        landmarkView: v.pipe(
          v.boolean(),
          v.description(
            'Landmark view. A guestroom that features a window through which guests can see a landmark such as the countryside, a golf course, the forest, a park, a rain forst, a mountain or a slope.',
          ),
        ),
        landmarkViewException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Landmark view exception.'),
        ),
        oceanView: v.pipe(
          v.boolean(),
          v.description(
            'Ocean view. A guestroom that features a window through which guests can see the ocean.',
          ),
        ),
        oceanViewException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Ocean view exception.'),
        ),
        poolView: v.pipe(
          v.boolean(),
          v.description(
            "Pool view. A guestroom that features a window through which guests can see the hotel's swimming pool.",
          ),
        ),
        poolViewException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Pool view exception.'),
        ),
        valleyView: v.pipe(
          v.boolean(),
          v.description(
            'Valley view. A guestroom that features a window through which guests can see over a valley.',
          ),
        ),
        valleyViewException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Valley view exception.'),
        ),
      }),
    ),
    v.description('Views available from the guest unit itself.'),
  ),
  v.metadata({ ref: 'ViewsFromUnit' }),
)

export type ViewsFromUnit = v.InferOutput<typeof ViewsFromUnitSchema>

export const GuestUnitFeaturesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bungalowOrVilla: v.pipe(
          v.boolean(),
          v.description(
            'Bungalow or villa. An independent structure that is part of a hotel or resort that is rented to one party for a vacation stay. The hotel or resort may be completely comprised of bungalows or villas, or they may be one of several guestroom options. Guests in the bungalows or villas most often have the same, if not more, amenities and services offered to guests in other guestroom types.',
          ),
        ),
        bungalowOrVillaException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Bungalow or villa exception.'),
        ),
        connectingUnitAvailable: v.pipe(
          v.boolean(),
          v.description(
            'Connecting unit available. A guestroom type that features access to an adjacent guestroom for the purpose of booking both rooms. Most often used by families who need more than one room to accommodate the number of people in their group.',
          ),
        ),
        connectingUnitAvailableException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Connecting unit available exception.'),
        ),
        executiveFloor: v.pipe(
          v.boolean(),
          v.description(
            "Executive floor. A floor of the hotel where the guestrooms are only bookable by members of the hotel's frequent guest membership program. Benefits of this room class include access to a designated lounge which may or may not feature free breakfast, cocktails or other perks specific to members of the program.",
          ),
        ),
        executiveFloorException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Executive floor exception.'),
        ),
        maxAdultOccupantsCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Max adult occupants count. The total number of adult guests allowed to stay overnight in the guestroom.',
          ),
        ),
        maxAdultOccupantsCountException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Max adult occupants count exception.'),
        ),
        maxChildOccupantsCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Max child occupants count. The total number of children allowed to stay overnight in the room.',
          ),
        ),
        maxChildOccupantsCountException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Max child occupants count exception.'),
        ),
        maxOccupantsCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Max occupants count. The total number of guests allowed to stay overnight in the guestroom.',
          ),
        ),
        maxOccupantsCountException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Max occupants count exception.'),
        ),
        privateHome: v.pipe(
          v.boolean(),
          v.description(
            "Private home. A privately owned home (house, townhouse, apartment, cabin, bungalow etc) that may or not serve as the owner's residence, but is rented out in its entirety or by the room(s) to paying guest(s) for vacation stays. Not for lease-based, long-term residency.",
          ),
        ),
        privateHomeException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Private home exception.'),
        ),
        suite: v.pipe(
          v.boolean(),
          v.description(
            'Suite. A guestroom category that implies both a bedroom area and a separate living area. There may or may not be full walls and doors separating the two areas, but regardless, they are very distinct. Does not mean a couch or chair in a bedroom.',
          ),
        ),
        suiteException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Suite exception.'),
        ),
        tier: v.pipe(
          v.picklist(['UNIT_TIER_UNSPECIFIED', 'STANDARD_UNIT', 'DELUXE_UNIT']),
          v.description(
            'Tier. Classification of the unit based on available features/amenities. A non-standard tier is only permitted if at least one other unit type falls under the standard tier.',
          ),
        ),
        tierException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Tier exception.'),
        ),
        totalLivingAreas: v.pipe(
          LivingAreaSchema,
          v.description('Features available in the living areas in the guest unit.'),
        ),
        views: v.pipe(
          ViewsFromUnitSchema,
          v.description('Views available from the guest unit itself.'),
        ),
      }),
    ),
    v.description('Features and available amenities in the guest unit.'),
  ),
  v.metadata({ ref: 'GuestUnitFeatures' }),
)

export type GuestUnitFeatures = v.InferOutput<typeof GuestUnitFeaturesSchema>

export const GuestUnitTypeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        codes: v.pipe(
          v.array(v.string()),
          v.description(
            'Required. Unit or room code identifiers for a single GuestUnitType. Each code must be unique within a Lodging instance.',
          ),
        ),
        features: v.pipe(
          GuestUnitFeaturesSchema,
          v.description('Features and available amenities of the GuestUnitType.'),
        ),
        label: v.pipe(
          v.string(),
          v.description(
            'Required. Short, English label or name of the GuestUnitType. Target <50 chars.',
          ),
        ),
      }),
    ),
    v.description('A specific type of unit primarily defined by its features.'),
  ),
  v.metadata({ ref: 'GuestUnitType' }),
)

export type GuestUnitType = v.InferOutput<typeof GuestUnitTypeSchema>

export const IncreasedFoodSafetySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        diningAreasAdditionalSanitation: v.pipe(
          v.boolean(),
          v.description('Additional sanitation in dining areas.'),
        ),
        diningAreasAdditionalSanitationException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Dining areas additional sanitation exception.'),
        ),
        disposableFlatware: v.pipe(v.boolean(), v.description('Disposable flatware.')),
        disposableFlatwareException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Disposable flatware exception.'),
        ),
        foodPreparationAndServingAdditionalSafety: v.pipe(
          v.boolean(),
          v.description('Additional safety measures during food prep and serving.'),
        ),
        foodPreparationAndServingAdditionalSafetyException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Food preparation and serving additional safety exception.'),
        ),
        individualPackagedMeals: v.pipe(v.boolean(), v.description('Individually-packaged meals.')),
        individualPackagedMealsException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Individual packaged meals exception.'),
        ),
        singleUseFoodMenus: v.pipe(v.boolean(), v.description('Single-use menus.')),
        singleUseFoodMenusException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Single use food menus exception.'),
        ),
      }),
    ),
    v.description('Increased food safety measures implemented by the hotel during COVID-19.'),
  ),
  v.metadata({ ref: 'IncreasedFoodSafety' }),
)

export type IncreasedFoodSafety = v.InferOutput<typeof IncreasedFoodSafetySchema>

export const MinimizedContactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        contactlessCheckinCheckout: v.pipe(
          v.boolean(),
          v.description('No-contact check-in and check-out.'),
        ),
        contactlessCheckinCheckoutException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Contactless check-in check-out exception.'),
        ),
        digitalGuestRoomKeys: v.pipe(
          v.boolean(),
          v.description('Keyless mobile entry to guest rooms.'),
        ),
        digitalGuestRoomKeysException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Digital guest room keys exception.'),
        ),
        housekeepingScheduledRequestOnly: v.pipe(
          v.boolean(),
          v.description('Housekeeping scheduled by request only.'),
        ),
        housekeepingScheduledRequestOnlyException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Housekeeping scheduled request only exception.'),
        ),
        noHighTouchItemsCommonAreas: v.pipe(
          v.boolean(),
          v.description('High-touch items, such as magazines, removed from common areas.'),
        ),
        noHighTouchItemsCommonAreasException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('No high touch items common areas exception.'),
        ),
        noHighTouchItemsGuestRooms: v.pipe(
          v.boolean(),
          v.description('High-touch items, such as decorative pillows, removed from guest rooms.'),
        ),
        noHighTouchItemsGuestRoomsException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('No high touch items guest rooms exception.'),
        ),
        plasticKeycardsDisinfected: v.pipe(
          v.boolean(),
          v.description('Plastic key cards are disinfected or discarded.'),
        ),
        plasticKeycardsDisinfectedException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Plastic keycards disinfected exception.'),
        ),
        roomBookingsBuffer: v.pipe(
          v.boolean(),
          v.description('Buffer maintained between room bookings.'),
        ),
        roomBookingsBufferException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Room bookings buffer exception.'),
        ),
      }),
    ),
    v.description('Minimized contact measures implemented by the hotel during COVID-19.'),
  ),
  v.metadata({ ref: 'MinimizedContact' }),
)

export type MinimizedContact = v.InferOutput<typeof MinimizedContactSchema>

export const PersonalProtectionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        commonAreasOfferSanitizingItems: v.pipe(
          v.boolean(),
          v.description('Hand-sanitizer and/or sanitizing wipes are offered in common areas.'),
        ),
        commonAreasOfferSanitizingItemsException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Common areas offer sanitizing items exception.'),
        ),
        faceMaskRequired: v.pipe(v.boolean(), v.description('Masks required on the property.')),
        faceMaskRequiredException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Face mask required exception.'),
        ),
        guestRoomHygieneKitsAvailable: v.pipe(
          v.boolean(),
          v.description(
            'In-room hygiene kits with masks, hand sanitizer, and/or antibacterial wipes.',
          ),
        ),
        guestRoomHygieneKitsAvailableException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Guest room hygiene kits available exception.'),
        ),
        protectiveEquipmentAvailable: v.pipe(
          v.boolean(),
          v.description('Masks and/or gloves available for guests.'),
        ),
        protectiveEquipmentAvailableException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Protective equipment available exception.'),
        ),
      }),
    ),
    v.description('Personal protection measures implemented by the hotel during COVID-19.'),
  ),
  v.metadata({ ref: 'PersonalProtection' }),
)

export type PersonalProtection = v.InferOutput<typeof PersonalProtectionSchema>

export const PhysicalDistancingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        commonAreasPhysicalDistancingArranged: v.pipe(
          v.boolean(),
          v.description('Common areas arranged to maintain physical distancing.'),
        ),
        commonAreasPhysicalDistancingArrangedException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Common areas physical distancing arranged exception.'),
        ),
        physicalDistancingRequired: v.pipe(
          v.boolean(),
          v.description('Physical distancing required.'),
        ),
        physicalDistancingRequiredException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Physical distancing required exception.'),
        ),
        safetyDividers: v.pipe(
          v.boolean(),
          v.description('Safety dividers at front desk and other locations.'),
        ),
        safetyDividersException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Safety dividers exception.'),
        ),
        sharedAreasLimitedOccupancy: v.pipe(
          v.boolean(),
          v.description('Guest occupancy limited within shared facilities.'),
        ),
        sharedAreasLimitedOccupancyException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Shared areas limited occupancy exception.'),
        ),
        wellnessAreasHavePrivateSpaces: v.pipe(
          v.boolean(),
          v.description('Private spaces designated in spa and wellness areas.'),
        ),
        wellnessAreasHavePrivateSpacesException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Wellness areas have private spaces exception.'),
        ),
      }),
    ),
    v.description('Physical distancing measures implemented by the hotel during COVID-19.'),
  ),
  v.metadata({ ref: 'PhysicalDistancing' }),
)

export type PhysicalDistancing = v.InferOutput<typeof PhysicalDistancingSchema>

export const HealthAndSafetySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        enhancedCleaning: v.pipe(
          EnhancedCleaningSchema,
          v.description('Enhanced cleaning measures implemented by the hotel during COVID-19.'),
        ),
        increasedFoodSafety: v.pipe(
          IncreasedFoodSafetySchema,
          v.description('Increased food safety measures implemented by the hotel during COVID-19.'),
        ),
        minimizedContact: v.pipe(
          MinimizedContactSchema,
          v.description('Minimized contact measures implemented by the hotel during COVID-19.'),
        ),
        personalProtection: v.pipe(
          PersonalProtectionSchema,
          v.description('Personal protection measures implemented by the hotel during COVID-19.'),
        ),
        physicalDistancing: v.pipe(
          PhysicalDistancingSchema,
          v.description('Physical distancing measures implemented by the hotel during COVID-19.'),
        ),
      }),
    ),
    v.description('Health and safety measures implemented by the hotel during COVID-19.'),
  ),
  v.metadata({ ref: 'HealthAndSafety' }),
)

export type HealthAndSafety = v.InferOutput<typeof HealthAndSafetySchema>

export const HousekeepingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dailyHousekeeping: v.pipe(
          v.boolean(),
          v.description(
            "Daily housekeeping. Guest units are cleaned by hotel staff daily during guest's stay.",
          ),
        ),
        dailyHousekeepingException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Daily housekeeping exception.'),
        ),
        housekeepingAvailable: v.pipe(
          v.boolean(),
          v.description(
            "Housekeeping available. Guest units are cleaned by hotel staff during guest's stay. Schedule may vary from daily, weekly, or specific days of the week.",
          ),
        ),
        housekeepingAvailableException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Housekeeping available exception.'),
        ),
        turndownService: v.pipe(
          v.boolean(),
          v.description(
            'Turndown service. Hotel staff enters guest units to prepare the bed for sleep use. May or may not include some light housekeeping. May or may not include an evening snack or candy. Also known as evening service.',
          ),
        ),
        turndownServiceException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Turndown service exception.'),
        ),
      }),
    ),
    v.description(
      'Conveniences provided in guest units to facilitate an easier, more comfortable stay.',
    ),
  ),
  v.metadata({ ref: 'Housekeeping' }),
)

export type Housekeeping = v.InferOutput<typeof HousekeepingSchema>

export const LodgingMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        updateTime: v.pipe(
          v.string(),
          v.description(
            'Required. The latest time at which the Lodging data is asserted to be true in the real world. This is not necessarily the time at which the request is made.',
          ),
        ),
      }),
    ),
    v.description('Metadata for the Lodging.'),
  ),
  v.metadata({ ref: 'LodgingMetadata' }),
)

export type LodgingMetadata = v.InferOutput<typeof LodgingMetadataSchema>

export const ParkingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        electricCarChargingStations: v.pipe(
          v.boolean(),
          v.description(
            'Electric car charging stations. Electric power stations, usually located outdoors, into which guests plug their electric cars to receive a charge.',
          ),
        ),
        electricCarChargingStationsException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Electric car charging stations exception.'),
        ),
        freeParking: v.pipe(
          v.boolean(),
          v.description(
            'Free parking. The hotel allows the cars of guests to be parked for free. Parking facility may be an outdoor lot or an indoor garage, but must be onsite. Nearby parking does not apply. Parking may be performed by the guest or by hotel staff. Free parking must be available to all guests (limited conditions does not apply).',
          ),
        ),
        freeParkingException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Free parking exception.'),
        ),
        freeSelfParking: v.pipe(
          v.boolean(),
          v.description(
            'Free self parking. Guests park their own cars for free. Parking facility may be an outdoor lot or an indoor garage, but must be onsite. Nearby parking does not apply.',
          ),
        ),
        freeSelfParkingException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Free self parking exception.'),
        ),
        freeValetParking: v.pipe(
          v.boolean(),
          v.description(
            'Free valet parking. Hotel staff member parks the cars of guests. Parking with this service is free.',
          ),
        ),
        freeValetParkingException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Free valet parking exception.'),
        ),
        parkingAvailable: v.pipe(
          v.boolean(),
          v.description(
            'Parking available. The hotel allows the cars of guests to be parked. Can be free or for a fee. Parking facility may be an outdoor lot or an indoor garage, but must be onsite. Nearby parking does not apply. Parking may be performed by the guest or by hotel staff.',
          ),
        ),
        parkingAvailableException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Parking available exception.'),
        ),
        selfParkingAvailable: v.pipe(
          v.boolean(),
          v.description(
            'Self parking available. Guests park their own cars. Parking facility may be an outdoor lot or an indoor garage, but must be onsite. Nearby parking does not apply. Can be free or for a fee.',
          ),
        ),
        selfParkingAvailableException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Self parking available exception.'),
        ),
        valetParkingAvailable: v.pipe(
          v.boolean(),
          v.description(
            'Valet parking available. Hotel staff member parks the cars of guests. Parking with this service can be free or for a fee.',
          ),
        ),
        valetParkingAvailableException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Valet parking available exception.'),
        ),
      }),
    ),
    v.description('Parking options at the property.'),
  ),
  v.metadata({ ref: 'Parking' }),
)

export type Parking = v.InferOutput<typeof ParkingSchema>

export const PetsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        catsAllowed: v.pipe(
          v.boolean(),
          v.description(
            'Cats allowed. Domesticated felines are permitted at the property and allowed to stay in the guest room of their owner. May or may not require a fee.',
          ),
        ),
        catsAllowedException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Cats allowed exception.'),
        ),
        dogsAllowed: v.pipe(
          v.boolean(),
          v.description(
            'Dogs allowed. Domesticated canines are permitted at the property and allowed to stay in the guest room of their owner. May or may not require a fee.',
          ),
        ),
        dogsAllowedException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Dogs allowed exception.'),
        ),
        petsAllowed: v.pipe(
          v.boolean(),
          v.description(
            'Pets allowed. Household animals are allowed at the property and in the specific guest room of their owner. May or may not include dogs, cats, reptiles and/or fish. May or may not require a fee. Service animals are not considered to be pets, so not governed by this policy.',
          ),
        ),
        petsAllowedException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Pets allowed exception.'),
        ),
        petsAllowedFree: v.pipe(
          v.boolean(),
          v.description(
            'Pets allowed free. Household animals are allowed at the property and in the specific guest room of their owner for free. May or may not include dogs, cats, reptiles, and/or fish.',
          ),
        ),
        petsAllowedFreeException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Pets allowed free exception.'),
        ),
      }),
    ),
    v.description('Policies regarding guest-owned animals.'),
  ),
  v.metadata({ ref: 'Pets' }),
)

export type Pets = v.InferOutput<typeof PetsSchema>

export const TimeOfDaySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        hours: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
          ),
        ),
        minutes: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Minutes of hour of day. Must be from 0 to 59.'),
        ),
        nanos: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.'),
        ),
        seconds: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
          ),
        ),
      }),
    ),
    v.description(
      'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
    ),
  ),
  v.metadata({ ref: 'TimeOfDay' }),
)

export type TimeOfDay = v.InferOutput<typeof TimeOfDaySchema>

export const PaymentOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cash: v.pipe(
          v.boolean(),
          v.description('Cash. The hotel accepts payment by paper/coin currency.'),
        ),
        cashException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Cash exception.'),
        ),
        cheque: v.pipe(
          v.boolean(),
          v.description(
            "Cheque. The hotel accepts a printed document issued by the guest's bank in the guest's name as a form of payment.",
          ),
        ),
        chequeException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Cheque exception.'),
        ),
        creditCard: v.pipe(
          v.boolean(),
          v.description(
            'Credit card. The hotel accepts payment by a card issued by a bank or credit card company. Also known as charge card, debit card, bank card, or charge plate.',
          ),
        ),
        creditCardException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Credit card exception.'),
        ),
        debitCard: v.pipe(
          v.boolean(),
          v.description(
            "Debit card. The hotel accepts a bank-issued card that immediately deducts the charged funds from the guest's bank account upon processing.",
          ),
        ),
        debitCardException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Debit card exception.'),
        ),
        mobileNfc: v.pipe(
          v.boolean(),
          v.description(
            "Mobile nfc. The hotel has the compatible computer hardware terminal that reads and charges a payment app on the guest's smartphone without requiring the two devices to make physical contact. Also known as Apple Pay, Google Pay, Samsung Pay.",
          ),
        ),
        mobileNfcException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Mobile nfc exception.'),
        ),
      }),
    ),
    v.description('Forms of payment accepted at the property.'),
  ),
  v.metadata({ ref: 'PaymentOptions' }),
)

export type PaymentOptions = v.InferOutput<typeof PaymentOptionsSchema>

export const PoliciesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        allInclusiveAvailable: v.pipe(
          v.boolean(),
          v.description(
            'All inclusive available. The hotel offers a rate option that includes the cost of the room, meals, activities, and other amenities that might otherwise be charged separately.',
          ),
        ),
        allInclusiveAvailableException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('All inclusive available exception.'),
        ),
        allInclusiveOnly: v.pipe(
          v.boolean(),
          v.description(
            'All inclusive only. The only rate option offered by the hotel is a rate that includes the cost of the room, meals, activities and other amenities that might otherwise be charged separately.',
          ),
        ),
        allInclusiveOnlyException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('All inclusive only exception.'),
        ),
        checkinTime: v.pipe(
          TimeOfDaySchema,
          v.description(
            'Check-in time. The time of the day at which the hotel begins providing guests access to their unit at the beginning of their stay.',
          ),
        ),
        checkinTimeException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Check-in time exception.'),
        ),
        checkoutTime: v.pipe(
          TimeOfDaySchema,
          v.description(
            "Check-out time. The time of the day on the last day of a guest's reserved stay at which the guest must vacate their room and settle their bill. Some hotels may offer late or early check out for a fee.",
          ),
        ),
        checkoutTimeException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Check-out time exception.'),
        ),
        kidsStayFree: v.pipe(
          v.boolean(),
          v.description(
            "Kids stay free. The children of guests are allowed to stay in the room/suite of a parent or adult without an additional fee. The policy may or may not stipulate a limit of the child's age or the overall number of children allowed.",
          ),
        ),
        kidsStayFreeException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Kids stay free exception.'),
        ),
        maxChildAge: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Max child age. The hotel allows children up to a certain age to stay in the room/suite of a parent or adult without an additional fee.',
          ),
        ),
        maxChildAgeException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Max child age exception.'),
        ),
        maxKidsStayFreeCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Max kids stay free count. The hotel allows a specific, defined number of children to stay in the room/suite of a parent or adult without an additional fee.',
          ),
        ),
        maxKidsStayFreeCountException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Max kids stay free count exception.'),
        ),
        paymentOptions: v.pipe(
          PaymentOptionsSchema,
          v.description('Forms of payment accepted at the property.'),
        ),
        smokeFreeProperty: v.pipe(
          v.boolean(),
          v.description(
            'Smoke free property. Smoking is not allowed inside the building, on balconies, or in outside spaces. Hotels that offer a designated area for guests to smoke are not considered smoke-free properties.',
          ),
        ),
        smokeFreePropertyException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Smoke free property exception.'),
        ),
      }),
    ),
    v.description('Property rules that impact guests.'),
  ),
  v.metadata({ ref: 'Policies' }),
)

export type Policies = v.InferOutput<typeof PoliciesSchema>

export const PoolsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        adultPool: v.pipe(
          v.boolean(),
          v.description(
            'Adult pool. A pool restricted for use by adults only. Can be indoors or outdoors.',
          ),
        ),
        adultPoolException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Adult pool exception.'),
        ),
        hotTub: v.pipe(
          v.boolean(),
          v.description(
            'Hot tub. A man-made pool containing bubbling water maintained at a higher temperature and circulated by aerating jets for the purpose of soaking, relaxation and hydrotherapy. Can be indoors or outdoors. Not used for active swimming. Also known as Jacuzzi. Hot tub must be in a common area where all guests can access it. Does not apply to room-specific hot tubs that are only accessible to guest occupying that room.',
          ),
        ),
        hotTubException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Hot tub exception.'),
        ),
        indoorPool: v.pipe(
          v.boolean(),
          v.description(
            'Indoor pool. A pool located inside the hotel and available for guests to use for swimming and/or soaking. Use may or may not be restricted to adults and/or children.',
          ),
        ),
        indoorPoolException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Indoor pool exception.'),
        ),
        indoorPoolsCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Indoor pools count. The sum of all indoor pools at the hotel.'),
        ),
        indoorPoolsCountException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Indoor pools count exception.'),
        ),
        lazyRiver: v.pipe(
          v.boolean(),
          v.description(
            'Lazy river. A man-made pool or several interconnected recreational pools built to mimic the shape and current of a winding river where guests float in the water on inflated rubber tubes. Can be indoors or outdoors.',
          ),
        ),
        lazyRiverException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Lazy river exception.'),
        ),
        lifeguard: v.pipe(
          v.boolean(),
          v.description(
            "Lifeguard. A trained member of the hotel staff stationed by the hotel's indoor or outdoor swimming area and responsible for the safety of swimming guests.",
          ),
        ),
        lifeguardException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Lifeguard exception.'),
        ),
        outdoorPool: v.pipe(
          v.boolean(),
          v.description(
            'Outdoor pool. A pool located outside on the grounds of the hotel and available for guests to use for swimming, soaking or recreation. Use may or may not be restricted to adults and/or children.',
          ),
        ),
        outdoorPoolException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Outdoor pool exception.'),
        ),
        outdoorPoolsCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Outdoor pools count. The sum of all outdoor pools at the hotel.'),
        ),
        outdoorPoolsCountException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Outdoor pools count exception.'),
        ),
        pool: v.pipe(
          v.boolean(),
          v.description(
            'Pool. The presence of a pool, either indoors or outdoors, for guests to use for swimming and/or soaking. Use may or may not be restricted to adults and/or children.',
          ),
        ),
        poolException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Pool exception.'),
        ),
        poolsCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Pools count. The sum of all pools at the hotel.'),
        ),
        poolsCountException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Pools count exception.'),
        ),
        wadingPool: v.pipe(
          v.boolean(),
          v.description(
            'Wading pool. A shallow pool designed for small children to play in. Can be indoors or outdoors. Also known as kiddie pool.',
          ),
        ),
        wadingPoolException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Wading pool exception.'),
        ),
        waterPark: v.pipe(
          v.boolean(),
          v.description(
            'Water park. An aquatic recreation area with a large pool or series of pools that has features such as a water slide or tube, wavepool, fountains, rope swings, and/or obstacle course. Can be indoors or outdoors. Also known as adventure pool.',
          ),
        ),
        waterParkException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Water park exception.'),
        ),
        waterslide: v.pipe(
          v.boolean(),
          v.description(
            'Waterslide. A continuously wetted chute positioned by an indoor or outdoor pool which people slide down into the water.',
          ),
        ),
        waterslideException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Waterslide exception.'),
        ),
        wavePool: v.pipe(
          v.boolean(),
          v.description(
            "Wave pool. A large indoor or outdoor pool with a machine that produces water currents to mimic the ocean's crests.",
          ),
        ),
        wavePoolException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Wave pool exception.'),
        ),
      }),
    ),
    v.description('Swimming pool or recreational water facilities available at the hotel.'),
  ),
  v.metadata({ ref: 'Pools' }),
)

export type Pools = v.InferOutput<typeof PoolsSchema>

export const PropertySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        builtYear: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Built year. The year that construction of the property was completed.'),
        ),
        builtYearException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Built year exception.'),
        ),
        floorsCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Floors count. The number of stories the building has from the ground floor to the top floor that are accessible to guests.',
          ),
        ),
        floorsCountException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Floors count exception.'),
        ),
        lastRenovatedYear: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Last renovated year. The year when the most recent renovation of the property was completed. Renovation may include all or any combination of the following: the units, the public spaces, the exterior, or the interior.',
          ),
        ),
        lastRenovatedYearException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Last renovated year exception.'),
        ),
        roomsCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Rooms count. The total number of rooms and suites bookable by guests for an overnight stay. Does not include event space, public spaces, conference rooms, fitness rooms, business centers, spa, salon, restaurants/bars, or shops.',
          ),
        ),
        roomsCountException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Rooms count exception.'),
        ),
      }),
    ),
    v.description(
      "General factual information about the property's physical structure and important dates.",
    ),
  ),
  v.metadata({ ref: 'Property' }),
)

export type Property = v.InferOutput<typeof PropertySchema>

export const LanguageSpokenSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        languageCode: v.pipe(
          v.string(),
          v.description(
            'Required. The BCP-47 language code for the spoken language. Currently accepted codes: ar, de, en, es, fil, fr, hi, id, it, ja, ko, nl, pt, ru, vi, yue, zh.',
          ),
        ),
        spoken: v.pipe(
          v.boolean(),
          v.description('At least one member of the staff can speak the language.'),
        ),
        spokenException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Spoken exception.'),
        ),
      }),
    ),
    v.description('Language spoken by at least one staff member.'),
  ),
  v.metadata({ ref: 'LanguageSpoken' }),
)

export type LanguageSpoken = v.InferOutput<typeof LanguageSpokenSchema>

export const ServicesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        baggageStorage: v.pipe(
          v.boolean(),
          v.description(
            'Baggage storage. A provision for guests to leave their bags at the hotel when they arrive for their stay before the official check-in time. May or may not apply for guests who wish to leave their bags after check-out and before departing the locale. Also known as bag dropoff.',
          ),
        ),
        baggageStorageException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Baggage storage exception.'),
        ),
        concierge: v.pipe(
          v.boolean(),
          v.description(
            'Concierge. Hotel staff member(s) responsible for facilitating an easy, comfortable stay through making reservations for meals, sourcing theater tickets, arranging tours, finding a doctor, making recommendations, and answering questions.',
          ),
        ),
        conciergeException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Concierge exception.'),
        ),
        convenienceStore: v.pipe(
          v.boolean(),
          v.description(
            'Convenience store. A shop at the hotel primarily selling snacks, drinks, non-prescription medicines, health and beauty aids, magazines and newspapers.',
          ),
        ),
        convenienceStoreException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Convenience store exception.'),
        ),
        currencyExchange: v.pipe(
          v.boolean(),
          v.description(
            "Currency exchange. A staff member or automated machine tasked with the transaction of providing the native currency of the hotel's locale in exchange for the foreign currency provided by a guest.",
          ),
        ),
        currencyExchangeException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Currency exchange exception.'),
        ),
        elevator: v.pipe(
          v.boolean(),
          v.description(
            'Elevator. A passenger elevator that transports guests from one story to another. Also known as lift.',
          ),
        ),
        elevatorException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Elevator exception.'),
        ),
        frontDesk: v.pipe(
          v.boolean(),
          v.description(
            'Front desk. A counter or desk in the lobby or the immediate interior of the hotel where a member of the staff greets guests and processes the information related to their stay (including check-in and check-out). May or may not be manned and open 24/7.',
          ),
        ),
        frontDeskException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Front desk exception.'),
        ),
        fullServiceLaundry: v.pipe(
          v.boolean(),
          v.description(
            'Full service laundry. Laundry and dry cleaning facilitated and handled by the hotel on behalf of the guest. Does not include the provision for guests to do their own laundry in on-site machines.',
          ),
        ),
        fullServiceLaundryException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Full service laundry exception.'),
        ),
        giftShop: v.pipe(
          v.boolean(),
          v.description(
            'Gift shop. An on-site store primarily selling souvenirs, mementos and other gift items. May or may not also sell sundries, magazines and newspapers, clothing, or snacks.',
          ),
        ),
        giftShopException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Gift shop exception.'),
        ),
        languagesSpoken: v.pipe(
          v.array(LanguageSpokenSchema),
          v.description('Languages spoken by at least one staff member.'),
        ),
        selfServiceLaundry: v.pipe(
          v.boolean(),
          v.description(
            'Self service laundry. On-site clothes washers and dryers accessible to guests for the purpose of washing and drying their own clothes. May or may not require payment to use the machines.',
          ),
        ),
        selfServiceLaundryException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Self service laundry exception.'),
        ),
        socialHour: v.pipe(
          v.boolean(),
          v.description(
            'Social hour. A reception with complimentary soft drinks, tea, coffee, wine and/or cocktails in the afternoon or evening. Can be hosted by hotel staff or guests may serve themselves. Also known as wine hour. The availability of coffee/tea in the lobby throughout the day does not constitute a social or wine hour.',
          ),
        ),
        socialHourException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Social hour exception.'),
        ),
        twentyFourHourFrontDesk: v.pipe(
          v.boolean(),
          v.description('24hr front desk. Front desk is staffed 24 hours a day.'),
        ),
        twentyFourHourFrontDeskException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('24hr front desk exception.'),
        ),
        wakeUpCalls: v.pipe(
          v.boolean(),
          v.description(
            'Wake up calls. By direction of the guest, a hotel staff member will phone the guest unit at the requested hour. Also known as morning call.',
          ),
        ),
        wakeUpCallsException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Wake up calls exception.'),
        ),
      }),
    ),
    v.description(
      'Conveniences or help provided by the property to facilitate an easier, more comfortable stay.',
    ),
  ),
  v.metadata({ ref: 'Services' }),
)

export type Services = v.InferOutput<typeof ServicesSchema>

export const SustainabilityCertificationsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        breeamCertification: v.pipe(
          v.picklist([
            'BREEAM_CERTIFICATION_UNSPECIFIED',
            'NO_BREEAM_CERTIFICATION',
            'BREEAM_PASS',
            'BREEAM_GOOD',
            'BREEAM_VERY_GOOD',
            'BREEAM_EXCELLENT',
            'BREEAM_OUTSTANDING',
          ]),
          v.description('BREEAM certification.'),
        ),
        breeamCertificationException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('BREEAM certification exception.'),
        ),
        ecoCertifications: v.pipe(
          v.array(EcoCertificationSchema),
          v.description('The eco certificates awarded to the hotel.'),
        ),
        leedCertification: v.pipe(
          v.picklist([
            'LEED_CERTIFICATION_UNSPECIFIED',
            'NO_LEED_CERTIFICATION',
            'LEED_CERTIFIED',
            'LEED_SILVER',
            'LEED_GOLD',
            'LEED_PLATINUM',
          ]),
          v.description(
            'LEED certification. Deprecated: this field is no longer populated. LEED certification status is now provided directly by USGBC.',
          ),
        ),
        leedCertificationException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description(
            'LEED certification exception. Deprecated: this field is no longer populated. LEED certification status is now provided directly by USGBC.',
          ),
        ),
      }),
    ),
    v.description('Sustainability certifications the hotel has been awarded.'),
  ),
  v.metadata({ ref: 'SustainabilityCertifications' }),
)

export type SustainabilityCertifications = v.InferOutput<typeof SustainabilityCertificationsSchema>

export const SustainableSourcingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ecoFriendlyToiletries: v.pipe(
          v.boolean(),
          v.description(
            'Eco friendly toiletries. Soap, shampoo, lotion, and other toiletries provided for guests have a nationally or internationally recognized sustainability certification, such as USDA Organic, EU Organic, or cruelty-free.',
          ),
        ),
        ecoFriendlyToiletriesException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Eco friendly toiletries exception.'),
        ),
        locallySourcedFoodAndBeverages: v.pipe(
          v.boolean(),
          v.description(
            'Locally sourced food and beverages. Property sources locally in order to lower the environmental footprint from reduced transportation and to stimulate the local economy. Products produced less than 62 miles from the establishment are normally considered as locally produced.',
          ),
        ),
        locallySourcedFoodAndBeveragesException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Locally sourced food and beverages exception.'),
        ),
        organicCageFreeEggs: v.pipe(
          v.boolean(),
          v.description(
            'Organic cage free eggs. The property sources 100% certified organic and cage-free eggs (shell, liquid, and egg products). Cage-free means hens are able to walk, spread their wings and lay their eggs in nests).',
          ),
        ),
        organicCageFreeEggsException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Organic cage free eggs exception.'),
        ),
        organicFoodAndBeverages: v.pipe(
          v.boolean(),
          v.description(
            'Organic food and beverages. At least 25% of food and beverages, by spend, are certified organic. Organic means products that are certified to one of the organic standard listed in the IFOAM family of standards. Qualifying certifications include USDA Organic and EU Organic, among others.',
          ),
        ),
        organicFoodAndBeveragesException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Organic food and beverages exception.'),
        ),
        responsiblePurchasingPolicy: v.pipe(
          v.boolean(),
          v.description(
            'Responsible purchasing policy. The property has a responsible procurement policy in place. Responsible means integration of social, ethical, and/or environmental performance factors into the procurement process when selecting suppliers.',
          ),
        ),
        responsiblePurchasingPolicyException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Responsible purchasing policy exception.'),
        ),
        responsiblySourcesSeafood: v.pipe(
          v.boolean(),
          v.description(
            'Responsibly sources seafood. The property does not source seafood from the Monterey Bay Aquarium Seafood Watch "avoid" list, and must sustainably source seafood listed as "good alternative," "eco-certified," and "best choice". The property has a policy outlining a commitment to source Marine Stewardship Council (MSC) and/or Aquaculture Stewardship Council (ASC) Chain of Custody certified seafood.',
          ),
        ),
        responsiblySourcesSeafoodException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Responsibly sources seafood exception.'),
        ),
        veganMeals: v.pipe(
          v.boolean(),
          v.description(
            'Vegan meals. The property provides vegan menu options for guests. Vegan food does not contain animal products or byproducts.',
          ),
        ),
        veganMealsException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Vegan meals exception.'),
        ),
        vegetarianMeals: v.pipe(
          v.boolean(),
          v.description(
            'Vegetarian meals. The property provides vegetarian menu options for guests. Vegetarian food does not contain meat, poultry, fish, or seafood.',
          ),
        ),
        vegetarianMealsException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Vegetarian meals exception.'),
        ),
      }),
    ),
    v.description('Sustainable sourcing practices implemented at the hotel.'),
  ),
  v.metadata({ ref: 'SustainableSourcing' }),
)

export type SustainableSourcing = v.InferOutput<typeof SustainableSourcingSchema>

export const WasteReductionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        compostableFoodContainersAndCutlery: v.pipe(
          v.boolean(),
          v.description(
            'Compostable food containers and cutlery. 100% of food service containers and to-go cutlery are compostable, and reusable utensils are offered wherever possible. Compostable materials are capable of undergoing biological decomposition in a compost site, such that material is not visually distinguishable and breaks down into carbon dioxide, water, inorganic compounds, and biomass.',
          ),
        ),
        compostableFoodContainersAndCutleryException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Compostable food containers and cutlery exception.'),
        ),
        compostsExcessFood: v.pipe(
          v.boolean(),
          v.description(
            'Composts excess food. The property has a program and/or policy for diverting waste from landfill by composting food and yard waste, either through compost collection and off-site processing or on-site compost processing.',
          ),
        ),
        compostsExcessFoodException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Composts excess food exception.'),
        ),
        donatesExcessFood: v.pipe(
          v.boolean(),
          v.description(
            'Donates excess food. The property has a program and/or policy for diverting waste from landfill that may include efforts to donate for human consumption or divert food for animal feed.',
          ),
        ),
        donatesExcessFoodException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Donates excess food exception.'),
        ),
        foodWasteReductionProgram: v.pipe(
          v.boolean(),
          v.description(
            'Food waste reduction program. The property has established a food waste reduction and donation program, aiming to reduce food waste by half. These programs typically use tools such as the Hotel Kitchen Toolkit and others to track waste and measure progress.',
          ),
        ),
        foodWasteReductionProgramException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Food waste reduction program exception.'),
        ),
        noSingleUsePlasticStraws: v.pipe(
          v.boolean(),
          v.description(
            'No single use plastic straws. The property bans single-use plastic straws.',
          ),
        ),
        noSingleUsePlasticStrawsException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('No single use plastic straws exception.'),
        ),
        noSingleUsePlasticWaterBottles: v.pipe(
          v.boolean(),
          v.description(
            'No single use plastic water bottles. The property bans single-use plastic water bottles.',
          ),
        ),
        noSingleUsePlasticWaterBottlesException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('No single use plastic water bottles exception.'),
        ),
        noStyrofoamFoodContainers: v.pipe(
          v.boolean(),
          v.description(
            'No styrofoam food containers. The property eliminates the use of Styrofoam in disposable food service items.',
          ),
        ),
        noStyrofoamFoodContainersException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('No styrofoam food containers exception.'),
        ),
        recyclingProgram: v.pipe(
          v.boolean(),
          v.description(
            'Recycling program. The property has a recycling program, aligned with LEED waste requirements, and a policy outlining efforts to send less than 50% of waste to landfill. The recycling program includes storage locations for recyclable materials, including mixed paper, corrugated cardboard, glass, plastics, and metals.',
          ),
        ),
        recyclingProgramException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Recycling program exception.'),
        ),
        refillableToiletryContainers: v.pipe(
          v.boolean(),
          v.description(
            'Refillable toiletry containers. The property has replaced miniature individual containers with refillable amenity dispensers for shampoo, conditioner, soap, and lotion.',
          ),
        ),
        refillableToiletryContainersException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Refillable toiletry containers exception.'),
        ),
        safelyDisposesBatteries: v.pipe(
          v.boolean(),
          v.description(
            'Safely disposes batteries. The property safely stores and disposes batteries.',
          ),
        ),
        safelyDisposesBatteriesException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Safely disposes batteries exception.'),
        ),
        safelyDisposesElectronics: v.pipe(
          v.boolean(),
          v.description(
            'Safely disposes electronics. The property has a reputable recycling program that keeps hazardous electronic parts and chemical compounds out of landfills, dumps and other unauthorized abandonment sites, and recycles/reuses applicable materials. (e.g. certified electronics recyclers).',
          ),
        ),
        safelyDisposesElectronicsException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Safely disposes electronics exception.'),
        ),
        safelyDisposesLightbulbs: v.pipe(
          v.boolean(),
          v.description(
            'Safely disposes lightbulbs. The property safely stores and disposes lightbulbs.',
          ),
        ),
        safelyDisposesLightbulbsException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Safely disposes lightbulbs exception.'),
        ),
        safelyHandlesHazardousSubstances: v.pipe(
          v.boolean(),
          v.description(
            'Safely handles hazardous substances. The property has a hazardous waste management program aligned wit GreenSeal and LEED requirements, and meets all regulatory requirements for hazardous waste disposal and recycling. Hazardous means substances that are classified as "hazardous" by an authoritative body (such as OSHA or DOT), are labeled with signal words such as "Danger," "Caution," "Warning," or are flammable, corrosive, or ignitable. Requirements include: - The property shall maintain records of the efforts it has made to replace the hazardous substances it uses with less hazardous alternatives. - An inventory of the hazardous materials stored on-site. - Products intended for cleaning, dishwashing, laundry, and pool maintenance shall be stored in clearly labeled containers. These containers shall be checked regularly for leaks, and replaced a necessary. - Spill containment devices shall be installed to collect spills, drips, or leaching of chemicals.',
          ),
        ),
        safelyHandlesHazardousSubstancesException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Safely handles hazardous substances exception.'),
        ),
        soapDonationProgram: v.pipe(
          v.boolean(),
          v.description(
            'Soap donation program. The property participates in a soap donation program such as Clean the World or something similar.',
          ),
        ),
        soapDonationProgramException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Soap donation program exception.'),
        ),
        toiletryDonationProgram: v.pipe(
          v.boolean(),
          v.description(
            'Toiletry donation program. The property participates in a toiletry donation program such as Clean the World or something similar.',
          ),
        ),
        toiletryDonationProgramException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Toiletry donation program exception.'),
        ),
        waterBottleFillingStations: v.pipe(
          v.boolean(),
          v.description(
            'Water bottle filling stations. The property offers water stations throughout the building for guest use.',
          ),
        ),
        waterBottleFillingStationsException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Water bottle filling stations exception.'),
        ),
      }),
    ),
    v.description('Waste reduction practices implemented at the hotel.'),
  ),
  v.metadata({ ref: 'WasteReduction' }),
)

export type WasteReduction = v.InferOutput<typeof WasteReductionSchema>

export const WaterConservationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        independentOrganizationAuditsWaterUse: v.pipe(
          v.boolean(),
          v.description(
            'Independent organization audits water use. The property conducts a water conservation audit every 5 years, the results of which are either verified by a third-party and/or published in external communications. A water conservation audit is a detailed assessment of the facility, providing recommendations to existing operations and procedures to improve water efficiency, available incentives or rebates, and opportunities for improvements through renovations or upgrades. Examples of organizations who conduct credible third party audits include: Engie Impact, and local utility providers (they often provide energy and water audits).',
          ),
        ),
        independentOrganizationAuditsWaterUseException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Independent organization audits water use exception.'),
        ),
        linenReuseProgram: v.pipe(
          v.boolean(),
          v.description('Linen reuse program. The property offers a linen reuse program.'),
        ),
        linenReuseProgramException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Linen reuse program exception.'),
        ),
        towelReuseProgram: v.pipe(
          v.boolean(),
          v.description('Towel reuse program. The property offers a towel reuse program.'),
        ),
        towelReuseProgramException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Towel reuse program exception.'),
        ),
        waterSavingShowers: v.pipe(
          v.boolean(),
          v.description(
            "Water saving showers. All of the property's guest rooms have shower heads that use no more than 2.0 gallons per minute (gpm).",
          ),
        ),
        waterSavingShowersException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Water saving showers exception.'),
        ),
        waterSavingSinks: v.pipe(
          v.boolean(),
          v.description(
            "Water saving sinks. All of the property's guest rooms have bathroom faucets that use a maximum of 1.5 gallons per minute (gpm), public restroom faucets do not exceed 0.5 gpm, and kitchen faucets (excluding faucets used exclusively for filling operations) do not exceed 2.2 gpm.",
          ),
        ),
        waterSavingSinksException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Water saving sinks exception.'),
        ),
        waterSavingToilets: v.pipe(
          v.boolean(),
          v.description(
            "Water saving toilets. All of the property's toilets use 1.6 gallons per flush, or less.",
          ),
        ),
        waterSavingToiletsException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Water saving toilets exception.'),
        ),
      }),
    ),
    v.description('Water conservation practices implemented at the hotel.'),
  ),
  v.metadata({ ref: 'WaterConservation' }),
)

export type WaterConservation = v.InferOutput<typeof WaterConservationSchema>

export const SustainabilitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        energyEfficiency: v.pipe(
          EnergyEfficiencySchema,
          v.description('Energy efficiency practices implemented at the hotel.'),
        ),
        sustainabilityCertifications: v.pipe(
          SustainabilityCertificationsSchema,
          v.description('Sustainability certifications the hotel has been awarded.'),
        ),
        sustainableSourcing: v.pipe(
          SustainableSourcingSchema,
          v.description('Sustainable sourcing practices implemented at the hotel.'),
        ),
        wasteReduction: v.pipe(
          WasteReductionSchema,
          v.description('Waste reduction practices implemented at the hotel.'),
        ),
        waterConservation: v.pipe(
          WaterConservationSchema,
          v.description('Water conservation practices implemented at the hotel.'),
        ),
      }),
    ),
    v.description('Sustainability practices implemented at the hotel.'),
  ),
  v.metadata({ ref: 'Sustainability' }),
)

export type Sustainability = v.InferOutput<typeof SustainabilitySchema>

export const TransportationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        airportShuttle: v.pipe(
          v.boolean(),
          v.description(
            "Airport shuttle. The hotel provides guests with a chauffeured van or bus to and from the airport. Can be free or for a fee. Guests may share the vehicle with other guests unknown to them. Applies if the hotel has a third-party shuttle service (office/desk etc.) within the hotel. As long as hotel provides this service, it doesn't matter if it's directly with them or a third party they work with. Does not apply if guest has to coordinate with an entity outside/other than the hotel.",
          ),
        ),
        airportShuttleException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Airport shuttle exception.'),
        ),
        carRentalOnProperty: v.pipe(
          v.boolean(),
          v.description(
            'Car rental on property. A branch of a rental car company with a processing desk in the hotel. Available cars for rent may be awaiting at the hotel or in a nearby lot.',
          ),
        ),
        carRentalOnPropertyException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Car rental on property exception.'),
        ),
        freeAirportShuttle: v.pipe(
          v.boolean(),
          v.description(
            'Free airport shuttle. Airport shuttle is free to guests. Must be free to all guests without any conditions.',
          ),
        ),
        freeAirportShuttleException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Free airport shuttle exception.'),
        ),
        freePrivateCarService: v.pipe(
          v.boolean(),
          v.description(
            'Free private car service. Private chauffeured car service is free to guests.',
          ),
        ),
        freePrivateCarServiceException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Free private car service exception.'),
        ),
        localShuttle: v.pipe(
          v.boolean(),
          v.description(
            'Local shuttle. A car, van or bus provided by the hotel to transport guests to destinations within a specified range of distance around the hotel. Usually shopping and/or convention centers, downtown districts, or beaches. Can be free or for a fee.',
          ),
        ),
        localShuttleException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Local shuttle exception.'),
        ),
        privateCarService: v.pipe(
          v.boolean(),
          v.description(
            'Private car service. Hotel provides a private chauffeured car to transport guests to destinations. Passengers in the car are either alone or are known to one another and have requested the car together. Service can be free or for a fee and travel distance is usually limited to a specific range. Not a taxi.',
          ),
        ),
        privateCarServiceException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Private car service exception.'),
        ),
        transfer: v.pipe(
          v.boolean(),
          v.description(
            'Transfer. Hotel provides a shuttle service or car service to take guests to and from the nearest airport or train station. Can be free or for a fee. Guests may share the vehicle with other guests unknown to them.',
          ),
        ),
        transferException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Transfer exception.'),
        ),
      }),
    ),
    v.description('Vehicles or vehicular services facilitated or owned by the property.'),
  ),
  v.metadata({ ref: 'Transportation' }),
)

export type Transportation = v.InferOutput<typeof TransportationSchema>

export const WellnessSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        doctorOnCall: v.pipe(
          v.boolean(),
          v.description(
            'Doctor on call. The hotel has a contract with a medical professional who provides services to hotel guests should they fall ill during their stay. The doctor may or may not have an on-site office or be at the hotel at all times.',
          ),
        ),
        doctorOnCallException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Doctor on call exception.'),
        ),
        ellipticalMachine: v.pipe(
          v.boolean(),
          v.description(
            'Elliptical machine. An electric, stationary fitness machine with pedals that simulates climbing, walking or running and provides a user-controlled range of speeds and tensions. May not have arm-controlled levers to work out the upper body as well. Commonly found in a gym, fitness room, health center, or health club.',
          ),
        ),
        ellipticalMachineException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Elliptical machine exception.'),
        ),
        fitnessCenter: v.pipe(
          v.boolean(),
          v.description(
            'Fitness center. A room or building at the hotel containing equipment to promote physical activity, such as treadmills, elliptical machines, stationary bikes, weight machines, free weights, and/or stretching mats. Use of the fitness center can be free or for a fee. May or may not be staffed. May or may not offer instructor-led classes in various styles of physical conditioning. May or may not be open 24/7. May or may not include locker rooms and showers. Also known as health club, gym, fitness room, health center.',
          ),
        ),
        fitnessCenterException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Fitness center exception.'),
        ),
        freeFitnessCenter: v.pipe(
          v.boolean(),
          v.description('Free fitness center. Guests may use the fitness center for free.'),
        ),
        freeFitnessCenterException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Free fitness center exception.'),
        ),
        freeWeights: v.pipe(
          v.boolean(),
          v.description(
            'Free weights. Individual handheld fitness equipment of varied weights used for upper body strength training or bodybuilding. Also known as barbells, dumbbells, or kettlebells. Often stored on a rack with the weights arranged from light to heavy. Commonly found in a gym, fitness room, health center, or health club.',
          ),
        ),
        freeWeightsException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Free weights exception.'),
        ),
        massage: v.pipe(
          v.boolean(),
          v.description(
            "Massage. A service provided by a trained massage therapist involving the physical manipulation of a guest's muscles in order to achieve relaxation or pain relief.",
          ),
        ),
        massageException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Massage exception.'),
        ),
        salon: v.pipe(
          v.boolean(),
          v.description(
            'Salon. A room at the hotel where professionals provide hair styling services such as shampooing, blow drying, hair dos, hair cutting and hair coloring. Also known as hairdresser or beauty salon.',
          ),
        ),
        salonException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Salon exception.'),
        ),
        sauna: v.pipe(
          v.boolean(),
          v.description(
            'Sauna. A wood-paneled room heated to a high temperature where guests sit on built-in wood benches for the purpose of perspiring and relaxing their muscles. Can be dry or slightly wet heat. Not a steam room.',
          ),
        ),
        saunaException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Sauna exception.'),
        ),
        spa: v.pipe(
          v.boolean(),
          v.description(
            'Spa. A designated area, room or building at the hotel offering health and beauty treatment through such means as steam baths, exercise equipment, and massage. May also offer facials, nail care, and hair care. Services are usually available by appointment and for an additional fee. Does not apply if hotel only offers a steam room; must offer other beauty and/or health treatments as well.',
          ),
        ),
        spaException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Spa exception.'),
        ),
        treadmill: v.pipe(
          v.boolean(),
          v.description(
            'Treadmill. An electric stationary fitness machine that simulates a moving path to promote walking or running within a range of user-controlled speeds and inclines. Also known as running machine. Commonly found in a gym, fitness room, health center, or health club.',
          ),
        ),
        treadmillException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Treadmill exception.'),
        ),
        weightMachine: v.pipe(
          v.boolean(),
          v.description(
            'Weight machine. Non-electronic fitness equipment designed for the user to target the exertion of different muscles. Usually incorporates a padded seat, a stack of flat weights and various bars and pulleys. May be designed for toning a specific part of the body or may involve different user-controlled settings, hardware and pulleys so as to provide an overall workout in one machine. Commonly found in a gym, fitness center, fitness room, or health club.',
          ),
        ),
        weightMachineException: v.pipe(
          v.picklist([
            'EXCEPTION_UNSPECIFIED',
            'UNDER_CONSTRUCTION',
            'DEPENDENT_ON_SEASON',
            'DEPENDENT_ON_DAY_OF_WEEK',
          ]),
          v.description('Weight machine exception.'),
        ),
      }),
    ),
    v.description(
      'Guest facilities at the property to promote or maintain health, beauty, and fitness.',
    ),
  ),
  v.metadata({ ref: 'Wellness' }),
)

export type Wellness = v.InferOutput<typeof WellnessSchema>

export const LodgingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        accessibility: v.pipe(
          AccessibilitySchema,
          v.description(
            'Physical adaptations made to the property in consideration of varying levels of human physical ability.',
          ),
        ),
        activities: v.pipe(
          ActivitiesSchema,
          v.description('Amenities and features related to leisure and play.'),
        ),
        allUnits: v.pipe(
          GuestUnitFeaturesSchema,
          v.description('Output only. All units on the property have at least these attributes.'),
          v.metadata({ readOnly: true }),
        ),
        business: v.pipe(
          BusinessSchema,
          v.description('Features of the property of specific interest to the business traveler.'),
        ),
        commonLivingArea: v.pipe(
          LivingAreaSchema,
          v.description('Features of the shared living areas available in this Lodging.'),
        ),
        connectivity: v.pipe(
          ConnectivitySchema,
          v.description(
            'The ways in which the property provides guests with the ability to access the internet.',
          ),
        ),
        families: v.pipe(
          FamiliesSchema,
          v.description('Services and amenities for families and young guests.'),
        ),
        foodAndDrink: v.pipe(
          FoodAndDrinkSchema,
          v.description('Meals, snacks, and beverages available at the property.'),
        ),
        guestUnits: v.pipe(
          v.array(GuestUnitTypeSchema),
          v.description('Individual GuestUnitTypes that are available in this Lodging.'),
        ),
        healthAndSafety: v.pipe(
          HealthAndSafetySchema,
          v.description('Health and safety measures implemented by the hotel during COVID-19.'),
        ),
        housekeeping: v.pipe(
          HousekeepingSchema,
          v.description(
            'Conveniences provided in guest units to facilitate an easier, more comfortable stay.',
          ),
        ),
        metadata: v.pipe(
          LodgingMetadataSchema,
          v.description('Required. Metadata for the lodging.'),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Required. Google identifier for this location in the form: `locations/{location_id}/lodging`',
          ),
        ),
        parking: v.pipe(ParkingSchema, v.description('Parking options at the property.')),
        pets: v.pipe(PetsSchema, v.description('Policies regarding guest-owned animals.')),
        policies: v.pipe(PoliciesSchema, v.description('Property rules that impact guests.')),
        pools: v.pipe(
          PoolsSchema,
          v.description('Swimming pool or recreational water facilities available at the hotel.'),
        ),
        property: v.pipe(
          PropertySchema,
          v.description(
            "General factual information about the property's physical structure and important dates.",
          ),
        ),
        services: v.pipe(
          ServicesSchema,
          v.description(
            'Conveniences or help provided by the property to facilitate an easier, more comfortable stay.',
          ),
        ),
        someUnits: v.pipe(
          GuestUnitFeaturesSchema,
          v.description(
            'Output only. Some units on the property have as much as these attributes.',
          ),
          v.metadata({ readOnly: true }),
        ),
        sustainability: v.pipe(
          SustainabilitySchema,
          v.description('Sustainability practices implemented at the hotel.'),
        ),
        transportation: v.pipe(
          TransportationSchema,
          v.description('Vehicles or vehicular services facilitated or owned by the property.'),
        ),
        wellness: v.pipe(
          WellnessSchema,
          v.description(
            'Guest facilities at the property to promote or maintain health, beauty, and fitness.',
          ),
        ),
      }),
    ),
    v.description('Lodging of a location that provides accomodations.'),
  ),
  v.metadata({ ref: 'Lodging' }),
)

export type Lodging = v.InferOutput<typeof LodgingSchema>

export const GetGoogleUpdatedLodgingResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        diffMask: v.pipe(
          v.string(),
          v.description(
            'Required. The fields in the Lodging that have been updated by Google. Repeated field items are not individually specified.',
          ),
        ),
        lodging: v.pipe(LodgingSchema, v.description('Required. The Google updated Lodging.')),
      }),
    ),
    v.description('Response message for LodgingService.GetGoogleUpdatedLodging'),
  ),
  v.metadata({ ref: 'GetGoogleUpdatedLodgingResponse' }),
)

export type GetGoogleUpdatedLodgingResponse = v.InferOutput<
  typeof GetGoogleUpdatedLodgingResponseSchema
>

export const XgafvParamsSchema = resolver(v.picklist(['1', '2']))
export const AccessTokenParamsSchema = resolver(v.string())
export const AltParamsSchema = resolver(v.picklist(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(v.string())
export const FieldsParamsSchema = resolver(v.string())
export const KeyParamsSchema = resolver(v.string())
export const OauthTokenParamsSchema = resolver(v.string())
export const PrettyPrintParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const QuotaUserParamsSchema = resolver(v.string())
export const UploadTypeParamsSchema = resolver(v.string())
export const UploadProtocolParamsSchema = resolver(v.string())
