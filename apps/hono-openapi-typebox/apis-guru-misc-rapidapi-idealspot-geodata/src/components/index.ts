import { Type, type Static } from 'typebox'

export const AutocompleteSchema = Type.Object(
  { input: Type.Array(Type.String()) },
  { ref: 'Autocomplete', examples: [{ input: ['48453000902', '9.02'] }] },
)

export type Autocomplete = Static<typeof AutocompleteSchema>

export const CategorySchema = Type.Object(
  {
    description: Type.String(),
    id: Type.Integer(),
    label: Type.String(),
    parent_id: Type.String(),
  },
  {
    ref: 'Category',
    examples: [{ description: null, id: 2469, label: 'White Collar', parent_id: null }],
  },
)

export type Category = Static<typeof CategorySchema>

export const Properties4Schema = Type.Object(
  { name: Type.String() },
  { ref: 'Properties4', examples: [{ name: 'urn:ogc:def:crs:OGC:1.3:CRS84' }] },
)

export type Properties4 = Static<typeof Properties4Schema>

export const CrsSchema = Type.Object(
  { properties: Properties4Schema, type: Type.String() },
  {
    ref: 'Crs',
    examples: [{ properties: { name: 'urn:ogc:def:crs:OGC:1.3:CRS84' }, type: 'name' }],
  },
)

export type Crs = Static<typeof CrsSchema>

export const ParametersSchema = Type.Object(
  { category: Type.Array(CategorySchema) },
  {
    ref: 'Parameters',
    examples: [
      {
        category: [
          { description: null, id: 2469, label: 'White Collar', parent_id: null },
          { description: null, id: 2470, label: 'Management occupations', parent_id: null },
          { description: null, id: 2471, label: 'Top executives', parent_id: null },
          {
            description: null,
            id: 2472,
            label: 'Advertising, marketing, promotions, public relations, and sales managers',
            parent_id: null,
          },
          {
            description: null,
            id: 2473,
            label: 'Operations specialties managers',
            parent_id: null,
          },
          { description: null, id: 2474, label: 'Other management occupations', parent_id: null },
          {
            description: null,
            id: 2475,
            label: 'Business and financial operations occupations',
            parent_id: null,
          },
          {
            description: null,
            id: 2476,
            label: 'Business operations specialists',
            parent_id: null,
          },
          { description: null, id: 2477, label: 'Financial specialists', parent_id: null },
          {
            description: null,
            id: 2478,
            label: 'Computer and mathematical science occupations',
            parent_id: null,
          },
          { description: null, id: 2479, label: 'Computer specialists', parent_id: null },
          {
            description: null,
            id: 2480,
            label: 'Mathematical science occupations',
            parent_id: null,
          },
          {
            description: null,
            id: 2481,
            label: 'Architecture and engineering occupations',
            parent_id: null,
          },
          {
            description: null,
            id: 2482,
            label: 'Architects, surveyors, and cartographers',
            parent_id: null,
          },
          { description: null, id: 2483, label: 'Engineers', parent_id: null },
          {
            description: null,
            id: 2484,
            label: 'Drafters, engineering, and mapping technicians',
            parent_id: null,
          },
          {
            description: null,
            id: 2485,
            label: 'Life, physical, and social science occupations',
            parent_id: null,
          },
          { description: null, id: 2486, label: 'Life scientists', parent_id: null },
          { description: null, id: 2487, label: 'Physical scientists', parent_id: null },
          {
            description: null,
            id: 2488,
            label: 'Social scientists and related occupations',
            parent_id: null,
          },
          {
            description: null,
            id: 2489,
            label: 'Life, physical, and social science technicians',
            parent_id: null,
          },
          {
            description: null,
            id: 2490,
            label: 'Community and social services occupations',
            parent_id: null,
          },
          {
            description: null,
            id: 2491,
            label: 'Counselors, social workers, and other community and social service specialists',
            parent_id: null,
          },
          { description: null, id: 2492, label: 'Religious workers', parent_id: null },
          {
            description: null,
            id: 2493,
            label: 'All other counselors, social, and religious workers',
            parent_id: null,
          },
          { description: null, id: 2494, label: 'Legal occupations', parent_id: null },
          {
            description: null,
            id: 2495,
            label: 'Lawyers, judges, and related workers',
            parent_id: null,
          },
          { description: null, id: 2496, label: 'Legal support workers', parent_id: null },
          {
            description: null,
            id: 2497,
            label: 'All other legal and related workers',
            parent_id: null,
          },
          {
            description: null,
            id: 2498,
            label: 'Education, training, and library occupations',
            parent_id: null,
          },
          { description: null, id: 2499, label: 'Postsecondary teachers', parent_id: null },
          {
            description: null,
            id: 2500,
            label: 'Primary, secondary, and special education teachers',
            parent_id: null,
          },
          { description: null, id: 2501, label: 'Other teachers and instructors', parent_id: null },
          {
            description: null,
            id: 2502,
            label: 'Librarians, curators, and archivists',
            parent_id: null,
          },
          {
            description: null,
            id: 2503,
            label: 'Other education, training, and library occupations',
            parent_id: null,
          },
          {
            description: null,
            id: 2504,
            label: 'Arts, design, entertainment, sports, and media occupations',
            parent_id: null,
          },
          { description: null, id: 2505, label: 'Art and design occupations', parent_id: null },
          {
            description: null,
            id: 2506,
            label: 'Entertainers and performers, sports and related occupations',
            parent_id: null,
          },
          {
            description: null,
            id: 2507,
            label: 'Media and communication occupations',
            parent_id: null,
          },
          {
            description: null,
            id: 2508,
            label: 'Media and communication equipment occupations',
            parent_id: null,
          },
          {
            description: null,
            id: 2509,
            label: 'Healthcare practitioners and technical occupations',
            parent_id: null,
          },
          {
            description: null,
            id: 2510,
            label: 'Health diagnosing and treating practitioners',
            parent_id: null,
          },
          {
            description: null,
            id: 2511,
            label: 'Health technologists and technicians',
            parent_id: null,
          },
          {
            description: null,
            id: 2512,
            label: 'Other healthcare practitioners and technical occupations',
            parent_id: null,
          },
          { description: null, id: 2513, label: 'Healthcare support occupations', parent_id: null },
          {
            description: null,
            id: 2514,
            label: 'Nursing, psychiatric, and home health aides',
            parent_id: null,
          },
          {
            description: null,
            id: 2515,
            label: 'Occupational and physical therapist assistants and aides',
            parent_id: null,
          },
          {
            description: null,
            id: 2516,
            label: 'Other healthcare support occupations',
            parent_id: null,
          },
          { description: null, id: 2517, label: 'Blue Collar', parent_id: null },
          { description: null, id: 2518, label: 'Protective service occupations', parent_id: null },
          {
            description: null,
            id: 2519,
            label: 'First-line supervisors/managers, protective service workers',
            parent_id: null,
          },
          {
            description: null,
            id: 2520,
            label: 'Fire fighting and prevention workers',
            parent_id: null,
          },
          { description: null, id: 2521, label: 'Law enforcement workers', parent_id: null },
          {
            description: null,
            id: 2522,
            label: 'Other protective service workers',
            parent_id: null,
          },
          {
            description: null,
            id: 2523,
            label: 'Food preparation and serving related occupations',
            parent_id: null,
          },
          {
            description: null,
            id: 2524,
            label: 'Supervisors, food preparation and serving workers',
            parent_id: null,
          },
          {
            description: null,
            id: 2525,
            label: 'Cooks and food preparation workers',
            parent_id: null,
          },
          {
            description: null,
            id: 2526,
            label: 'Food and beverage serving workers',
            parent_id: null,
          },
          {
            description: null,
            id: 2527,
            label: 'Other food preparation and serving related workers',
            parent_id: null,
          },
          {
            description: null,
            id: 2528,
            label: 'Building and grounds cleaning and maintenance occupations',
            parent_id: null,
          },
          {
            description: null,
            id: 2529,
            label: 'Supervisors, building and grounds cleaning and maintenance workers',
            parent_id: null,
          },
          {
            description: null,
            id: 2530,
            label: 'Building cleaning and pest control workers',
            parent_id: null,
          },
          { description: null, id: 2531, label: 'Grounds maintenance workers', parent_id: null },
          {
            description: null,
            id: 2532,
            label: 'All other building and grounds cleaning and maintenance workers',
            parent_id: null,
          },
          {
            description: null,
            id: 2533,
            label: 'Personal care and service occupations',
            parent_id: null,
          },
          {
            description: null,
            id: 2534,
            label: 'Supervisors, personal care and service workers',
            parent_id: null,
          },
          {
            description: null,
            id: 2535,
            label: 'Animal care and service workers',
            parent_id: null,
          },
          {
            description: null,
            id: 2536,
            label: 'Entertainment attendants and related workers',
            parent_id: null,
          },
          { description: null, id: 2537, label: 'Funeral service workers', parent_id: null },
          { description: null, id: 2538, label: 'Personal appearance workers', parent_id: null },
          {
            description: null,
            id: 2539,
            label: 'Transportation, tourism, and lodging attendants',
            parent_id: null,
          },
          {
            description: null,
            id: 2540,
            label: 'Other personal care and service workers',
            parent_id: null,
          },
          { description: null, id: 2541, label: 'Sales and related occupations', parent_id: null },
          { description: null, id: 2542, label: 'Supervisors, sales workers', parent_id: null },
          { description: null, id: 2543, label: 'Retail sales workers', parent_id: null },
          {
            description: null,
            id: 2544,
            label: 'Sales representatives, services',
            parent_id: null,
          },
          {
            description: null,
            id: 2545,
            label: 'Sales representatives, wholesale and manufacturing',
            parent_id: null,
          },
          {
            description: null,
            id: 2546,
            label: 'Other sales and related workers',
            parent_id: null,
          },
          {
            description: null,
            id: 2547,
            label: 'Office and administrative support occupations',
            parent_id: null,
          },
          {
            description: null,
            id: 2548,
            label: 'Supervisors, office and administrative support workers',
            parent_id: null,
          },
          {
            description: null,
            id: 2549,
            label: 'Communications equipment operators',
            parent_id: null,
          },
          { description: null, id: 2550, label: 'Financial clerks', parent_id: null },
          { description: null, id: 2551, label: 'Information and record clerks', parent_id: null },
          {
            description: null,
            id: 2552,
            label: 'Material recording, scheduling, dispatching, and distributing occupations',
            parent_id: null,
          },
          {
            description: null,
            id: 2553,
            label: 'Secretaries and administrative assistants',
            parent_id: null,
          },
          {
            description: null,
            id: 2554,
            label: 'Other office and administrative support workers',
            parent_id: null,
          },
          {
            description: null,
            id: 2555,
            label: 'Farming, fishing, and forestry occupations',
            parent_id: null,
          },
          {
            description: null,
            id: 2556,
            label: 'Supervisors, farming, fishing, and forestry workers',
            parent_id: null,
          },
          { description: null, id: 2557, label: 'Agricultural workers', parent_id: null },
          { description: null, id: 2558, label: 'Fishing and hunting workers', parent_id: null },
          {
            description: null,
            id: 2559,
            label: 'Forest, conservation, and logging workers',
            parent_id: null,
          },
          {
            description: null,
            id: 2560,
            label: 'Construction and extraction occupations',
            parent_id: null,
          },
          {
            description: null,
            id: 2561,
            label: 'Supervisors, construction and extraction workers',
            parent_id: null,
          },
          {
            description: null,
            id: 2562,
            label: 'Construction trades and related workers',
            parent_id: null,
          },
          { description: null, id: 2563, label: 'Helpers, construction trades', parent_id: null },
          {
            description: null,
            id: 2564,
            label: 'Other construction and related workers',
            parent_id: null,
          },
          { description: null, id: 2565, label: 'Extraction workers', parent_id: null },
          {
            description: null,
            id: 2566,
            label: 'Installation, maintenance, and repair occupations',
            parent_id: null,
          },
          {
            description: null,
            id: 2567,
            label: 'Supervisors of installation, maintenance, and repair workers',
            parent_id: null,
          },
          {
            description: null,
            id: 2568,
            label: 'Electrical and electronic equipment mechanics, installers, and repairers',
            parent_id: null,
          },
          {
            description: null,
            id: 2569,
            label: 'And mobile equipment mechanics, installers, and repairers',
            parent_id: null,
          },
          {
            description: null,
            id: 2570,
            label: 'Other installation, maintenance, and repair occupations',
            parent_id: null,
          },
          { description: null, id: 2571, label: 'Production occupations', parent_id: null },
          {
            description: null,
            id: 2572,
            label: 'Supervisors, production workers',
            parent_id: null,
          },
          { description: null, id: 2573, label: 'Assemblers and fabricators', parent_id: null },
          { description: null, id: 2574, label: 'Food processing occupations', parent_id: null },
          {
            description: null,
            id: 2575,
            label: 'Metal workers and plastic workers',
            parent_id: null,
          },
          { description: null, id: 2576, label: 'Printing occupations', parent_id: null },
          {
            description: null,
            id: 2577,
            label: 'Textile, apparel, and furnishings occupations',
            parent_id: null,
          },
          { description: null, id: 2578, label: 'Woodworkers', parent_id: null },
          { description: null, id: 2579, label: 'Plant and system operators', parent_id: null },
          { description: null, id: 2580, label: 'Other production occupations', parent_id: null },
          {
            description: null,
            id: 2581,
            label: 'Transportation and material moving occupations',
            parent_id: null,
          },
          {
            description: null,
            id: 2582,
            label: 'Supervisors, transportation and material moving workers',
            parent_id: null,
          },
          { description: null, id: 2583, label: 'Air transportation occupations', parent_id: null },
          { description: null, id: 2584, label: 'Motor vehicle operators', parent_id: null },
          {
            description: null,
            id: 2585,
            label: 'Rail transportation occupations',
            parent_id: null,
          },
          {
            description: null,
            id: 2586,
            label: 'Water transportation occupations',
            parent_id: null,
          },
          { description: null, id: 2587, label: 'Other transportation workers', parent_id: null },
          { description: null, id: 2588, label: 'Material moving occupations', parent_id: null },
          { description: null, id: 2589, label: 'Military', parent_id: null },
          { description: null, id: 2590, label: 'Unclassified', parent_id: null },
        ],
      },
    ],
  },
)

