import { Schema } from 'effect'

export const AutocompleteSchema = Schema.Struct({ input: Schema.Array(Schema.String) })
  .annotate({ jsonSchemaExamples: [{ input: ['48453000902', '9.02'] }] })
  .annotate({ identifier: 'Autocomplete' })

export type Autocomplete = Schema.Schema.Type<typeof AutocompleteSchema>

export const CategorySchema = Schema.Struct({
  description: Schema.String,
  id: Schema.Number.check(Schema.isInt32()),
  label: Schema.String,
  parent_id: Schema.String,
})
  .annotate({
    jsonSchemaExamples: [{ description: null, id: 2469, label: 'White Collar', parent_id: null }],
  })
  .annotate({ identifier: 'Category' })

export type Category = Schema.Schema.Type<typeof CategorySchema>

export const Properties4Schema = Schema.Struct({ name: Schema.String })
  .annotate({ jsonSchemaExamples: [{ name: 'urn:ogc:def:crs:OGC:1.3:CRS84' }] })
  .annotate({ identifier: 'Properties4' })

export type Properties4 = Schema.Schema.Type<typeof Properties4Schema>

export const CrsSchema = Schema.Struct({ properties: Properties4Schema, type: Schema.String })
  .annotate({
    jsonSchemaExamples: [{ properties: { name: 'urn:ogc:def:crs:OGC:1.3:CRS84' }, type: 'name' }],
  })
  .annotate({ identifier: 'Crs' })

export type Crs = Schema.Schema.Type<typeof CrsSchema>