export type Parameters = Static<typeof ParametersSchema>

export const DataSchema = Type.Object(
  {
    description: Type.String(),
    groups: Type.Array(Type.String()),
    id: Type.String(),
    name: Type.String(),
    parameters: ParametersSchema,
    periods: Type.Array(Type.String()),
    slug: Type.String(),
    version: Type.String(),
  },
  {
    ref: 'Data',
    examples: [
      {
        description: 'Describes the occupations of residents in the trade area.',
        groups: [
          'White Collar',
          'Management occupations',
          'Top executives',
          'Advertising, marketing, promotions, public relations, and sales managers',
          'Operations specialties managers',
          'Other management occupations',
          'Business and financial operations occupations',
          'Business operations specialists',
          'Financial specialists',
          'Computer and mathematical science occupations',
          'Computer specialists',
          'Mathematical science occupations',
          'Architecture and engineering occupations',
          'Architects, surveyors, and cartographers',
          'Engineers',
          'Drafters, engineering, and mapping technicians',
          'Life, physical, and social science occupations',
          'Life scientists',
          'Physical scientists',
          'Social scientists and related occupations',
          'Life, physical, and social science technicians',
          'Community and social services occupations',
          'Counselors, social workers, and other community and social service specialists',
          'Religious workers',
          'All other counselors, social, and religious workers',
          'Legal occupations',
          'Lawyers, judges, and related workers',
          'Legal support workers',
          'All other legal and related workers',
          'Education, training, and library occupations',
          'Postsecondary teachers',
          'Primary, secondary, and special education teachers',
          'Other teachers and instructors',
          'Librarians, curators, and archivists',
          'Other education, training, and library occupations',
          'Arts, design, entertainment, sports, and media occupations',
          'Art and design occupations',
          'Entertainers and performers, sports and related occupations',
          'Media and communication occupations',
          'Media and communication equipment occupations',
          'Healthcare practitioners and technical occupations',
          'Health diagnosing and treating practitioners',
          'Health technologists and technicians',
          'Other healthcare practitioners and technical occupations',
          'Healthcare support occupations',
          'Nursing, psychiatric, and home health aides',
          'Occupational and physical therapist assistants and aides',
          'Other healthcare support occupations',
          'Blue Collar',
          'Protective service occupations',
          'First-line supervisors/managers, protective service workers',
          'Fire fighting and prevention workers',
          'Law enforcement workers',
          'Other protective service workers',
          'Food preparation and serving related occupations',
          'Supervisors, food preparation and serving workers',
          'Cooks and food preparation workers',
          'Food and beverage serving workers',
          'Other food preparation and serving related workers',
          'Building and grounds cleaning and maintenance occupations',
          'Supervisors, building and grounds cleaning and maintenance workers',
          'Building cleaning and pest control workers',
          'Grounds maintenance workers',
          'All other building and grounds cleaning and maintenance workers',
          'Personal care and service occupations',
          'Supervisors, personal care and service workers',
          'Animal care and service workers',
          'Entertainment attendants and related workers',
          'Funeral service workers',
          'Personal appearance workers',
          'Transportation, tourism, and lodging attendants',
          'Other personal care and service workers',
          'Sales and related occupations',
          'Supervisors, sales workers',
          'Retail sales workers',
          'Sales representatives, services',
          'Sales representatives, wholesale and manufacturing',
          'Other sales and related workers',
          'Office and administrative support occupations',
          'Supervisors, office and administrative support workers',
          'Communications equipment operators',
          'Financial clerks',
          'Information and record clerks',
          'Material recording, scheduling, dispatching, and distributing occupations',
          'Secretaries and administrative assistants',
          'Other office and administrative support workers',
          'Farming, fishing, and forestry occupations',
          'Supervisors, farming, fishing, and forestry workers',
          'Agricultural workers',
          'Fishing and hunting workers',
          'Forest, conservation, and logging workers',
          'Construction and extraction occupations',
          'Supervisors, construction and extraction workers',
          'Construction trades and related workers',
          'Helpers, construction trades',
          'Other construction and related workers',
          'Extraction workers',
          'Installation, maintenance, and repair occupations',
          'Supervisors of installation, maintenance, and repair workers',
          'Electrical and electronic equipment mechanics, installers, and repairers',
          'And mobile equipment mechanics, installers, and repairers',
          'Other installation, maintenance, and repair occupations',
          'Production occupations',
          'Supervisors, production workers',
          'Assemblers and fabricators',
          'Food processing occupations',
          'Metal workers and plastic workers',
          'Printing occupations',
          'Textile, apparel, and furnishings occupations',
          'Woodworkers',
          'Plant and system operators',
          'Other production occupations',
          'Transportation and material moving occupations',
          'Supervisors, transportation and material moving workers',
          'Air transportation occupations',
          'Motor vehicle operators',
          'Rail transportation occupations',
          'Water transportation occupations',
          'Other transportation workers',
          'Material moving occupations',
          'Military',
          'Unclassified',
          'context.residential-population',
          'context.landarea',
        ],
        id: 'occupation',
        name: 'Occupation',
        parameters: {
          category: [
            { description: null, id: 2469, label: 'White Collar', parent_id: null },
            { description: null, id: 2470, label: 'Management occupations', parent_id: null },
            { description: null, id: 2471, label: 'Top executives', parent_id: null },
            {
              description: null,
              id: 2472,
              label: 'Advertising, marketing, promotions, public relations, and sales managers',
              parent_id: null,
            },
            {
              description: null,
              id: 2473,
              label: 'Operations specialties managers',
              parent_id: null,
            },
            { description: null, id: 2474, label: 'Other management occupations', parent_id: null },
            {
              description: null,
              id: 2475,
              label: 'Business and financial operations occupations',
              parent_id: null,
            },
            {
              description: null,
              id: 2476,
              label: 'Business operations specialists',
              parent_id: null,
            },
            { description: null, id: 2477, label: 'Financial specialists', parent_id: null },
            {
              description: null,
              id: 2478,
              label: 'Computer and mathematical science occupations',
              parent_id: null,
            },
            { description: null, id: 2479, label: 'Computer specialists', parent_id: null },
            {
              description: null,
              id: 2480,
              label: 'Mathematical science occupations',
              parent_id: null,
            },
            {
              description: null,
              id: 2481,
              label: 'Architecture and engineering occupations',
              parent_id: null,
            },
            {
              description: null,
              id: 2482,
              label: 'Architects, surveyors, and cartographers',
              parent_id: null,
            },
            { description: null, id: 2483, label: 'Engineers', parent_id: null },
            {
              description: null,
              id: 2484,
              label: 'Drafters, engineering, and mapping technicians',
              parent_id: null,
            },
            {
              description: null,
              id: 2485,
              label: 'Life, physical, and social science occupations',
              parent_id: null,
            },
            { description: null, id: 2486, label: 'Life scientists', parent_id: null },
            { description: null, id: 2487, label: 'Physical scientists', parent_id: null },
            {
              description: null,
              id: 2488,
              label: 'Social scientists and related occupations',
              parent_id: null,
            },
            {
              description: null,
              id: 2489,
              label: 'Life, physical, and social science technicians',
              parent_id: null,
            },
            {
              description: null,
              id: 2490,
              label: 'Community and social services occupations',
              parent_id: null,
            },
            {
              description: null,
              id: 2491,
              label:
                'Counselors, social workers, and other community and social service specialists',
              parent_id: null,
            },
            { description: null, id: 2492, label: 'Religious workers', parent_id: null },
            {
              description: null,
              id: 2493,
              label: 'All other counselors, social, and religious workers',
              parent_id: null,
            },
            { description: null, id: 2494, label: 'Legal occupations', parent_id: null },
            {
              description: null,
              id: 2495,
              label: 'Lawyers, judges, and related workers',
              parent_id: null,
            },
            { description: null, id: 2496, label: 'Legal support workers', parent_id: null },
            {
              description: null,
              id: 2497,
              label: 'All other legal and related workers',
              parent_id: null,
            },
            {
              description: null,
              id: 2498,
              label: 'Education, training, and library occupations',
              parent_id: null,
            },
            { description: null, id: 2499, label: 'Postsecondary teachers', parent_id: null },
            {
              description: null,
              id: 2500,
              label: 'Primary, secondary, and special education teachers',
              parent_id: null,
            },
            {
              description: null,
              id: 2501,
              label: 'Other teachers and instructors',
              parent_id: null,
            },
            {
              description: null,
              id: 2502,
              label: 'Librarians, curators, and archivists',
              parent_id: null,
            },
            {
              description: null,
              id: 2503,
              label: 'Other education, training, and library occupations',
              parent_id: null,
            },
            {
              description: null,
              id: 2504,
              label: 'Arts, design, entertainment, sports, and media occupations',
              parent_id: null,
            },
            { description: null, id: 2505, label: 'Art and design occupations', parent_id: null },
            {
              description: null,
              id: 2506,
              label: 'Entertainers and performers, sports and related occupations',
              parent_id: null,
            },
            {
              description: null,
              id: 2507,
              label: 'Media and communication occupations',
              parent_id: null,
            },
            {
              description: null,
              id: 2508,
              label: 'Media and communication equipment occupations',
              parent_id: null,
            },
            {
              description: null,
              id: 2509,
              label: 'Healthcare practitioners and technical occupations',
              parent_id: null,
            },
            {
              description: null,
              id: 2510,
              label: 'Health diagnosing and treating practitioners',
              parent_id: null,
            },
            {
              description: null,
              id: 2511,
              label: 'Health technologists and technicians',
              parent_id: null,
            },
            {
              description: null,
              id: 2512,
              label: 'Other healthcare practitioners and technical occupations',
              parent_id: null,
            },
            {
              description: null,
              id: 2513,
              label: 'Healthcare support occupations',
              parent_id: null,
            },
            {
              description: null,
              id: 2514,
              label: 'Nursing, psychiatric, and home health aides',
              parent_id: null,
            },
            {
              description: null,
              id: 2515,
              label: 'Occupational and physical therapist assistants and aides',
              parent_id: null,
            },
            {
              description: null,
              id: 2516,
              label: 'Other healthcare support occupations',
              parent_id: null,
            },
            { description: null, id: 2517, label: 'Blue Collar', parent_id: null },
            {
              description: null,
              id: 2518,
              label: 'Protective service occupations',
              parent_id: null,
            },
            {
              description: null,
              id: 2519,
              label: 'First-line supervisors/managers, protective service workers',
              parent_id: null,
            },
            {
              description: null,
              id: 2520,
              label: 'Fire fighting and prevention workers',
              parent_id: null,
            },
            { description: null, id: 2521, label: 'Law enforcement workers', parent_id: null },
            {
              description: null,
              id: 2522,
              label: 'Other protective service workers',
              parent_id: null,
            },
            {
              description: null,
              id: 2523,
              label: 'Food preparation and serving related occupations',
              parent_id: null,
            },
            {
              description: null,
              id: 2524,
              label: 'Supervisors, food preparation and serving workers',
              parent_id: null,
            },
            {
              description: null,
              id: 2525,
              label: 'Cooks and food preparation workers',
              parent_id: null,
            },
            {
              description: null,
              id: 2526,
              label: 'Food and beverage serving workers',
              parent_id: null,
            },
            {
              description: null,
              id: 2527,
              label: 'Other food preparation and serving related workers',
              parent_id: null,
            },
            {
              description: null,
              id: 2528,
              label: 'Building and grounds cleaning and maintenance occupations',
              parent_id: null,
            },
            {
              description: null,
              id: 2529,
              label: 'Supervisors, building and grounds cleaning and maintenance workers',
              parent_id: null,
            },
            {
              description: null,
              id: 2530,
              label: 'Building cleaning and pest control workers',
              parent_id: null,
            },
            { description: null, id: 2531, label: 'Grounds maintenance workers', parent_id: null },
            {
              description: null,
              id: 2532,
              label: 'All other building and grounds cleaning and maintenance workers',
              parent_id: null,
            },
            {
              description: null,
              id: 2533,
              label: 'Personal care and service occupations',
              parent_id: null,
            },
            {
              description: null,
              id: 2534,
              label: 'Supervisors, personal care and service workers',
              parent_id: null,
            },
            {
              description: null,
              id: 2535,
              label: 'Animal care and service workers',
              parent_id: null,
            },
            {
              description: null,
              id: 2536,
              label: 'Entertainment attendants and related workers',
              parent_id: null,
            },
            { description: null, id: 2537, label: 'Funeral service workers', parent_id: null },
            { description: null, id: 2538, label: 'Personal appearance workers', parent_id: null },
            {
              description: null,
              id: 2539,
              label: 'Transportation, tourism, and lodging attendants',
              parent_id: null,
            },
            {
              description: null,
              id: 2540,
              label: 'Other personal care and service workers',
              parent_id: null,
            },
            {
              description: null,
              id: 2541,
              label: 'Sales and related occupations',
              parent_id: null,
            },
            { description: null, id: 2542, label: 'Supervisors, sales workers', parent_id: null },
            { description: null, id: 2543, label: 'Retail sales workers', parent_id: null },
            {
              description: null,
              id: 2544,
              label: 'Sales representatives, services',
              parent_id: null,
            },
            {
              description: null,
              id: 2545,
              label: 'Sales representatives, wholesale and manufacturing',
              parent_id: null,
            },
            {
              description: null,
              id: 2546,
              label: 'Other sales and related workers',
              parent_id: null,
            },
            {
              description: null,
              id: 2547,
              label: 'Office and administrative support occupations',
              parent_id: null,
            },
            {
              description: null,
              id: 2548,
              label: 'Supervisors, office and administrative support workers',
              parent_id: null,
            },
            {
              description: null,
              id: 2549,
              label: 'Communications equipment operators',
              parent_id: null,
            },
            { description: null, id: 2550, label: 'Financial clerks', parent_id: null },
            {
              description: null,
              id: 2551,
              label: 'Information and record clerks',
              parent_id: null,
            },
            {
              description: null,
              id: 2552,
              label: 'Material recording, scheduling, dispatching, and distributing occupations',
              parent_id: null,
            },
            {
              description: null,
              id: 2553,
              label: 'Secretaries and administrative assistants',
              parent_id: null,
            },
            {
              description: null,
              id: 2554,
              label: 'Other office and administrative support workers',
              parent_id: null,
            },
            {
              description: null,
              id: 2555,
              label: 'Farming, fishing, and forestry occupations',
              parent_id: null,
            },
            {
              description: null,
              id: 2556,
              label: 'Supervisors, farming, fishing, and forestry workers',
              parent_id: null,
            },
            { description: null, id: 2557, label: 'Agricultural workers', parent_id: null },
            { description: null, id: 2558, label: 'Fishing and hunting workers', parent_id: null },
            {
              description: null,
              id: 2559,
              label: 'Forest, conservation, and logging workers',
              parent_id: null,
            },
            {
              description: null,
              id: 2560,
              label: 'Construction and extraction occupations',
              parent_id: null,
            },
            {
              description: null,
              id: 2561,
              label: 'Supervisors, construction and extraction workers',
              parent_id: null,
            },
            {
              description: null,
              id: 2562,
              label: 'Construction trades and related workers',
              parent_id: null,
            },
            { description: null, id: 2563, label: 'Helpers, construction trades', parent_id: null },
            {
              description: null,
              id: 2564,
              label: 'Other construction and related workers',
              parent_id: null,
            },
            { description: null, id: 2565, label: 'Extraction workers', parent_id: null },
            {
              description: null,
              id: 2566,
              label: 'Installation, maintenance, and repair occupations',
              parent_id: null,
            },
            {
              description: null,
              id: 2567,
              label: 'Supervisors of installation, maintenance, and repair workers',
              parent_id: null,
            },
            {
              description: null,
              id: 2568,
              label: 'Electrical and electronic equipment mechanics, installers, and repairers',
              parent_id: null,
            },
            {
              description: null,
              id: 2569,
              label: 'And mobile equipment mechanics, installers, and repairers',
              parent_id: null,
            },
            {
              description: null,
              id: 2570,
              label: 'Other installation, maintenance, and repair occupations',
              parent_id: null,
            },
            { description: null, id: 2571, label: 'Production occupations', parent_id: null },
            {
              description: null,
              id: 2572,
              label: 'Supervisors, production workers',
              parent_id: null,
            },
            { description: null, id: 2573, label: 'Assemblers and fabricators', parent_id: null },
            { description: null, id: 2574, label: 'Food processing occupations', parent_id: null },
            {
              description: null,
              id: 2575,
              label: 'Metal workers and plastic workers',
              parent_id: null,
            },
            { description: null, id: 2576, label: 'Printing occupations', parent_id: null },
            {
              description: null,
              id: 2577,
              label: 'Textile, apparel, and furnishings occupations',
              parent_id: null,
            },
            { description: null, id: 2578, label: 'Woodworkers', parent_id: null },
            { description: null, id: 2579, label: 'Plant and system operators', parent_id: null },
            { description: null, id: 2580, label: 'Other production occupations', parent_id: null },
            {
              description: null,
              id: 2581,
              label: 'Transportation and material moving occupations',
              parent_id: null,
            },
            {
              description: null,
              id: 2582,
              label: 'Supervisors, transportation and material moving workers',
              parent_id: null,
            },
            {
              description: null,
              id: 2583,
              label: 'Air transportation occupations',
              parent_id: null,
            },
            { description: null, id: 2584, label: 'Motor vehicle operators', parent_id: null },
            {
              description: null,
              id: 2585,
              label: 'Rail transportation occupations',
              parent_id: null,
            },
            {
              description: null,
              id: 2586,
              label: 'Water transportation occupations',
              parent_id: null,
            },
            { description: null, id: 2587, label: 'Other transportation workers', parent_id: null },
            { description: null, id: 2588, label: 'Material moving occupations', parent_id: null },
            { description: null, id: 2589, label: 'Military', parent_id: null },
            { description: null, id: 2590, label: 'Unclassified', parent_id: null },
          ],
        },
        periods: ['YR2020Q1'],
        slug: 'occupation',
        version: 'v2',
      },
    ],
  },
)

export type Data = Static<typeof DataSchema>

export const Location1Schema = Type.Object(
  {
    areatype: Type.String(),
    latitude: Type.Number(),
    longitude: Type.Number(),
    radius: Type.Integer(),
    type: Type.String(),
    units: Type.String(),
  },
  {
    ref: 'Location1',
    examples: [
      {
        areatype: 'ring',
        latitude: 30.264757,
        longitude: -97.7356077,
        radius: 1,
        type: 'buffer',
        units: 'mi',
      },
    ],
  },
)

export type Location1 = Static<typeof Location1Schema>

export const UnitsSchema = Type.Object(
  {
    '$100k-125k': Type.String(),
    '$10k-15k': Type.String(),
    '$125k-150k': Type.String(),
    '$150k-175k': Type.String(),
    '$15k-20k': Type.String(),
    '$175k-200k': Type.String(),
    '$200k-250k': Type.String(),
    '$20k-25k': Type.String(),
    '$250k-300k': Type.String(),
    '$25k-30k': Type.String(),
    '$300k-400k': Type.String(),
    '$30k-35k': Type.String(),
    '$35k-40k': Type.String(),
    '$400k-500k': Type.String(),
    '$40k-50k': Type.String(),
    '$500k-750k': Type.String(),
    '$50k-60k': Type.String(),
    '$60k-70k': Type.String(),
    '$70k-80k': Type.String(),
    '$750k-1M': Type.String(),
    '$80k-90k': Type.String(),
    '$90k-100k': Type.String(),
    'Median Home Value': Type.String(),
    'Over $1M': Type.String(),
    'Owner Occupied Households': Type.String(),
    'Under $10k': Type.String(),
    'context.households': Type.String(),
    'context.landarea': Type.String(),
  },
  {
    ref: 'Units',
    examples: [
      {
        '$100k-125k': 'households',
        '$10k-15k': 'households',
        '$125k-150k': 'households',
        '$150k-175k': 'households',
        '$15k-20k': 'households',
        '$175k-200k': 'households',
        '$200k-250k': 'households',
        '$20k-25k': 'households',
        '$250k-300k': 'households',
        '$25k-30k': 'households',
        '$300k-400k': 'households',
        '$30k-35k': 'households',
        '$35k-40k': 'households',
        '$400k-500k': 'households',
        '$40k-50k': 'households',
        '$500k-750k': 'households',
        '$50k-60k': 'households',
        '$60k-70k': 'households',
        '$70k-80k': 'households',
        '$750k-1M': 'households',
        '$80k-90k': 'households',
        '$90k-100k': 'households',
        'Median Home Value': 'dollars',
        'Over $1M': 'households',
        'Owner Occupied Households': 'households',
        'Under $10k': 'households',
        'context.households': 'households',
        'context.landarea': 'square miles',
      },
    ],
  },
)