export const ParametersSchema = Schema.Struct({ category: Schema.Array(CategorySchema) })
  .annotate({
    jsonSchemaExamples: [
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
  })
  .annotate({ identifier: 'Parameters' })

export type Parameters = Schema.Schema.Type<typeof ParametersSchema>

export const DataSchema = Schema.Struct({
  description: Schema.String,
  groups: Schema.Array(Schema.String),
  id: Schema.String,
  name: Schema.String,
  parameters: ParametersSchema,
  periods: Schema.Array(Schema.String),
  slug: Schema.String,
  version: Schema.String,
})
  .annotate({
    jsonSchemaExamples: [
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
  })
  .annotate({ identifier: 'Data' })

export type Data = Schema.Schema.Type<typeof DataSchema>

export const Location1Schema = Schema.Struct({
  areatype: Schema.String,
  latitude: Schema.Number,
  longitude: Schema.Number,
  radius: Schema.Number.check(Schema.isInt32()),
  type: Schema.String,
  units: Schema.String,
})
  .annotate({
    jsonSchemaExamples: [
      {
        areatype: 'ring',
        latitude: 30.264757,
        longitude: -97.7356077,
        radius: 1,
        type: 'buffer',
        units: 'mi',
      },
    ],
  })
  .annotate({ identifier: 'Location1' })

export type Location1 = Schema.Schema.Type<typeof Location1Schema>

export const UnitsSchema = Schema.Struct({
  '$100k-125k': Schema.String,
  '$10k-15k': Schema.String,
  '$125k-150k': Schema.String,
  '$150k-175k': Schema.String,
  '$15k-20k': Schema.String,
  '$175k-200k': Schema.String,
  '$200k-250k': Schema.String,
  '$20k-25k': Schema.String,
  '$250k-300k': Schema.String,
  '$25k-30k': Schema.String,
  '$300k-400k': Schema.String,
  '$30k-35k': Schema.String,
  '$35k-40k': Schema.String,
  '$400k-500k': Schema.String,
  '$40k-50k': Schema.String,
  '$500k-750k': Schema.String,
  '$50k-60k': Schema.String,
  '$60k-70k': Schema.String,
  '$70k-80k': Schema.String,
  '$750k-1M': Schema.String,
  '$80k-90k': Schema.String,
  '$90k-100k': Schema.String,
  'Median Home Value': Schema.String,
  'Over $1M': Schema.String,
  'Owner Occupied Households': Schema.String,
  'Under $10k': Schema.String,
  'context.households': Schema.String,
  'context.landarea': Schema.String,
})
  .annotate({
    jsonSchemaExamples: [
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
  })
  .annotate({ identifier: 'Units' })

export type Units = Schema.Schema.Type<typeof UnitsSchema>

export const MetadataSchema = Schema.Struct({
  datetime: Schema.Array(Schema.Array(Schema.String)),
  display_groups: Schema.Array(Schema.Array(Schema.String)),
  units: UnitsSchema,
}).annotate({ identifier: 'Metadata' })

export type Metadata = Schema.Schema.Type<typeof MetadataSchema>

export const Data1Schema = Schema.Struct({
  data: Schema.Array(Schema.Array(Schema.String)),
  location: Location1Schema,
  location_index: Schema.Number.check(Schema.isInt32()),
  metadata: MetadataSchema,
}).annotate({ identifier: 'Data1' })

export type Data1 = Schema.Schema.Type<typeof Data1Schema>

export const GeometrySchema = Schema.Struct({
  coordinates: Schema.Array(Schema.Array(Schema.Number)),
  type: Schema.String,
}).annotate({ identifier: 'Geometry' })

export type Geometry = Schema.Schema.Type<typeof GeometrySchema>

export const Properties1Schema = Schema.Struct({
  AFFGEOID: Schema.optionalKey(Schema.String),
  ALAND: Schema.Number.check(Schema.isInt32()),
  AWATER: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  BLKGRPCE: Schema.optionalKey(Schema.String),
  CBSAFP: Schema.optionalKey(Schema.String),
  CLASSFP: Schema.optionalKey(Schema.String),
  COUNTYFP: Schema.optionalKey(Schema.String),
  COUNTYNS: Schema.optionalKey(Schema.String),
  CSAFP: Schema.optionalKey(Schema.String),
  DIVISION: Schema.optionalKey(Schema.String),
  FUNCSTAT: Schema.optionalKey(Schema.String),
  GEOID: Schema.optionalKey(Schema.String),
  INTPTLAT: Schema.optionalKey(Schema.String),
  INTPTLON: Schema.optionalKey(Schema.String),
  LSAD: Schema.optionalKey(Schema.String),
  MEMI: Schema.optionalKey(Schema.String),
  METDIVFP: Schema.optionalKey(Schema.String),
  MTFCC: Schema.optionalKey(Schema.String),
  NAME: Schema.optionalKey(Schema.String),
  NAMELSAD: Schema.optionalKey(Schema.String),
  PCICBSA: Schema.optionalKey(Schema.String),
  PCINECTA: Schema.optionalKey(Schema.String),
  PLACEFP: Schema.optionalKey(Schema.String),
  PLACENS: Schema.optionalKey(Schema.String),
  POPULATION: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  POP_SQMI: Schema.optionalKey(Schema.Number),
  PO_NAME: Schema.optionalKey(Schema.String),
  REGION: Schema.optionalKey(Schema.String),
  SQMI: Schema.optionalKey(Schema.Number),
  STATE: Schema.optionalKey(Schema.String),
  STATEFP: Schema.optionalKey(Schema.String),
  STATENS: Schema.optionalKey(Schema.String),
  STUSPS: Schema.optionalKey(Schema.String),
  Shape_Area: Schema.optionalKey(Schema.Number),
  Shape_Leng: Schema.optionalKey(Schema.Number),
  TRACTCE: Schema.optionalKey(Schema.String),
  ZIP_CODE: Schema.optionalKey(Schema.String),
})
  .annotate({
    jsonSchemaExamples: [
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
  })
  .annotate({ identifier: 'Properties1' })

export type Properties1 = Schema.Schema.Type<typeof Properties1Schema>

export const PropertiesSchema = Schema.Struct({
  _properties: Properties1Schema,
  altname: Schema.String,
  autocomplete: AutocompleteSchema,
  calculated_area_sq_meters: Schema.Number,
  name: Schema.String,
  region_id: Schema.String,
  regiontype: Schema.String,
  state_code: Schema.String,
  timestamp: Schema.String,
})
  .annotate({
    jsonSchemaExamples: [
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
  })
  .annotate({ identifier: 'Properties' })

export type Properties = Schema.Schema.Type<typeof PropertiesSchema>

export const Data2Schema = Schema.Struct({
  geometry: GeometrySchema,
  properties: PropertiesSchema,
  type: Schema.String,
}).annotate({ identifier: 'Data2' })

export type Data2 = Schema.Schema.Type<typeof Data2Schema>

export const Location3Schema = Schema.Struct({
  areatype: Schema.String,
  latitude: Schema.Number,
  longitude: Schema.Number,
  radius: Schema.String,
  type: Schema.String,
  units: Schema.String,
})
  .annotate({
    jsonSchemaExamples: [
      {
        areatype: 'drivetime',
        latitude: 30.264757,
        longitude: -97.7356077,
        radius: '5',
        type: 'buffer',
        units: 'minutes',
      },
    ],
  })
  .annotate({ identifier: 'Location3' })

export type Location3 = Schema.Schema.Type<typeof Location3Schema>

export const Properties2Schema = Schema.Struct({
  calculated_area_sq_meters: Schema.Number,
  location: Location3Schema,
  status: Schema.Number.check(Schema.isInt32()),
})
  .annotate({
    jsonSchemaExamples: [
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
  })
  .annotate({ identifier: 'Properties2' })

export type Properties2 = Schema.Schema.Type<typeof Properties2Schema>

export const FeatureSchema = Schema.Struct({
  geometry: GeometrySchema,
  properties: Properties2Schema,
  type: Schema.String,
}).annotate({ identifier: 'Feature' })

export type Feature = Schema.Schema.Type<typeof FeatureSchema>

export const Data3Schema = Schema.Struct({
  features: Schema.Array(FeatureSchema),
  type: Schema.String,
}).annotate({ identifier: 'Data3' })

export type Data3 = Schema.Schema.Type<typeof Data3Schema>

export const Properties3Schema = Schema.Struct({
  bearing: Schema.String,
  roadname: Schema.String,
  segment_id: Schema.String,
  state: Schema.String,
})
  .annotate({
    jsonSchemaExamples: [
      {
        bearing: 'N',
        roadname: 'North Interstate Highway 35 Service Road',
        segment_id: '1595171804',
        state: 'Texas',
      },
    ],
  })
  .annotate({ identifier: 'Properties3' })

export type Properties3 = Schema.Schema.Type<typeof Properties3Schema>

export const Feature1Schema = Schema.Struct({
  geometry: GeometrySchema,
  properties: Properties3Schema,
  type: Schema.String,
})
  .annotate({
    jsonSchemaExamples: [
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
  })
  .annotate({ identifier: 'Feature1' })

export type Feature1 = Schema.Schema.Type<typeof Feature1Schema>

export const Data4Schema = Schema.Struct({
  crs: CrsSchema,
  features: Schema.Array(Feature1Schema),
  type: Schema.String,
})
  .annotate({
    jsonSchemaExamples: [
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
  })
  .annotate({ identifier: 'Data4' })

export type Data4 = Schema.Schema.Type<typeof Data4Schema>

export const Metadata1Schema = Schema.Struct({
  bearing: Schema.String,
  columns: Schema.Array(Schema.String),
  name: Schema.String,
  rows: Schema.Array(Schema.String),
  segment_id: Schema.String,
  state: Schema.String,
})
  .annotate({
    jsonSchemaExamples: [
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
  })
  .annotate({ identifier: 'Metadata1' })

export type Metadata1 = Schema.Schema.Type<typeof Metadata1Schema>

export const RoadsegmentSchema = Schema.Struct({
  coordinates: Schema.Array(Schema.Array(Schema.Number)),
  type: Schema.String,
})
  .annotate({
    jsonSchemaExamples: [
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
  })
  .annotate({ identifier: 'Roadsegment' })

export type Roadsegment = Schema.Schema.Type<typeof RoadsegmentSchema>

export const StatsSchema = Schema.Struct({ aadt: Schema.Number.check(Schema.isInt32()) })
  .annotate({ jsonSchemaExamples: [{ aadt: 5843 }] })
  .annotate({ identifier: 'Stats' })

export type Stats = Schema.Schema.Type<typeof StatsSchema>

export const Data5Schema = Schema.Struct({
  data: Schema.Array(Schema.Array(Schema.Number.check(Schema.isInt32()))),
  metadata: Metadata1Schema,
  roadsegment: RoadsegmentSchema,
  stats: StatsSchema,
})
  .annotate({
    jsonSchemaExamples: [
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
  })
  .annotate({ identifier: 'Data5' })

export type Data5 = Schema.Schema.Type<typeof Data5Schema>

export const DatumSchema = Schema.Struct({
  description: Schema.String,
  id: Schema.String,
  name: Schema.String,
  version: Schema.String,
})
  .annotate({
    jsonSchemaExamples: [
      {
        description: 'Median age and age brackets by gender.',
        id: 'age',
        name: 'Age',
        version: 'v2',
      },
    ],
  })
  .annotate({ identifier: 'Datum' })

export type Datum = Schema.Schema.Type<typeof DatumSchema>

export const DescribeOccupationInsightSchema = Schema.Struct({ data: DataSchema })
  .annotate({
    jsonSchemaExamples: [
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
  })
  .annotate({ identifier: 'Describe_occupation_Insight' })

export type DescribeOccupationInsight = Schema.Schema.Type<typeof DescribeOccupationInsightSchema>

export const Describetheregionwithin5minutedriveTimeofageographicpointSchema = Schema.Struct({
  data: Data3Schema,
}).annotate({ identifier: 'Describetheregionwithin5minutedrive-timeofageographicpoint' })

export type Describetheregionwithin5minutedriveTimeofageographicpoint = Schema.Schema.Type<
  typeof Describetheregionwithin5minutedriveTimeofageographicpointSchema
>

export const FetchAdministrativeRegionsusingLatLngSchema = Schema.Struct({
  data: Schema.Array(Data2Schema),
}).annotate({ identifier: 'FetchAdministrativeRegionsusingLat_Lng' })

export type FetchAdministrativeRegionsusingLatLng = Schema.Schema.Type<
  typeof FetchAdministrativeRegionsusingLatLngSchema
>

export const Homevalueswithin1miRadiusofLocationSchema = Schema.Struct({
  data: Schema.Array(Data1Schema),
}).annotate({ identifier: 'Homevalueswithin1mi.radiusofLocation' })

export type Homevalueswithin1miRadiusofLocation = Schema.Schema.Type<
  typeof Homevalueswithin1miRadiusofLocationSchema
>

export const ListAllLocalInsightsSchema = Schema.Struct({ data: Schema.Array(DatumSchema) })
  .annotate({
    jsonSchemaExamples: [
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
  })
  .annotate({ identifier: 'ListAllLocalInsights' })

export type ListAllLocalInsights = Schema.Schema.Type<typeof ListAllLocalInsightsSchema>

export const SearchRoadSegmentsSchema = Schema.Struct({ data: Data4Schema })
  .annotate({
    jsonSchemaExamples: [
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
  })
  .annotate({ identifier: 'SearchRoadSegments' })

export type SearchRoadSegments = Schema.Schema.Type<typeof SearchRoadSegmentsSchema>

export const VehicleTrafficCountsforRoadSegmentSchema = Schema.Struct({
  data: Schema.Array(Data5Schema),
})
  .annotate({
    jsonSchemaExamples: [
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
  })
  .annotate({ identifier: 'VehicleTrafficCountsforRoadSegment' })

export type VehicleTrafficCountsforRoadSegment = Schema.Schema.Type<
  typeof VehicleTrafficCountsforRoadSegmentSchema
>

export const LocationArraySchema = Schema.Struct({
  areatype: Schema.String,
  latitude: Schema.Number,
  longitude: Schema.Number,
  radius: Schema.String,
  type: Schema.String,
  units: Schema.String,
})
  .annotate({
    jsonSchemaExamples: [
      {
        areatype: 'ring',
        latitude: 30.264757,
        longitude: -97.7356077,
        radius: '1',
        type: 'buffer',
        units: 'mi',
      },
    ],
  })
  .annotate({ identifier: 'locationArray' })

export type LocationArray = Schema.Schema.Type<typeof LocationArraySchema>

export const LocationArray2Schema = Schema.Struct({
  region_id: Schema.String,
  regiontype: Schema.String,
  type: Schema.String,
})
  .annotate({ jsonSchemaExamples: [{ region_id: '78702', regiontype: 'zipcode', type: 'region' }] })
  .annotate({ identifier: 'locationArray2' })

export type LocationArray2 = Schema.Schema.Type<typeof LocationArray2Schema>