export type Units = Static<typeof UnitsSchema>

export const MetadataSchema = Type.Object(
  {
    datetime: Type.Array(Type.Array(Type.String())),
    display_groups: Type.Array(Type.Array(Type.String())),
    units: UnitsSchema,
  },
  { ref: 'Metadata' },
)

export type Metadata = Static<typeof MetadataSchema>

export const Data1Schema = Type.Object(
  {
    data: Type.Array(Type.Array(Type.String())),
    location: Location1Schema,
    location_index: Type.Integer(),
    metadata: MetadataSchema,
  },
  { ref: 'Data1' },
)

export type Data1 = Static<typeof Data1Schema>

export const GeometrySchema = Type.Object(
  { coordinates: Type.Array(Type.Array(Type.Number())), type: Type.String() },
  { ref: 'Geometry' },
)

export type Geometry = Static<typeof GeometrySchema>

export const Properties1Schema = Type.Object(
  {
    AFFGEOID: Type.Optional(Type.String()),
    ALAND: Type.Integer(),
    AWATER: Type.Optional(Type.Integer()),
    BLKGRPCE: Type.Optional(Type.String()),
    CBSAFP: Type.Optional(Type.String()),
    CLASSFP: Type.Optional(Type.String()),
    COUNTYFP: Type.Optional(Type.String()),
    COUNTYNS: Type.Optional(Type.String()),
    CSAFP: Type.Optional(Type.String()),
    DIVISION: Type.Optional(Type.String()),
    FUNCSTAT: Type.Optional(Type.String()),
    GEOID: Type.Optional(Type.String()),
    INTPTLAT: Type.Optional(Type.String()),
    INTPTLON: Type.Optional(Type.String()),
    LSAD: Type.Optional(Type.String()),
    MEMI: Type.Optional(Type.String()),
    METDIVFP: Type.Optional(Type.String()),
    MTFCC: Type.Optional(Type.String()),
    NAME: Type.Optional(Type.String()),
    NAMELSAD: Type.Optional(Type.String()),
    PCICBSA: Type.Optional(Type.String()),
    PCINECTA: Type.Optional(Type.String()),
    PLACEFP: Type.Optional(Type.String()),
    PLACENS: Type.Optional(Type.String()),
    POPULATION: Type.Optional(Type.Integer()),
    POP_SQMI: Type.Optional(Type.Number()),
    PO_NAME: Type.Optional(Type.String()),
    REGION: Type.Optional(Type.String()),
    SQMI: Type.Optional(Type.Number()),
    STATE: Type.Optional(Type.String()),
    STATEFP: Type.Optional(Type.String()),
    STATENS: Type.Optional(Type.String()),
    STUSPS: Type.Optional(Type.String()),
    Shape_Area: Type.Optional(Type.Number()),
    Shape_Leng: Type.Optional(Type.Number()),
    TRACTCE: Type.Optional(Type.String()),
    ZIP_CODE: Type.Optional(Type.String()),
  },
  {
    ref: 'Properties1',
    examples: [
      {
        AFFGEOID: '1400000US48453000902',
        ALAND: 3041429,
        AWATER: 0,
        COUNTYFP: '453',
        GEOID: '48453000902',
        LSAD: 'CT',
        NAME: '9.02',
        STATEFP: '48',
        TRACTCE: '000902',
      },
    ],
  },
)

export type Properties1 = Static<typeof Properties1Schema>

export const PropertiesSchema = Type.Object(
  {
    _properties: Properties1Schema,
    altname: Type.String(),
    autocomplete: AutocompleteSchema,
    calculated_area_sq_meters: Type.Number(),
    name: Type.String(),
    region_id: Type.String(),
    regiontype: Type.String(),
    state_code: Type.String(),
    timestamp: Type.String(),
  },
  {
    ref: 'Properties',
    examples: [
      {
        _properties: {
          AFFGEOID: '1400000US48453000902',
          ALAND: 3041429,
          AWATER: 0,
          COUNTYFP: '453',
          GEOID: '48453000902',
          LSAD: 'CT',
          NAME: '9.02',
          STATEFP: '48',
          TRACTCE: '000902',
        },
        altname: '9.02',
        autocomplete: { input: ['48453000902', '9.02'] },
        calculated_area_sq_meters: 4105150.414024012,
        name: '48453000902',
        region_id: '48453000902',
        regiontype: 'tract',
        state_code: 'TX',
        timestamp: '2018-04-09T20:54:47.264495',
      },
    ],
  },
)

export type Properties = Static<typeof PropertiesSchema>

export const Data2Schema = Type.Object(
  { geometry: GeometrySchema, properties: PropertiesSchema, type: Type.String() },
  { ref: 'Data2' },
)

export type Data2 = Static<typeof Data2Schema>

export const Location3Schema = Type.Object(
  {
    areatype: Type.String(),
    latitude: Type.Number(),
    longitude: Type.Number(),
    radius: Type.String(),
    type: Type.String(),
    units: Type.String(),
  },
  {
    ref: 'Location3',
    examples: [
      {
        areatype: 'drivetime',
        latitude: 30.264757,
        longitude: -97.7356077,
        radius: '5',
        type: 'buffer',
        units: 'minutes',
      },
    ],
  },
)

export type Location3 = Static<typeof Location3Schema>

export const Properties2Schema = Type.Object(
  { calculated_area_sq_meters: Type.Number(), location: Location3Schema, status: Type.Integer() },
  {
    ref: 'Properties2',
    examples: [
      {
        calculated_area_sq_meters: 27447057.07613631,
        location: {
          areatype: 'drivetime',
          latitude: 30.264757,
          longitude: -97.7356077,
          radius: '5',
          type: 'buffer',
          units: 'minutes',
        },
        status: 200,
      },
    ],
  },
)

export type Properties2 = Static<typeof Properties2Schema>

export const FeatureSchema = Type.Object(
  { geometry: GeometrySchema, properties: Properties2Schema, type: Type.String() },
  { ref: 'Feature' },
)

export type Feature = Static<typeof FeatureSchema>

export const Data3Schema = Type.Object(
  { features: Type.Array(FeatureSchema), type: Type.String() },
  { ref: 'Data3' },
)

export type Data3 = Static<typeof Data3Schema>

export const Properties3Schema = Type.Object(
  {
    bearing: Type.String(),
    roadname: Type.String(),
    segment_id: Type.String(),
    state: Type.String(),
  },
  {
    ref: 'Properties3',
    examples: [
      {
        bearing: 'N',
        roadname: 'North Interstate Highway 35 Service Road',
        segment_id: '1595171804',
        state: 'Texas',
      },
    ],
  },
)

export type Properties3 = Static<typeof Properties3Schema>

export const Feature1Schema = Type.Object(
  { geometry: GeometrySchema, properties: Properties3Schema, type: Type.String() },
  {
    ref: 'Feature1',
    examples: [
      {
        geometry: {
          coordinates: [
            [-97.735557, 30.261986],
            [-97.735196, 30.26292],
            [-97.735011, 30.263339],
            [-97.734814, 30.263796],
            [-97.7347722, 30.2638848],
            [-97.734748, 30.263936],
            [-97.734723, 30.264008],
            [-97.734617, 30.26428],
            [-97.734489, 30.264667],
            [-97.734447, 30.2648],
            [-97.734362, 30.26507],
            [-97.734288, 30.265273],
            [-97.734177, 30.265612],
            [-97.734165, 30.265642],
          ],
          type: 'LineString',
        },
        properties: {
          bearing: 'N',
          roadname: 'North Interstate Highway 35 Service Road',
          segment_id: '1595171804',
          state: 'Texas',
        },
        type: 'Feature',
      },
    ],
  },
)

export type Feature1 = Static<typeof Feature1Schema>

export const Data4Schema = Type.Object(
  { crs: CrsSchema, features: Type.Array(Feature1Schema), type: Type.String() },
  {
    ref: 'Data4',
    examples: [
      {
        crs: { properties: { name: 'urn:ogc:def:crs:OGC:1.3:CRS84' }, type: 'name' },
        features: [
          {
            geometry: {
              coordinates: [
                [-97.735557, 30.261986],
                [-97.735196, 30.26292],
                [-97.735011, 30.263339],
                [-97.734814, 30.263796],
                [-97.7347722, 30.2638848],
                [-97.734748, 30.263936],
                [-97.734723, 30.264008],
                [-97.734617, 30.26428],
                [-97.734489, 30.264667],
                [-97.734447, 30.2648],
                [-97.734362, 30.26507],
                [-97.734288, 30.265273],
                [-97.734177, 30.265612],
                [-97.734165, 30.265642],
              ],
              type: 'LineString',
            },
            properties: {
              bearing: 'N',
              roadname: 'North Interstate Highway 35 Service Road',
              segment_id: '1595171804',
              state: 'Texas',
            },
            type: 'Feature',
          },
        ],
        type: 'FeatureCollection',
      },
    ],
  },
)

export type Data4 = Static<typeof Data4Schema>

export const Metadata1Schema = Type.Object(
  {
    bearing: Type.String(),
    columns: Type.Array(Type.String()),
    name: Type.String(),
    rows: Type.Array(Type.String()),
    segment_id: Type.String(),
    state: Type.String(),
  },
  {
    ref: 'Metadata1',
    examples: [
      {
        bearing: 'W',
        columns: [
          '12:00am',
          '01:00am',
          '02:00am',
          '03:00am',
          '04:00am',
          '05:00am',
          '06:00am',
          '07:00am',
          '08:00am',
          '09:00am',
          '10:00am',
          '11:00am',
          '12:00pm',
          '01:00pm',
          '02:00pm',
          '03:00pm',
          '04:00pm',
          '05:00pm',
          '06:00pm',
          '07:00pm',
          '08:00pm',
          '09:00pm',
          '10:00pm',
          '11:00pm',
        ],
        name: 'East 6th Street',
        rows: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
        segment_id: '1595369397',
        state: 'Texas',
      },
    ],
  },
)

export type Metadata1 = Static<typeof Metadata1Schema>

export const RoadsegmentSchema = Type.Object(
  { coordinates: Type.Array(Type.Array(Type.Number())), type: Type.String() },
  {
    ref: 'Roadsegment',
    examples: [
      {
        coordinates: [
          [-97.734165, 30.265642000000014],
          [-97.734314, 30.265693999999996],
          [-97.734409, 30.265727999999996],
          [-97.7345332, 30.265769000000006],
          [-97.7346688, 30.265802199999996],
          [-97.7349238, 30.2658816],
          [-97.7350156, 30.265904199999994],
        ],
        type: 'LineString',
      },
    ],
  },
)

export type Roadsegment = Static<typeof RoadsegmentSchema>

export const StatsSchema = Type.Object(
  { aadt: Type.Integer() },
  { ref: 'Stats', examples: [{ aadt: 5843 }] },
)

export type Stats = Static<typeof StatsSchema>

export const Data5Schema = Type.Object(
  {
    data: Type.Array(Type.Array(Type.Integer())),
    metadata: Metadata1Schema,
    roadsegment: RoadsegmentSchema,
    stats: StatsSchema,
  },
  {
    ref: 'Data5',
    examples: [
      {
        data: [
          [
            81, 56, 35, 26, 28, 48, 86, 130, 182, 240, 292, 334, 360, 360, 357, 353, 339, 307, 266,
            222, 188, 158, 125, 102,
          ],
          [
            34, 35, 30, 33, 55, 153, 371, 494, 402, 327, 336, 369, 390, 386, 402, 423, 419, 379,
            303, 243, 200, 163, 118, 69,
          ],
          [
            34, 35, 30, 33, 55, 153, 371, 494, 402, 327, 336, 369, 390, 386, 402, 423, 419, 379,
            303, 243, 200, 163, 118, 69,
          ],
          [
            34, 35, 30, 33, 55, 153, 371, 494, 402, 327, 336, 369, 390, 386, 402, 423, 419, 379,
            303, 243, 200, 163, 118, 69,
          ],
          [
            34, 35, 30, 33, 55, 153, 371, 494, 402, 327, 336, 369, 390, 386, 402, 423, 419, 379,
            303, 243, 200, 163, 118, 69,
          ],
          [
            37, 37, 32, 35, 59, 160, 388, 518, 421, 343, 352, 387, 409, 406, 422, 443, 439, 396,
            318, 255, 210, 171, 122, 73,
          ],
          [
            91, 62, 40, 28, 31, 55, 98, 146, 204, 271, 330, 377, 404, 404, 404, 398, 381, 346, 298,
            250, 212, 178, 141, 114,
          ],
        ],
        metadata: {
          bearing: 'W',
          columns: [
            '12:00am',
            '01:00am',
            '02:00am',
            '03:00am',
            '04:00am',
            '05:00am',
            '06:00am',
            '07:00am',
            '08:00am',
            '09:00am',
            '10:00am',
            '11:00am',
            '12:00pm',
            '01:00pm',
            '02:00pm',
            '03:00pm',
            '04:00pm',
            '05:00pm',
            '06:00pm',
            '07:00pm',
            '08:00pm',
            '09:00pm',
            '10:00pm',
            '11:00pm',
          ],
          name: 'East 6th Street',
          rows: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
          segment_id: '1595369397',
          state: 'Texas',
        },
        roadsegment: {
          coordinates: [
            [-97.734165, 30.265642000000014],
            [-97.734314, 30.265693999999996],
            [-97.734409, 30.265727999999996],
            [-97.7345332, 30.265769000000006],
            [-97.7346688, 30.265802199999996],
            [-97.7349238, 30.2658816],
            [-97.7350156, 30.265904199999994],
          ],
          type: 'LineString',
        },
        stats: { aadt: 5843 },
      },
    ],
  },
)

export type Data5 = Static<typeof Data5Schema>

export const DatumSchema = Type.Object(
  { description: Type.String(), id: Type.String(), name: Type.String(), version: Type.String() },
  {
    ref: 'Datum',
    examples: [
      {
        description: 'Median age and age brackets by gender.',
        id: 'age',
        name: 'Age',
        version: 'v2',
      },
    ],
  },
)

export type Datum = Static<typeof DatumSchema>

export const DescribeOccupationInsightSchema = Type.Object(
  { data: DataSchema },
  {
    ref: 'Describe_occupation_Insight',
    examples: [
      {
        data: {
          description: 'Describes the occupations of residents in the trade area.',
          groups: [
            'White Collar',
            'Management occupations',
            'Top executives',
            'Advertising, marketing, promotions, public relations, and sales managers',
            'Operations specialties managers',
            'Other management occupations',
            'Business and financial operations occupations',
            'Business operations specialists',
            'Financial specialists',
            'Computer and mathematical science occupations',
            'Computer specialists',
            'Mathematical science occupations',
            'Architecture and engineering occupations',
            'Architects, surveyors, and cartographers',
            'Engineers',
            'Drafters, engineering, and mapping technicians',
            'Life, physical, and social science occupations',
            'Life scientists',
            'Physical scientists',
            'Social scientists and related occupations',
            'Life, physical, and social science technicians',
            'Community and social services occupations',
            'Counselors, social workers, and other community and social service specialists',
            'Religious workers',
            'All other counselors, social, and religious workers',
            'Legal occupations',
            'Lawyers, judges, and related workers',
            'Legal support workers',
            'All other legal and related workers',
            'Education, training, and library occupations',
            'Postsecondary teachers',
            'Primary, secondary, and special education teachers',
            'Other teachers and instructors',
            'Librarians, curators, and archivists',
            'Other education, training, and library occupations',
            'Arts, design, entertainment, sports, and media occupations',
            'Art and design occupations',
            'Entertainers and performers, sports and related occupations',
            'Media and communication occupations',
            'Media and communication equipment occupations',
            'Healthcare practitioners and technical occupations',
            'Health diagnosing and treating practitioners',
            'Health technologists and technicians',
            'Other healthcare practitioners and technical occupations',
            'Healthcare support occupations',
            'Nursing, psychiatric, and home health aides',
            'Occupational and physical therapist assistants and aides',
            'Other healthcare support occupations',
            'Blue Collar',
            'Protective service occupations',
            'First-line supervisors/managers, protective service workers',
            'Fire fighting and prevention workers',
            'Law enforcement workers',
            'Other protective service workers',
            'Food preparation and serving related occupations',
            'Supervisors, food preparation and serving workers',
            'Cooks and food preparation workers',
            'Food and beverage serving workers',
            'Other food preparation and serving related workers',
            'Building and grounds cleaning and maintenance occupations',
            'Supervisors, building and grounds cleaning and maintenance workers',
            'Building cleaning and pest control workers',
            'Grounds maintenance workers',
            'All other building and grounds cleaning and maintenance workers',
            'Personal care and service occupations',
            'Supervisors, personal care and service workers',
            'Animal care and service workers',
            'Entertainment attendants and related workers',
            'Funeral service workers',
            'Personal appearance workers',
            'Transportation, tourism, and lodging attendants',
            'Other personal care and service workers',
            'Sales and related occupations',
            'Supervisors, sales workers',
            'Retail sales workers',
            'Sales representatives, services',
            'Sales representatives, wholesale and manufacturing',
            'Other sales and related workers',
            'Office and administrative support occupations',
            'Supervisors, office and administrative support workers',
            'Communications equipment operators',
            'Financial clerks',
            'Information and record clerks',
            'Material recording, scheduling, dispatching, and distributing occupations',
            'Secretaries and administrative assistants',
            'Other office and administrative support workers',
            'Farming, fishing, and forestry occupations',
            'Supervisors, farming, fishing, and forestry workers',
            'Agricultural workers',
            'Fishing and hunting workers',
            'Forest, conservation, and logging workers',
            'Construction and extraction occupations',
            'Supervisors, construction and extraction workers',
            'Construction trades and related workers',
            'Helpers, construction trades',
            'Other construction and related workers',
            'Extraction workers',
            'Installation, maintenance, and repair occupations',
            'Supervisors of installation, maintenance, and repair workers',
            'Electrical and electronic equipment mechanics, installers, and repairers',
            'And mobile equipment mechanics, installers, and repairers',
            'Other installation, maintenance, and repair occupations',
            'Production occupations',
            'Supervisors, production workers',
            'Assemblers and fabricators',
            'Food processing occupations',
            'Metal workers and plastic workers',
            'Printing occupations',
            'Textile, apparel, and furnishings occupations',
            'Woodworkers',
            'Plant and system operators',
            'Other production occupations',
            'Transportation and material moving occupations',
            'Supervisors, transportation and material moving workers',
            'Air transportation occupations',
            'Motor vehicle operators',
            'Rail transportation occupations',
            'Water transportation occupations',
            'Other transportation workers',
            'Material moving occupations',
            'Military',
            'Unclassified',
            'context.residential-population',
            'context.landarea',
          ],
          id: 'occupation',
          name: 'Occupation',
          parameters: {
            category: [
              { description: null, id: 2469, label: 'White Collar', parent_id: null },
              { description: null, id: 2470, label: 'Management occupations', parent_id: null },
              { description: null, id: 2471, label: 'Top executives', parent_id: null },
              {
                description: null,
                id: 2472,
                label: 'Advertising, marketing, promotions, public relations, and sales managers',
                parent_id: null,
              },
              {
                description: null,
                id: 2473,
                label: 'Operations specialties managers',
                parent_id: null,
              },
              {
                description: null,
                id: 2474,
                label: 'Other management occupations',
                parent_id: null,
              },
              {
                description: null,
                id: 2475,
                label: 'Business and financial operations occupations',
                parent_id: null,
              },
              {
                description: null,
                id: 2476,
                label: 'Business operations specialists',
                parent_id: null,
              },
              { description: null, id: 2477, label: 'Financial specialists', parent_id: null },
              {
                description: null,
                id: 2478,
                label: 'Computer and mathematical science occupations',
                parent_id: null,
              },
              { description: null, id: 2479, label: 'Computer specialists', parent_id: null },
              {
                description: null,
                id: 2480,
                label: 'Mathematical science occupations',
                parent_id: null,
              },
              {
                description: null,
                id: 2481,
                label: 'Architecture and engineering occupations',
                parent_id: null,
              },
              {
                description: null,
                id: 2482,
                label: 'Architects, surveyors, and cartographers',
                parent_id: null,
              },
              { description: null, id: 2483, label: 'Engineers', parent_id: null },
              {
                description: null,
                id: 2484,
                label: 'Drafters, engineering, and mapping technicians',
                parent_id: null,
              },
              {
                description: null,
                id: 2485,
                label: 'Life, physical, and social science occupations',
                parent_id: null,
              },
              { description: null, id: 2486, label: 'Life scientists', parent_id: null },
              { description: null, id: 2487, label: 'Physical scientists', parent_id: null },
              {
                description: null,
                id: 2488,
                label: 'Social scientists and related occupations',
                parent_id: null,
              },
              {
                description: null,
                id: 2489,
                label: 'Life, physical, and social science technicians',
                parent_id: null,
              },
              {
                description: null,
                id: 2490,
                label: 'Community and social services occupations',
                parent_id: null,
              },
              {
                description: null,
                id: 2491,
                label:
                  'Counselors, social workers, and other community and social service specialists',
                parent_id: null,
              },
              { description: null, id: 2492, label: 'Religious workers', parent_id: null },
              {
                description: null,
                id: 2493,
                label: 'All other counselors, social, and religious workers',
                parent_id: null,
              },
              { description: null, id: 2494, label: 'Legal occupations', parent_id: null },
              {
                description: null,
                id: 2495,
                label: 'Lawyers, judges, and related workers',
                parent_id: null,
              },
              { description: null, id: 2496, label: 'Legal support workers', parent_id: null },
              {
                description: null,
                id: 2497,
                label: 'All other legal and related workers',
                parent_id: null,
              },
              {
                description: null,
                id: 2498,
                label: 'Education, training, and library occupations',
                parent_id: null,
              },
              { description: null, id: 2499, label: 'Postsecondary teachers', parent_id: null },
              {
                description: null,
                id: 2500,
                label: 'Primary, secondary, and special education teachers',
                parent_id: null,
              },
              {
                description: null,
                id: 2501,
                label: 'Other teachers and instructors',
                parent_id: null,
              },
              {
                description: null,
                id: 2502,
                label: 'Librarians, curators, and archivists',
                parent_id: null,
              },
              {
                description: null,
                id: 2503,
                label: 'Other education, training, and library occupations',
                parent_id: null,
              },
              {
                description: null,
                id: 2504,
                label: 'Arts, design, entertainment, sports, and media occupations',
                parent_id: null,
              },
              { description: null, id: 2505, label: 'Art and design occupations', parent_id: null },
              {
                description: null,
                id: 2506,
                label: 'Entertainers and performers, sports and related occupations',
                parent_id: null,
              },
              {
                description: null,
                id: 2507,
                label: 'Media and communication occupations',
                parent_id: null,
              },
              {
                description: null,
                id: 2508,
                label: 'Media and communication equipment occupations',
                parent_id: null,
              },
              {
                description: null,
                id: 2509,
                label: 'Healthcare practitioners and technical occupations',
                parent_id: null,
              },
              {
                description: null,
                id: 2510,
                label: 'Health diagnosing and treating practitioners',
                parent_id: null,
              },
              {
                description: null,
                id: 2511,
                label: 'Health technologists and technicians',
                parent_id: null,
              },
              {
                description: null,
                id: 2512,
                label: 'Other healthcare practitioners and technical occupations',
                parent_id: null,
              },
              {
                description: null,
                id: 2513,
                label: 'Healthcare support occupations',
                parent_id: null,
              },
              {
                description: null,
                id: 2514,
                label: 'Nursing, psychiatric, and home health aides',
                parent_id: null,
              },
              {
                description: null,
                id: 2515,
                label: 'Occupational and physical therapist assistants and aides',
                parent_id: null,
              },
              {
                description: null,
                id: 2516,
                label: 'Other healthcare support occupations',
                parent_id: null,
              },
              { description: null, id: 2517, label: 'Blue Collar', parent_id: null },
              {
                description: null,
                id: 2518,
                label: 'Protective service occupations',
                parent_id: null,
              },
              {
                description: null,
                id: 2519,
                label: 'First-line supervisors/managers, protective service workers',
                parent_id: null,
              },
              {
                description: null,
                id: 2520,
                label: 'Fire fighting and prevention workers',
                parent_id: null,
              },
              { description: null, id: 2521, label: 'Law enforcement workers', parent_id: null },
              {
                description: null,
                id: 2522,
                label: 'Other protective service workers',
                parent_id: null,
              },
              {
                description: null,
                id: 2523,
                label: 'Food preparation and serving related occupations',
                parent_id: null,
              },
              {
                description: null,
                id: 2524,
                label: 'Supervisors, food preparation and serving workers',
                parent_id: null,
              },
              {
                description: null,
                id: 2525,
                label: 'Cooks and food preparation workers',
                parent_id: null,
              },
              {
                description: null,
                id: 2526,
                label: 'Food and beverage serving workers',
                parent_id: null,
              },
              {
                description: null,
                id: 2527,
                label: 'Other food preparation and serving related workers',
                parent_id: null,
              },
              {
                description: null,
                id: 2528,
                label: 'Building and grounds cleaning and maintenance occupations',
                parent_id: null,
              },
              {
                description: null,
                id: 2529,
                label: 'Supervisors, building and grounds cleaning and maintenance workers',
                parent_id: null,
              },
              {
                description: null,
                id: 2530,
                label: 'Building cleaning and pest control workers',
                parent_id: null,
              },
              {
                description: null,
                id: 2531,
                label: 'Grounds maintenance workers',
                parent_id: null,
              },
              {
                description: null,
                id: 2532,
                label: 'All other building and grounds cleaning and maintenance workers',
                parent_id: null,
              },
              {
                description: null,
                id: 2533,
                label: 'Personal care and service occupations',
                parent_id: null,
              },
              {
                description: null,
                id: 2534,
                label: 'Supervisors, personal care and service workers',
                parent_id: null,
              },
              {
                description: null,
                id: 2535,
                label: 'Animal care and service workers',
                parent_id: null,
              },
              {
                description: null,
                id: 2536,
                label: 'Entertainment attendants and related workers',
                parent_id: null,
              },
              { description: null, id: 2537, label: 'Funeral service workers', parent_id: null },
              {
                description: null,
                id: 2538,
                label: 'Personal appearance workers',
                parent_id: null,
              },
              {
                description: null,
                id: 2539,
                label: 'Transportation, tourism, and lodging attendants',
                parent_id: null,
              },
              {
                description: null,
                id: 2540,
                label: 'Other personal care and service workers',
                parent_id: null,
              },
              {
                description: null,
                id: 2541,
                label: 'Sales and related occupations',
                parent_id: null,
              },
              { description: null, id: 2542, label: 'Supervisors, sales workers', parent_id: null },
              { description: null, id: 2543, label: 'Retail sales workers', parent_id: null },
              {
                description: null,
                id: 2544,
                label: 'Sales representatives, services',
                parent_id: null,
              },
              {
                description: null,
                id: 2545,
                label: 'Sales representatives, wholesale and manufacturing',
                parent_id: null,
              },
              {
                description: null,
                id: 2546,
                label: 'Other sales and related workers',
                parent_id: null,
              },
              {
                description: null,
                id: 2547,
                label: 'Office and administrative support occupations',
                parent_id: null,
              },
              {
                description: null,
                id: 2548,
                label: 'Supervisors, office and administrative support workers',
                parent_id: null,
              },
              {
                description: null,
                id: 2549,
                label: 'Communications equipment operators',
                parent_id: null,
              },
              { description: null, id: 2550, label: 'Financial clerks', parent_id: null },
              {
                description: null,
                id: 2551,
                label: 'Information and record clerks',
                parent_id: null,
              },
              {
                description: null,
                id: 2552,
                label: 'Material recording, scheduling, dispatching, and distributing occupations',
                parent_id: null,
              },
              {
                description: null,
                id: 2553,
                label: 'Secretaries and administrative assistants',
                parent_id: null,
              },
              {
                description: null,
                id: 2554,
                label: 'Other office and administrative support workers',
                parent_id: null,
              },
              {
                description: null,
                id: 2555,
                label: 'Farming, fishing, and forestry occupations',
                parent_id: null,
              },
              {
                description: null,
                id: 2556,
                label: 'Supervisors, farming, fishing, and forestry workers',
                parent_id: null,
              },
              { description: null, id: 2557, label: 'Agricultural workers', parent_id: null },
              {
                description: null,
                id: 2558,
                label: 'Fishing and hunting workers',
                parent_id: null,
              },
              {
                description: null,
                id: 2559,
                label: 'Forest, conservation, and logging workers',
                parent_id: null,
              },
              {
                description: null,
                id: 2560,
                label: 'Construction and extraction occupations',
                parent_id: null,
              },
              {
                description: null,
                id: 2561,
                label: 'Supervisors, construction and extraction workers',
                parent_id: null,
              },
              {
                description: null,
                id: 2562,
                label: 'Construction trades and related workers',
                parent_id: null,
              },
              {
                description: null,
                id: 2563,
                label: 'Helpers, construction trades',
                parent_id: null,
              },
              {
                description: null,
                id: 2564,
                label: 'Other construction and related workers',
                parent_id: null,
              },
              { description: null, id: 2565, label: 'Extraction workers', parent_id: null },
              {
                description: null,
                id: 2566,
                label: 'Installation, maintenance, and repair occupations',
                parent_id: null,
              },
              {
                description: null,
                id: 2567,
                label: 'Supervisors of installation, maintenance, and repair workers',
                parent_id: null,
              },
              {
                description: null,
                id: 2568,
                label: 'Electrical and electronic equipment mechanics, installers, and repairers',
                parent_id: null,
              },
              {
                description: null,
                id: 2569,
                label: 'And mobile equipment mechanics, installers, and repairers',
                parent_id: null,
              },
              {
                description: null,
                id: 2570,
                label: 'Other installation, maintenance, and repair occupations',
                parent_id: null,
              },
              { description: null, id: 2571, label: 'Production occupations', parent_id: null },
              {
                description: null,
                id: 2572,
                label: 'Supervisors, production workers',
                parent_id: null,
              },
              { description: null, id: 2573, label: 'Assemblers and fabricators', parent_id: null },
              {
                description: null,
                id: 2574,
                label: 'Food processing occupations',
                parent_id: null,
              },
              {
                description: null,
                id: 2575,
                label: 'Metal workers and plastic workers',
                parent_id: null,
              },
              { description: null, id: 2576, label: 'Printing occupations', parent_id: null },
              {
                description: null,
                id: 2577,
                label: 'Textile, apparel, and furnishings occupations',
                parent_id: null,
              },
              { description: null, id: 2578, label: 'Woodworkers', parent_id: null },
              { description: null, id: 2579, label: 'Plant and system operators', parent_id: null },
              {
                description: null,
                id: 2580,
                label: 'Other production occupations',
                parent_id: null,
              },
              {
                description: null,
                id: 2581,
                label: 'Transportation and material moving occupations',
                parent_id: null,
              },
              {
                description: null,
                id: 2582,
                label: 'Supervisors, transportation and material moving workers',
                parent_id: null,
              },
              {
                description: null,
                id: 2583,
                label: 'Air transportation occupations',
                parent_id: null,
              },
              { description: null, id: 2584, label: 'Motor vehicle operators', parent_id: null },
              {
                description: null,
                id: 2585,
                label: 'Rail transportation occupations',
                parent_id: null,
              },
              {
                description: null,
                id: 2586,
                label: 'Water transportation occupations',
                parent_id: null,
              },
              {
                description: null,
                id: 2587,
                label: 'Other transportation workers',
                parent_id: null,
              },
              {
                description: null,
                id: 2588,
                label: 'Material moving occupations',
                parent_id: null,
              },
              { description: null, id: 2589, label: 'Military', parent_id: null },
              { description: null, id: 2590, label: 'Unclassified', parent_id: null },
            ],
          },
          periods: ['YR2020Q1'],
          slug: 'occupation',
          version: 'v2',
        },
      },
    ],
  },
)

export type DescribeOccupationInsight = Static<typeof DescribeOccupationInsightSchema>

export const Describetheregionwithin5minutedriveTimeofageographicpointSchema = Type.Object(
  { data: Data3Schema },
  { ref: 'Describetheregionwithin5minutedrive-timeofageographicpoint' },
)

export type Describetheregionwithin5minutedriveTimeofageographicpoint = Static<
  typeof Describetheregionwithin5minutedriveTimeofageographicpointSchema
>

export const FetchAdministrativeRegionsusingLatLngSchema = Type.Object(
  { data: Type.Array(Data2Schema) },
  { ref: 'FetchAdministrativeRegionsusingLat_Lng' },
)

export type FetchAdministrativeRegionsusingLatLng = Static<
  typeof FetchAdministrativeRegionsusingLatLngSchema
>

export const Homevalueswithin1miRadiusofLocationSchema = Type.Object(
  { data: Type.Array(Data1Schema) },
  { ref: 'Homevalueswithin1mi.radiusofLocation' },
)

export type Homevalueswithin1miRadiusofLocation = Static<
  typeof Homevalueswithin1miRadiusofLocationSchema
>

export const ListAllLocalInsightsSchema = Type.Object(
  { data: Type.Array(DatumSchema) },
  {
    ref: 'ListAllLocalInsights',
    examples: [
      {
        data: [
          {
            description: 'Median age and age brackets by gender.',
            id: 'age',
            name: 'Age',
            version: 'v2',
          },
          {
            description: 'Historical and projected population by age bracket',
            id: 'age-trends',
            name: 'Age Over Time',
            version: 'v2',
          },
          { description: 'Ancestry', id: 'ancestry', name: 'Ancestry', version: 'v2' },
          {
            description: 'Average home value over time.',
            id: 'avg-home-value',
            name: 'Home Value Trends',
            version: 'v1',
          },
          {
            description: 'Crime indicies across several categories',
            id: 'crime',
            name: 'Crime',
            version: 'v1',
          },
          {
            description:
              'Conventionally, daytime population is equated to the number of the employees in an area. However, that number does not capture stay-at-home parents, students, and retired or unemployed individuals. This insight provides that detail.',
            id: 'daytime-population',
            name: 'Daytime Population',
            version: 'v2',
          },
          {
            description: 'Current year education levels.',
            id: 'education',
            name: 'Education (Age 25+)',
            version: 'v2',
          },
          {
            description: 'Number of employees by business category',
            id: 'employee-categories',
            name: 'Employee Categories',
            version: 'v2',
          },
          {
            description:
              'Quarterly historical total number of employees (often referred to as daytime population).',
            id: 'employees',
            name: 'Daytime Population',
            version: 'v4',
          },
          {
            description: 'Number of businesses by category',
            id: 'establishment-categories',
            name: 'Establishment Categories',
            version: 'v2',
          },
          {
            description: 'Quarterly historical total number of establishments.',
            id: 'establishments',
            name: 'Business Counts',
            version: 'v4',
          },
          {
            description: 'Current year ethnicity proportions.',
            id: 'ethnicity',
            name: 'Ethnicity',
            version: 'v2',
          },
          {
            description: 'Quarterly historical gross domestic product estimates.',
            id: 'gdp',
            name: 'Gross Domestic Product',
            version: 'v3',
          },
          {
            description: 'Current year gender populations.',
            id: 'gender',
            name: 'Gender',
            version: 'v2',
          },
          { description: 'Age generations', id: 'generations', name: 'Generations', version: 'v2' },
          {
            description: 'Median home value and home value buckets',
            id: 'home-value',
            name: 'Home Value',
            version: 'v2',
          },
          {
            description: 'The total amount all members of a household earn.',
            id: 'household-income',
            name: 'Household Income',
            version: 'v2',
          },
          {
            description: 'Number of people per households',
            id: 'household-size',
            name: 'Household Size',
            version: 'v2',
          },
          {
            description: 'Historical counts and forecasts of number of households in an area.',
            id: 'households',
            name: 'Households',
            version: 'v3',
          },
          {
            description: 'Home renters, owners, and vacancies.',
            id: 'housing-ownership',
            name: 'Housing Ownership',
            version: 'v2',
          },
          { description: 'Language', id: 'language', name: 'Language', version: 'v2' },
          {
            description: 'Common market overview metrics.',
            id: 'market-context',
            name: 'Market Context',
            version: 'v1',
          },
          {
            description: 'Market gaps by category',
            id: 'market-gap',
            name: 'Market Gap',
            version: 'v1',
          },
          {
            description: 'Number of mortgages and their risks on a 1 to 5 scale.',
            id: 'mortgage-risk',
            name: 'Mortgage Risk',
            version: 'v2',
          },
          {
            description: 'Describes the occupations of residents in the trade area.',
            id: 'occupation',
            name: 'Occupation',
            version: 'v2',
          },
          {
            description:
              'Historical, current and forecasted number of people living in houses and apartments within a trade area.',
            id: 'residential-population',
            name: 'Residential Population',
            version: 'v3',
          },
          {
            description: 'Salary/Wage per Employee per Annum',
            id: 'salaries',
            name: 'Salaries',
            version: 'v2',
          },
          {
            description:
              'Population residing in a housing unit specifically designated as seasonal housing, like a summer cottage or winter chalet.',
            id: 'seasonal-population',
            name: 'Seasonal Population',
            version: 'v3',
          },
          {
            description:
              "Expressed interest on social media within the location's trade area by business category.",
            id: 'social',
            name: 'Social Media Interest',
            version: 'v3',
          },
          {
            description: 'Weekly expenditures per product.',
            id: 'spending',
            name: 'Spending',
            version: 'v2',
          },
          {
            description:
              'Population residing in a hotel or RV (Recreational Vehicle) for at least 1 night.',
            id: 'transient-population',
            name: 'Transient Population',
            version: 'v3',
          },
          {
            description: 'Number of vehicles available per household',
            id: 'vehicles-per-hh',
            name: 'Vehicles per Household',
            version: 'v2',
          },
          {
            description: 'Yearly age counts up to 21 by gender',
            id: 'youth-age',
            name: 'Youth Age',
            version: 'v2',
          },
          {
            description:
              "Search engine searches within a location's trade area by business category.",
            id: 'search',
            name: 'Search Engine Demand',
            version: 'v3',
          },
        ],
      },
    ],
  },
)

export type ListAllLocalInsights = Static<typeof ListAllLocalInsightsSchema>

export const SearchRoadSegmentsSchema = Type.Object(
  { data: Data4Schema },
  {
    ref: 'SearchRoadSegments',
    examples: [
      {
        data: {
          crs: { properties: { name: 'urn:ogc:def:crs:OGC:1.3:CRS84' }, type: 'name' },
          features: [
            {
              geometry: {
                coordinates: [
                  [-97.735557, 30.261986],
                  [-97.735196, 30.26292],
                  [-97.735011, 30.263339],
                  [-97.734814, 30.263796],
                  [-97.7347722, 30.2638848],
                  [-97.734748, 30.263936],
                  [-97.734723, 30.264008],
                  [-97.734617, 30.26428],
                  [-97.734489, 30.264667],
                  [-97.734447, 30.2648],
                  [-97.734362, 30.26507],
                  [-97.734288, 30.265273],
                  [-97.734177, 30.265612],
                  [-97.734165, 30.265642],
                ],
                type: 'LineString',
              },
              properties: {
                bearing: 'N',
                roadname: 'North Interstate Highway 35 Service Road',
                segment_id: '1595171804',
                state: 'Texas',
              },
              type: 'Feature',
            },
          ],
          type: 'FeatureCollection',
        },
      },
    ],
  },
)

export type SearchRoadSegments = Static<typeof SearchRoadSegmentsSchema>

export const VehicleTrafficCountsforRoadSegmentSchema = Type.Object(
  { data: Type.Array(Data5Schema) },
  {
    ref: 'VehicleTrafficCountsforRoadSegment',
    examples: [
      {
        data: [
          {
            data: [
              [
                81, 56, 35, 26, 28, 48, 86, 130, 182, 240, 292, 334, 360, 360, 357, 353, 339, 307,
                266, 222, 188, 158, 125, 102,
              ],
              [
                34, 35, 30, 33, 55, 153, 371, 494, 402, 327, 336, 369, 390, 386, 402, 423, 419, 379,
                303, 243, 200, 163, 118, 69,
              ],
              [
                34, 35, 30, 33, 55, 153, 371, 494, 402, 327, 336, 369, 390, 386, 402, 423, 419, 379,
                303, 243, 200, 163, 118, 69,
              ],
              [
                34, 35, 30, 33, 55, 153, 371, 494, 402, 327, 336, 369, 390, 386, 402, 423, 419, 379,
                303, 243, 200, 163, 118, 69,
              ],
              [
                34, 35, 30, 33, 55, 153, 371, 494, 402, 327, 336, 369, 390, 386, 402, 423, 419, 379,
                303, 243, 200, 163, 118, 69,
              ],
              [
                37, 37, 32, 35, 59, 160, 388, 518, 421, 343, 352, 387, 409, 406, 422, 443, 439, 396,
                318, 255, 210, 171, 122, 73,
              ],
              [
                91, 62, 40, 28, 31, 55, 98, 146, 204, 271, 330, 377, 404, 404, 404, 398, 381, 346,
                298, 250, 212, 178, 141, 114,
              ],
            ],
            metadata: {
              bearing: 'W',
              columns: [
                '12:00am',
                '01:00am',
                '02:00am',
                '03:00am',
                '04:00am',
                '05:00am',
                '06:00am',
                '07:00am',
                '08:00am',
                '09:00am',
                '10:00am',
                '11:00am',
                '12:00pm',
                '01:00pm',
                '02:00pm',
                '03:00pm',
                '04:00pm',
                '05:00pm',
                '06:00pm',
                '07:00pm',
                '08:00pm',
                '09:00pm',
                '10:00pm',
                '11:00pm',
              ],
              name: 'East 6th Street',
              rows: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
              segment_id: '1595369397',
              state: 'Texas',
            },
            roadsegment: {
              coordinates: [
                [-97.734165, 30.265642000000014],
                [-97.734314, 30.265693999999996],
                [-97.734409, 30.265727999999996],
                [-97.7345332, 30.265769000000006],
                [-97.7346688, 30.265802199999996],
                [-97.7349238, 30.2658816],
                [-97.7350156, 30.265904199999994],
              ],
              type: 'LineString',
            },
            stats: { aadt: 5843 },
          },
          {
            data: [
              [
                116, 80, 51, 36, 41, 69, 124, 185, 259, 343, 416, 476, 512, 512, 509, 502, 482, 437,
                379, 317, 267, 226, 178, 145,
              ],
              [
                71, 43, 34, 37, 69, 173, 364, 485, 464, 438, 469, 520, 548, 561, 610, 666, 677, 625,
                503, 413, 346, 279, 203, 134,
              ],
              [
                71, 43, 34, 37, 69, 173, 364, 485, 464, 438, 469, 520, 548, 561, 610, 666, 677, 625,
                503, 413, 346, 279, 203, 134,
              ],
              [
                71, 43, 34, 37, 69, 173, 364, 485, 464, 438, 469, 520, 548, 561, 610, 666, 677, 625,
                503, 413, 346, 279, 203, 134,
              ],
              [
                71, 43, 34, 37, 69, 173, 364, 485, 464, 438, 469, 520, 548, 561, 610, 666, 677, 625,
                503, 413, 346, 279, 203, 134,
              ],
              [
                74, 46, 34, 38, 73, 180, 382, 509, 487, 458, 491, 545, 576, 587, 640, 698, 710, 654,
                528, 433, 362, 292, 213, 141,
              ],
              [
                130, 88, 57, 40, 45, 78, 138, 207, 291, 386, 469, 536, 576, 576, 573, 566, 542, 493,
                426, 356, 299, 253, 201, 163,
              ],
            ],
            metadata: {
              bearing: 'E',
              columns: [
                '12:00am',
                '01:00am',
                '02:00am',
                '03:00am',
                '04:00am',
                '05:00am',
                '06:00am',
                '07:00am',
                '08:00am',
                '09:00am',
                '10:00am',
                '11:00am',
                '12:00pm',
                '01:00pm',
                '02:00pm',
                '03:00pm',
                '04:00pm',
                '05:00pm',
                '06:00pm',
                '07:00pm',
                '08:00pm',
                '09:00pm',
                '10:00pm',
                '11:00pm',
              ],
              name: 'East 6th Street',
              rows: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
              segment_id: '1595369411',
              state: 'Texas',
            },
            roadsegment: {
              coordinates: [
                [-97.7350156, 30.265904199999994],
                [-97.7349238, 30.2658816],
                [-97.7346688, 30.265802199999996],
                [-97.7345332, 30.265769000000006],
                [-97.734409, 30.265727999999996],
                [-97.734314, 30.265693999999996],
                [-97.734165, 30.265642000000014],
              ],
              type: 'LineString',
            },
            stats: { aadt: 8318 },
          },
        ],
      },
    ],
  },
)

export type VehicleTrafficCountsforRoadSegment = Static<
  typeof VehicleTrafficCountsforRoadSegmentSchema
>

export const LocationArraySchema = Type.Object(
  {
    areatype: Type.String(),
    latitude: Type.Number(),
    longitude: Type.Number(),
    radius: Type.String(),
    type: Type.String(),
    units: Type.String(),
  },
  {
    ref: 'locationArray',
    examples: [
      {
        areatype: 'ring',
        latitude: 30.264757,
        longitude: -97.7356077,
        radius: '1',
        type: 'buffer',
        units: 'mi',
      },
    ],
  },
)

export type LocationArray = Static<typeof LocationArraySchema>

export const LocationArray2Schema = Type.Object(
  { region_id: Type.String(), regiontype: Type.String(), type: Type.String() },
  {
    ref: 'locationArray2',
    examples: [{ region_id: '78702', regiontype: 'zipcode', type: 'region' }],
  },
)

export type LocationArray2 = Static<typeof LocationArray2Schema>
