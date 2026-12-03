import { Elysia, t } from 'elysia'
import { RepositoryModel } from './model'

export const repository = new Elysia()
  .get('/repository/entry/show', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.media_tabular_extractsheetQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['service/media_tabular_extractsheet'],
      summary: 'API for Extract sheets',
      description: 'API to call: Extract sheets',
      operationId: 'media_tabular_extractsheet',
    },
  })
  .get('/repository/search/type/2017_boulder_election_expenditures', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_2017_boulder_election_expendituresQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/2017_boulder_election_expenditures'],
      summary: "Search API for '2017 Boulder Election Expenditures' entry type",
      description: 'API to search for entries of type 2017 Boulder Election Expenditures',
      operationId: 'search_2017_boulder_election_expenditures',
    },
  })
  .get('/repository/search/type/any', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_anyQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/any'],
      summary: "Search API for 'Any file type' entry type",
      description: 'API to search for entries of type Any file type',
      operationId: 'search_any',
    },
  })
  .get('/repository/search/type/beforeafter', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_beforeafterQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/beforeafter'],
      summary: "Search API for 'Before and After Images' entry type",
      description: 'API to search for entries of type Before and After Images',
      operationId: 'search_beforeafter',
    },
  })
  .get('/repository/search/type/biblio', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_biblioQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/biblio'],
      summary: "Search API for 'Bibliographic Entry' entry type",
      description: 'API to search for entries of type Bibliographic Entry',
      operationId: 'search_biblio',
    },
  })
  .get('/repository/search/type/bio_dicom', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_bio_dicomQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/bio_dicom'],
      summary: "Search API for 'DICOM File' entry type",
      description: 'API to search for entries of type DICOM File',
      operationId: 'search_bio_dicom',
    },
  })
  .get('/repository/search/type/bio_dicom_test', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_bio_dicom_testQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/bio_dicom_test'],
      summary: "Search API for 'DICOM Test File' entry type",
      description: 'API to search for entries of type DICOM Test File',
      operationId: 'search_bio_dicom_test',
    },
  })
  .get('/repository/search/type/bio_fasta', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_bio_fastaQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/bio_fasta'],
      summary: "Search API for 'FASTA File' entry type",
      description: 'API to search for entries of type FASTA File',
      operationId: 'search_bio_fasta',
    },
  })
  .get('/repository/search/type/bio_fastq', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_bio_fastqQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/bio_fastq'],
      summary: "Search API for 'FASTQ File' entry type",
      description: 'API to search for entries of type FASTQ File',
      operationId: 'search_bio_fastq',
    },
  })
  .get('/repository/search/type/bio_hmmer_index', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_bio_hmmer_indexQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/bio_hmmer_index'],
      summary: "Search API for 'HMMER Index File' entry type",
      description: 'API to search for entries of type HMMER Index File',
      operationId: 'search_bio_hmmer_index',
    },
  })
  .get('/repository/search/type/bio_ome_tiff', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_bio_ome_tiffQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/bio_ome_tiff'],
      summary: "Search API for 'OME TIFF File' entry type",
      description: 'API to search for entries of type OME TIFF File',
      operationId: 'search_bio_ome_tiff',
    },
  })
  .get('/repository/search/type/bio_ontology_assay', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_bio_ontology_assayQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/bio_ontology_assay'],
      summary: "Search API for 'Assay' entry type",
      description: 'API to search for entries of type Assay',
      operationId: 'search_bio_ontology_assay',
    },
  })
  .get('/repository/search/type/bio_ontology_cohort', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_bio_ontology_cohortQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/bio_ontology_cohort'],
      summary: "Search API for 'Cohort' entry type",
      description: 'API to search for entries of type Cohort',
      operationId: 'search_bio_ontology_cohort',
    },
  })
  .get('/repository/search/type/bio_ontology_person', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_bio_ontology_personQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/bio_ontology_person'],
      summary: "Search API for 'Person' entry type",
      description: 'API to search for entries of type Person',
      operationId: 'search_bio_ontology_person',
    },
  })
  .get('/repository/search/type/bio_ontology_sample', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_bio_ontology_sampleQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/bio_ontology_sample'],
      summary: "Search API for 'Sample' entry type",
      description: 'API to search for entries of type Sample',
      operationId: 'search_bio_ontology_sample',
    },
  })
  .get('/repository/search/type/bio_ontology_series', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_bio_ontology_seriesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/bio_ontology_series'],
      summary: "Search API for 'Series' entry type",
      description: 'API to search for entries of type Series',
      operationId: 'search_bio_ontology_series',
    },
  })
  .get('/repository/search/type/bio_ontology_study', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_bio_ontology_studyQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/bio_ontology_study'],
      summary: "Search API for 'Study' entry type",
      description: 'API to search for entries of type Study',
      operationId: 'search_bio_ontology_study',
    },
  })
  .get('/repository/search/type/bio_sam', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_bio_samQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/bio_sam'],
      summary: "Search API for 'SAM Data' entry type",
      description: 'API to search for entries of type SAM Data',
      operationId: 'search_bio_sam',
    },
  })
  .get('/repository/search/type/bio_sf_pdb', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_bio_sf_pdbQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/bio_sf_pdb'],
      summary: "Search API for 'PDB Protein File' entry type",
      description: 'API to search for entries of type PDB Protein File',
      operationId: 'search_bio_sf_pdb',
    },
  })
  .get('/repository/search/type/bio_sra', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_bio_sraQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/bio_sra'],
      summary: "Search API for 'Sequence Read Archive' entry type",
      description: 'API to search for entries of type Sequence Read Archive',
      operationId: 'search_bio_sra',
    },
  })
  .get('/repository/search/type/bio_stockholm', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_bio_stockholmQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/bio_stockholm'],
      summary: "Search API for 'Stockholm File' entry type",
      description: 'API to search for entries of type Stockholm File',
      operationId: 'search_bio_stockholm',
    },
  })
  .get('/repository/search/type/bio_taxonomy', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_bio_taxonomyQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/bio_taxonomy'],
      summary: "Search API for 'Taxonomic Entry' entry type",
      description: 'API to search for entries of type Taxonomic Entry',
      operationId: 'search_bio_taxonomy',
    },
  })
  .get('/repository/search/type/blogentry', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_blogentryQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/blogentry'],
      summary: "Search API for 'Weblog Entry' entry type",
      description: 'API to search for entries of type Weblog Entry',
      operationId: 'search_blogentry',
    },
  })
  .get('/repository/search/type/bolder_rental_housing', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_bolder_rental_housingQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/bolder_rental_housing'],
      summary: "Search API for 'Boulder Rental Housing' entry type",
      description: 'API to search for entries of type Boulder Rental Housing',
      operationId: 'search_bolder_rental_housing',
    },
  })
  .get('/repository/search/type/bookmarks', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_bookmarksQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/bookmarks'],
      summary: "Search API for 'Bookmarks' entry type",
      description: 'API to search for entries of type Bookmarks',
      operationId: 'search_bookmarks',
    },
  })
  .get('/repository/search/type/boston_crime', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_boston_crimeQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/boston_crime'],
      summary: "Search API for 'Boston Crime' entry type",
      description: 'API to search for entries of type Boston Crime',
      operationId: 'search_boston_crime',
    },
  })
  .get('/repository/search/type/boulder_2017_election_contributions', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_boulder_2017_election_contributionsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/boulder_2017_election_contributions'],
      summary: "Search API for 'Boulder 2017 Election Contributions' entry type",
      description: 'API to search for entries of type Boulder 2017 Election Contributions',
      operationId: 'search_boulder_2017_election_contributions',
    },
  })
  .get('/repository/search/type/boulder_campaign_contributions', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_boulder_campaign_contributionsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/boulder_campaign_contributions'],
      summary: "Search API for 'Boulder Campaign Contributions' entry type",
      description: 'API to search for entries of type Boulder Campaign Contributions',
      operationId: 'search_boulder_campaign_contributions',
    },
  })
  .get('/repository/search/type/boulder_consulting_services', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_boulder_consulting_servicesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/boulder_consulting_services'],
      summary: "Search API for 'Boulder Consulting Services Database' entry type",
      description: 'API to search for entries of type Boulder Consulting Services Database',
      operationId: 'search_boulder_consulting_services',
    },
  })
  .get('/repository/search/type/boulder_county_voter_details', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_boulder_county_voter_detailsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/boulder_county_voter_details'],
      summary: "Search API for 'Boulder County Voter Details' entry type",
      description: 'API to search for entries of type Boulder County Voter Details',
      operationId: 'search_boulder_county_voter_details',
    },
  })
  .get('/repository/search/type/boulder_crimes', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_boulder_crimesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/boulder_crimes'],
      summary: "Search API for 'Boulder Crime Reports' entry type",
      description: 'API to search for entries of type Boulder Crime Reports',
      operationId: 'search_boulder_crimes',
    },
  })
  .get('/repository/search/type/boulder_emails', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_boulder_emailsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/boulder_emails'],
      summary: "Search API for 'Boulder Council Emails' entry type",
      description: 'API to search for entries of type Boulder Council Emails',
      operationId: 'search_boulder_emails',
    },
  })
  .get('/repository/search/type/boulder_employee_salaries', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_boulder_employee_salariesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/boulder_employee_salaries'],
      summary: "Search API for 'Boulder Employee Salaries' entry type",
      description: 'API to search for entries of type Boulder Employee Salaries',
      operationId: 'search_boulder_employee_salaries',
    },
  })
  .get('/repository/search/type/calendar', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_calendarQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/calendar'],
      summary: "Search API for 'Calendar' entry type",
      description: 'API to search for entries of type Calendar',
      operationId: 'search_calendar',
    },
  })
  .get('/repository/search/type/campaign_donors', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_campaign_donorsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/campaign_donors'],
      summary: "Search API for 'Campaign Donors' entry type",
      description: 'API to search for entries of type Campaign Donors',
      operationId: 'search_campaign_donors',
    },
  })
  .get('/repository/search/type/campaign_expenditures', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_campaign_expendituresQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/campaign_expenditures'],
      summary: "Search API for 'Campaign Expenditures' entry type",
      description: 'API to search for entries of type Campaign Expenditures',
      operationId: 'search_campaign_expenditures',
    },
  })
  .get('/repository/search/type/cataloglink', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_cataloglinkQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/cataloglink'],
      summary: "Search API for 'Catalog Link' entry type",
      description: 'API to search for entries of type Catalog Link',
      operationId: 'search_cataloglink',
    },
  })
  .get('/repository/search/type/cdm_grid', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_cdm_gridQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/cdm_grid'],
      summary: "Search API for 'Gridded Data File' entry type",
      description: 'API to search for entries of type Gridded Data File',
      operationId: 'search_cdm_grid',
    },
  })
  .get('/repository/search/type/chatroom', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_chatroomQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/chatroom'],
      summary: "Search API for 'Chat Room' entry type",
      description: 'API to search for entries of type Chat Room',
      operationId: 'search_chatroom',
    },
  })
  .get('/repository/search/type/colorado_water_rights', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_colorado_water_rightsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/colorado_water_rights'],
      summary: "Search API for 'Colorado Water Rights' entry type",
      description: 'API to search for entries of type Colorado Water Rights',
      operationId: 'search_colorado_water_rights',
    },
  })
  .get('/repository/search/type/committee_donations', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_committee_donationsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/committee_donations'],
      summary: "Search API for 'Committee Donations' entry type",
      description: 'API to search for entries of type Committee Donations',
      operationId: 'search_committee_donations',
    },
  })
  .get('/repository/search/type/community_datahub', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_community_datahubQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/community_datahub'],
      summary: "Search API for 'Data Hub' entry type",
      description: 'API to search for entries of type Data Hub',
      operationId: 'search_community_datahub',
    },
  })
  .get('/repository/search/type/community_resource', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_community_resourceQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/community_resource'],
      summary: "Search API for 'Facility' entry type",
      description: 'API to search for entries of type Facility',
      operationId: 'search_community_resource',
    },
  })
  .get('/repository/search/type/construction_permits', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_construction_permitsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/construction_permits'],
      summary: "Search API for 'Construction Permits' entry type",
      description: 'API to search for entries of type Construction Permits',
      operationId: 'search_construction_permits',
    },
  })
  .get('/repository/search/type/contact', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_contactQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/contact'],
      summary: "Search API for 'Contact List' entry type",
      description: 'API to search for entries of type Contact List',
      operationId: 'search_contact',
    },
  })
  .get('/repository/search/type/db_co_indicators', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_db_co_indicatorsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/db_co_indicators'],
      summary: "Search API for 'Colorado Health Indicators' entry type",
      description: 'API to search for entries of type Colorado Health Indicators',
      operationId: 'search_db_co_indicators',
    },
  })
  .get('/repository/search/type/earth_satellite_landsat', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_earth_satellite_landsatQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/earth_satellite_landsat'],
      summary: "Search API for 'Landsat Satellite Data' entry type",
      description: 'API to search for entries of type Landsat Satellite Data',
      operationId: 'search_earth_satellite_landsat',
    },
  })
  .get('/repository/search/type/faq', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_faqQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/faq'],
      summary: "Search API for 'FAQ' entry type",
      description: 'API to search for entries of type FAQ',
      operationId: 'search_faq',
    },
  })
  .get('/repository/search/type/fec_pacs', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_fec_pacsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/fec_pacs'],
      summary: "Search API for 'FEC PACs' entry type",
      description: 'API to search for entries of type FEC PACs',
      operationId: 'search_fec_pacs',
    },
  })
  .get('/repository/search/type/feccandidates', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_feccandidatesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/feccandidates'],
      summary: "Search API for 'Candidates' entry type",
      description: 'API to search for entries of type Candidates',
      operationId: 'search_feccandidates',
    },
  })
  .get('/repository/search/type/feed', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_feedQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/feed'],
      summary: "Search API for 'RSS/ATOM Feed' entry type",
      description: 'API to search for entries of type RSS/ATOM Feed',
      operationId: 'search_feed',
    },
  })
  .get('/repository/search/type/file', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_fileQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/file'],
      summary: "Search API for 'File' entry type",
      description: 'API to search for entries of type File',
      operationId: 'search_file',
    },
  })
  .get('/repository/search/type/fits_data', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_fits_dataQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/fits_data'],
      summary: "Search API for 'FITS Data File' entry type",
      description: 'API to search for entries of type FITS Data File',
      operationId: 'search_fits_data',
    },
  })
  .get('/repository/search/type/ftp', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_ftpQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/ftp'],
      summary: "Search API for 'Remote FTP File View' entry type",
      description: 'API to search for entries of type Remote FTP File View',
      operationId: 'search_ftp',
    },
  })
  .get('/repository/search/type/gadgets_countdown', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_gadgets_countdownQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/gadgets_countdown'],
      summary: "Search API for 'Countdown' entry type",
      description: 'API to search for entries of type Countdown',
      operationId: 'search_gadgets_countdown',
    },
  })
  .get('/repository/search/type/gadgets_stock', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_gadgets_stockQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/gadgets_stock'],
      summary: "Search API for 'Stock Ticker' entry type",
      description: 'API to search for entries of type Stock Ticker',
      operationId: 'search_gadgets_stock',
    },
  })
  .get('/repository/search/type/gadgets_weather', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_gadgets_weatherQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/gadgets_weather'],
      summary: "Search API for 'Weather' entry type",
      description: 'API to search for entries of type Weather',
      operationId: 'search_gadgets_weather',
    },
  })
  .get('/repository/search/type/gazeteer_census_tracts', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_gazeteer_census_tractsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/gazeteer_census_tracts'],
      summary: "Search API for 'Census Tracts' entry type",
      description: 'API to search for entries of type Census Tracts',
      operationId: 'search_gazeteer_census_tracts',
    },
  })
  .get('/repository/search/type/gazeteer_counties', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_gazeteer_countiesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/gazeteer_counties'],
      summary: "Search API for 'Census Gazeteer Counties' entry type",
      description: 'API to search for entries of type Census Gazeteer Counties',
      operationId: 'search_gazeteer_counties',
    },
  })
  .get('/repository/search/type/geo_geojson', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_geo_geojsonQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/geo_ge'],
      summary: "Search API for 'GeoJson File' entry type",
      description: 'API to search for entries of type GeoJson File',
      operationId: 'search_geo_geojson',
    },
  })
  .get('/repository/search/type/geo_geotiff', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_geo_geotiffQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/geo_geotiff'],
      summary: "Search API for 'GeoTIFF' entry type",
      description: 'API to search for entries of type GeoTIFF',
      operationId: 'search_geo_geotiff',
    },
  })
  .get('/repository/search/type/geo_gpx', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_geo_gpxQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/geo_gpx'],
      summary: "Search API for 'GPX GPS File' entry type",
      description: 'API to search for entries of type GPX GPS File',
      operationId: 'search_geo_gpx',
    },
  })
  .get('/repository/search/type/geo_hdf5', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_geo_hdf5Query,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/geo_hdf5'],
      summary: "Search API for 'HDF5 File' entry type",
      description: 'API to search for entries of type HDF5 File',
      operationId: 'search_geo_hdf5',
    },
  })
  .get('/repository/search/type/geo_kml', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_geo_kmlQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/geo_kml'],
      summary: "Search API for 'KML/KMZ File' entry type",
      description: 'API to search for entries of type KML/KMZ File',
      operationId: 'search_geo_kml',
    },
  })
  .get('/repository/search/type/geo_shapefile', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_geo_shapefileQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/geo_shapefile'],
      summary: "Search API for 'Shapefile' entry type",
      description: 'API to search for entries of type Shapefile',
      operationId: 'search_geo_shapefile',
    },
  })
  .get('/repository/search/type/geo_shapefile_fips', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_geo_shapefile_fipsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/geo_shapefile_fips'],
      summary: "Search API for 'Shapefile with FIPS Code' entry type",
      description: 'API to search for entries of type Shapefile with FIPS Code',
      operationId: 'search_geo_shapefile_fips',
    },
  })
  .get('/repository/search/type/glossary', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_glossaryQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/glossary'],
      summary: "Search API for 'Glossary' entry type",
      description: 'API to search for entries of type Glossary',
      operationId: 'search_glossary',
    },
  })
  .get('/repository/search/type/gridaggregation', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_gridaggregationQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/gridaggregation'],
      summary: "Search API for 'Grid Aggregation' entry type",
      description: 'API to search for entries of type Grid Aggregation',
      operationId: 'search_gridaggregation',
    },
  })
  .get('/repository/search/type/group', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_groupQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/group'],
      summary: "Search API for 'Folder' entry type",
      description: 'API to search for entries of type Folder',
      operationId: 'search_group',
    },
  })
  .get('/repository/search/type/hipchat_group', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_hipchat_groupQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/hipchat_group'],
      summary: "Search API for 'HipChat Group' entry type",
      description: 'API to search for entries of type HipChat Group',
      operationId: 'search_hipchat_group',
    },
  })
  .get('/repository/search/type/homepage', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_homepageQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/homepage'],
      summary: "Search API for 'Home Page' entry type",
      description: 'API to search for entries of type Home Page',
      operationId: 'search_homepage',
    },
  })
  .get('/repository/search/type/incident', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_incidentQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/incident'],
      summary: "Search API for 'Incident' entry type",
      description: 'API to search for entries of type Incident',
      operationId: 'search_incident',
    },
  })
  .get('/repository/search/type/jeopardy', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_jeopardyQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/jeopardy'],
      summary: "Search API for 'Jeopardy' entry type",
      description: 'API to search for entries of type Jeopardy',
      operationId: 'search_jeopardy',
    },
  })
  .get('/repository/search/type/latlonimage', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_latlonimageQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/latlonimage'],
      summary: "Search API for 'Lat-Lon Image' entry type",
      description: 'API to search for entries of type Lat-Lon Image',
      operationId: 'search_latlonimage',
    },
  })
  .get('/repository/search/type/lidar_collection', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_lidar_collectionQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/lidar_collection'],
      summary: "Search API for 'LiDAR Collection' entry type",
      description: 'API to search for entries of type LiDAR Collection',
      operationId: 'search_lidar_collection',
    },
  })
  .get('/repository/search/type/lidar_las', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_lidar_lasQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/lidar_las'],
      summary: "Search API for 'LAS Lidar Data' entry type",
      description: 'API to search for entries of type LAS Lidar Data',
      operationId: 'search_lidar_las',
    },
  })
  .get('/repository/search/type/lidar_lvis', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_lidar_lvisQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/lidar_lvis'],
      summary: "Search API for 'LVIS Lidar Data' entry type",
      description: 'API to search for entries of type LVIS Lidar Data',
      operationId: 'search_lidar_lvis',
    },
  })
  .get('/repository/search/type/link', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_linkQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/link'],
      summary: "Search API for 'Link' entry type",
      description: 'API to search for entries of type Link',
      operationId: 'search_link',
    },
  })
  .get('/repository/search/type/localfiles', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_localfilesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/localfiles'],
      summary: "Search API for 'Server Side Files' entry type",
      description: 'API to search for entries of type Server Side Files',
      operationId: 'search_localfiles',
    },
  })
  .get('/repository/search/type/locations', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_locationsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/locations'],
      summary: "Search API for 'Locations' entry type",
      description: 'API to search for entries of type Locations',
      operationId: 'search_locations',
    },
  })
  .get('/repository/search/type/map_googlemap', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_map_googlemapQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/map_googlemap'],
      summary: "Search API for 'Google Map URL' entry type",
      description: 'API to search for entries of type Google Map URL',
      operationId: 'search_map_googlemap',
    },
  })
  .get('/repository/search/type/media_audiofile', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_media_audiofileQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/media_audiofile'],
      summary: "Search API for 'Audio File' entry type",
      description: 'API to search for entries of type Audio File',
      operationId: 'search_media_audiofile',
    },
  })
  .get('/repository/search/type/media_imageloop', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_media_imageloopQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/media_imageloop'],
      summary: "Search API for 'Image Loop' entry type",
      description: 'API to search for entries of type Image Loop',
      operationId: 'search_media_imageloop',
    },
  })
  .get('/repository/search/type/media_photoalbum', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_media_photoalbumQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/media_photoalbum'],
      summary: "Search API for 'Photo Album' entry type",
      description: 'API to search for entries of type Photo Album',
      operationId: 'search_media_photoalbum',
    },
  })
  .get('/repository/search/type/media_video_channel', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_media_video_channelQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/media_video_channel'],
      summary: "Search API for 'Video Channel' entry type",
      description: 'API to search for entries of type Video Channel',
      operationId: 'search_media_video_channel',
    },
  })
  .get('/repository/search/type/media_video_quicktime', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_media_video_quicktimeQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/media_video_quicktime'],
      summary: "Search API for 'Quicktime Video' entry type",
      description: 'API to search for entries of type Quicktime Video',
      operationId: 'search_media_video_quicktime',
    },
  })
  .get('/repository/search/type/media_youtubevideo', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_media_youtubevideoQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/media_youtubevideo'],
      summary: "Search API for 'YouTube Video' entry type",
      description: 'API to search for entries of type YouTube Video',
      operationId: 'search_media_youtubevideo',
    },
  })
  .get('/repository/search/type/notes', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_notesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/notes'],
      summary: "Search API for 'Notes' entry type",
      description: 'API to search for entries of type Notes',
      operationId: 'search_notes',
    },
  })
  .get('/repository/search/type/notes_jsonfile', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_notes_jsonfileQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/notes_jsonfile'],
      summary: "Search API for 'Json File' entry type",
      description: 'API to search for entries of type Json File',
      operationId: 'search_notes_jsonfile',
    },
  })
  .get('/repository/search/type/notes_note', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_notes_noteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/notes_note'],
      summary: "Search API for 'Note' entry type",
      description: 'API to search for entries of type Note',
      operationId: 'search_notes_note',
    },
  })
  .get('/repository/search/type/notes_notebook', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_notes_notebookQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/notes_notebook'],
      summary: "Search API for 'Notebook' entry type",
      description: 'API to search for entries of type Notebook',
      operationId: 'search_notes_notebook',
    },
  })
  .get('/repository/search/type/nwsfeed', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_nwsfeedQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/nwsfeed'],
      summary: "Search API for 'NWS Forecast Feed' entry type",
      description: 'API to search for entries of type NWS Forecast Feed',
      operationId: 'search_nwsfeed',
    },
  })
  .get('/repository/search/type/opendaplink', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_opendaplinkQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/opendaplink'],
      summary: "Search API for 'OPeNDAP Link' entry type",
      description: 'API to search for entries of type OPeNDAP Link',
      operationId: 'search_opendaplink',
    },
  })
  .get('/repository/search/type/owl.class', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.searchOwlClassQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/owl.class'],
      summary: "Search API for 'OWL Class' entry type",
      description: 'API to search for entries of type OWL Class',
      operationId: 'search_owl.class',
    },
  })
  .get('/repository/search/type/owl.ontology', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.searchOwlOntologyQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/owl.ontology'],
      summary: "Search API for 'OWL Ontology' entry type",
      description: 'API to search for entries of type OWL Ontology',
      operationId: 'search_owl.ontology',
    },
  })
  .get('/repository/search/type/pasteitentry', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_pasteitentryQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/pasteitentry'],
      summary: "Search API for 'Paste Text Entry' entry type",
      description: 'API to search for entries of type Paste Text Entry',
      operationId: 'search_pasteitentry',
    },
  })
  .get('/repository/search/type/point_text', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_point_textQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/point_text'],
      summary: "Search API for 'Text Point Data' entry type",
      description: 'API to search for entries of type Text Point Data',
      operationId: 'search_point_text',
    },
  })
  .get('/repository/search/type/police_stop_data', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_police_stop_dataQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/police_stop_data'],
      summary: "Search API for 'Police Stop Data' entry type",
      description: 'API to search for entries of type Police Stop Data',
      operationId: 'search_police_stop_data',
    },
  })
  .get('/repository/search/type/poll', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_pollQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/poll'],
      summary: "Search API for 'Poll' entry type",
      description: 'API to search for entries of type Poll',
      operationId: 'search_poll',
    },
  })
  .get('/repository/search/type/project_campaign', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_project_campaignQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/project_campaign'],
      summary: "Search API for 'Campaign' entry type",
      description: 'API to search for entries of type Campaign',
      operationId: 'search_project_campaign',
    },
  })
  .get('/repository/search/type/project_casestudy', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_project_casestudyQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/project_casestudy'],
      summary: "Search API for 'Case Study' entry type",
      description: 'API to search for entries of type Case Study',
      operationId: 'search_project_casestudy',
    },
  })
  .get('/repository/search/type/project_contribution', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_project_contributionQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/project_contribution'],
      summary: "Search API for 'Research Contribution' entry type",
      description: 'API to search for entries of type Research Contribution',
      operationId: 'search_project_contribution',
    },
  })
  .get('/repository/search/type/project_dataformat', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_project_dataformatQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/project_dataformat'],
      summary: "Search API for 'Data Format' entry type",
      description: 'API to search for entries of type Data Format',
      operationId: 'search_project_dataformat',
    },
  })
  .get('/repository/search/type/project_dataset', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_project_datasetQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/project_dataset'],
      summary: "Search API for 'Dataset' entry type",
      description: 'API to search for entries of type Dataset',
      operationId: 'search_project_dataset',
    },
  })
  .get('/repository/search/type/project_deployment', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_project_deploymentQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/project_deployment'],
      summary: "Search API for 'Deployment' entry type",
      description: 'API to search for entries of type Deployment',
      operationId: 'search_project_deployment',
    },
  })
  .get('/repository/search/type/project_experiment', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_project_experimentQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/project_experiment'],
      summary: "Search API for 'Experiment' entry type",
      description: 'API to search for entries of type Experiment',
      operationId: 'search_project_experiment',
    },
  })
  .get('/repository/search/type/project_fieldnote', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_project_fieldnoteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/project_fieldnote'],
      summary: "Search API for 'Field Note' entry type",
      description: 'API to search for entries of type Field Note',
      operationId: 'search_project_fieldnote',
    },
  })
  .get('/repository/search/type/project_gps_controlpoints', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_project_gps_controlpointsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/project_gps_controlpoints'],
      summary: "Search API for 'Control Points File' entry type",
      description: 'API to search for entries of type Control Points File',
      operationId: 'search_project_gps_controlpoints',
    },
  })
  .get('/repository/search/type/project_gps_raw', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_project_gps_rawQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/project_gps_raw'],
      summary: "Search API for 'Raw GPS File' entry type",
      description: 'API to search for entries of type Raw GPS File',
      operationId: 'search_project_gps_raw',
    },
  })
  .get('/repository/search/type/project_gps_rinex', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_project_gps_rinexQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/project_gps_rinex'],
      summary: "Search API for 'RINEX File' entry type",
      description: 'API to search for entries of type RINEX File',
      operationId: 'search_project_gps_rinex',
    },
  })
  .get('/repository/search/type/project_instrument', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_project_instrumentQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/project_instrument'],
      summary: "Search API for 'Instrument Data Collection' entry type",
      description: 'API to search for entries of type Instrument Data Collection',
      operationId: 'search_project_instrument',
    },
  })
  .get('/repository/search/type/project_learning_resource', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_project_learning_resourceQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/project_learning_resource'],
      summary: "Search API for 'Teaching Resource' entry type",
      description: 'API to search for entries of type Teaching Resource',
      operationId: 'search_project_learning_resource',
    },
  })
  .get('/repository/search/type/project_meeting', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_project_meetingQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/project_meeting'],
      summary: "Search API for 'Meeting' entry type",
      description: 'API to search for entries of type Meeting',
      operationId: 'search_project_meeting',
    },
  })
  .get('/repository/search/type/project_organization', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_project_organizationQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/project_organization'],
      summary: "Search API for 'Organization' entry type",
      description: 'API to search for entries of type Organization',
      operationId: 'search_project_organization',
    },
  })
  .get('/repository/search/type/project_program', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_project_programQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/project_program'],
      summary: "Search API for 'Program' entry type",
      description: 'API to search for entries of type Program',
      operationId: 'search_project_program',
    },
  })
  .get('/repository/search/type/project_project', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_project_projectQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/project_project'],
      summary: "Search API for 'Project' entry type",
      description: 'API to search for entries of type Project',
      operationId: 'search_project_project',
    },
  })
  .get('/repository/search/type/project_service', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_project_serviceQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/project_service'],
      summary: "Search API for 'Data Access Service' entry type",
      description: 'API to search for entries of type Data Access Service',
      operationId: 'search_project_service',
    },
  })
  .get('/repository/search/type/project_site', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_project_siteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/project_site'],
      summary: "Search API for 'Site' entry type",
      description: 'API to search for entries of type Site',
      operationId: 'search_project_site',
    },
  })
  .get('/repository/search/type/project_softwarepackage', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_project_softwarepackageQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/project_softwarepackage'],
      summary: "Search API for 'Software Tool' entry type",
      description: 'API to search for entries of type Software Tool',
      operationId: 'search_project_softwarepackage',
    },
  })
  .get('/repository/search/type/project_standard_name', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_project_standard_nameQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/project_standard_name'],
      summary: "Search API for 'Standard Parameter Name' entry type",
      description: 'API to search for entries of type Standard Parameter Name',
      operationId: 'search_project_standard_name',
    },
  })
  .get('/repository/search/type/project_surveylocation', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_project_surveylocationQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/project_surveylocation'],
      summary: "Search API for 'Survey Location' entry type",
      description: 'API to search for entries of type Survey Location',
      operationId: 'search_project_surveylocation',
    },
  })
  .get('/repository/search/type/project_term', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_project_termQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/project_term'],
      summary: "Search API for 'Vocabulary Term' entry type",
      description: 'API to search for entries of type Vocabulary Term',
      operationId: 'search_project_term',
    },
  })
  .get('/repository/search/type/project_visit', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_project_visitQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/project_visit'],
      summary: "Search API for 'Site Visit' entry type",
      description: 'API to search for entries of type Site Visit',
      operationId: 'search_project_visit',
    },
  })
  .get('/repository/search/type/project_vocabulary', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_project_vocabularyQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/project_vocabulary'],
      summary: "Search API for 'Vocabulary' entry type",
      description: 'API to search for entries of type Vocabulary',
      operationId: 'search_project_vocabulary',
    },
  })
  .get('/repository/search/type/property_sales', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_property_salesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/property_sales'],
      summary: "Search API for 'Property Sales' entry type",
      description: 'API to search for entries of type Property Sales',
      operationId: 'search_property_sales',
    },
  })
  .get('/repository/search/type/propertydb', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_propertydbQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/propertydb'],
      summary: "Search API for 'Property Database' entry type",
      description: 'API to search for entries of type Property Database',
      operationId: 'search_propertydb',
    },
  })
  .get('/repository/search/type/python_notebook', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_python_notebookQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/python_notebook'],
      summary: "Search API for 'IPython Notebook file' entry type",
      description: 'API to search for entries of type IPython Notebook file',
      operationId: 'search_python_notebook',
    },
  })
  .get('/repository/search/type/slack_team', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_slack_teamQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/slack_team'],
      summary: "Search API for 'Slack Team' entry type",
      description: 'API to search for entries of type Slack Team',
      operationId: 'search_slack_team',
    },
  })
  .get('/repository/search/type/statusboard', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_statusboardQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/statusboard'],
      summary: "Search API for 'Status Board' entry type",
      description: 'API to search for entries of type Status Board',
      operationId: 'search_statusboard',
    },
  })
  .get('/repository/search/type/sunrisesunset', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_sunrisesunsetQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/sunrisesunset'],
      summary: "Search API for 'Sunrise/Sunset Display' entry type",
      description: 'API to search for entries of type Sunrise/Sunset Display',
      operationId: 'search_sunrisesunset',
    },
  })
  .get('/repository/search/type/tasks', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_tasksQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/tasks'],
      summary: "Search API for 'Tasks' entry type",
      description: 'API to search for entries of type Tasks',
      operationId: 'search_tasks',
    },
  })
  .get('/repository/search/type/tmdbmovies', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_tmdbmoviesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/tmdbmovies'],
      summary: "Search API for 'Tmdb Movies' entry type",
      description: 'API to search for entries of type Tmdb Movies',
      operationId: 'search_tmdbmovies',
    },
  })
  .get('/repository/search/type/todo', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_todoQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/todo'],
      summary: "Search API for 'Todo' entry type",
      description: 'API to search for entries of type Todo',
      operationId: 'search_todo',
    },
  })
  .get('/repository/search/type/trip_event', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_trip_eventQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/trip_event'],
      summary: "Search API for 'Event' entry type",
      description: 'API to search for entries of type Event',
      operationId: 'search_trip_event',
    },
  })
  .get('/repository/search/type/trip_flight', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_trip_flightQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/trip_flight'],
      summary: "Search API for 'Flight Leg' entry type",
      description: 'API to search for entries of type Flight Leg',
      operationId: 'search_trip_flight',
    },
  })
  .get('/repository/search/type/trip_hotel', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_trip_hotelQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/trip_hotel'],
      summary: "Search API for 'Lodging' entry type",
      description: 'API to search for entries of type Lodging',
      operationId: 'search_trip_hotel',
    },
  })
  .get('/repository/search/type/trip_report', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_trip_reportQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/trip_report'],
      summary: "Search API for 'Trip Report' entry type",
      description: 'API to search for entries of type Trip Report',
      operationId: 'search_trip_report',
    },
  })
  .get('/repository/search/type/trip_trip', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_trip_tripQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/trip_trip'],
      summary: "Search API for 'Trip' entry type",
      description: 'API to search for entries of type Trip',
      operationId: 'search_trip_trip',
    },
  })
  .get('/repository/search/type/type_awc_metar', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_awc_metarQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_awc_metar'],
      summary: "Search API for 'AWC Weather Observations' entry type",
      description: 'API to search for entries of type AWC Weather Observations',
      operationId: 'search_type_awc_metar',
    },
  })
  .get('/repository/search/type/type_biz_stockseries', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_biz_stockseriesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_biz_stockseries'],
      summary: "Search API for 'Stock Ticker Data' entry type",
      description: 'API to search for entries of type Stock Ticker Data',
      operationId: 'search_type_biz_stockseries',
    },
  })
  .get('/repository/search/type/type_bls_series', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_bls_seriesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_bls_series'],
      summary: "Search API for 'BLS Series' entry type",
      description: 'API to search for entries of type BLS Series',
      operationId: 'search_type_bls_series',
    },
  })
  .get('/repository/search/type/type_bls_survey', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_bls_surveyQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_bls_survey'],
      summary: "Search API for 'BLS Survey' entry type",
      description: 'API to search for entries of type BLS Survey',
      operationId: 'search_type_bls_survey',
    },
  })
  .get('/repository/search/type/type_census_acs', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_census_acsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_census_acs'],
      summary: "Search API for 'US Census ACS Data' entry type",
      description: 'API to search for entries of type US Census ACS Data',
      operationId: 'search_type_census_acs',
    },
  })
  .get('/repository/search/type/type_daymet', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_daymetQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_daymet'],
      summary: "Search API for 'Daymet Daily Weather' entry type",
      description: 'API to search for entries of type Daymet Daily Weather',
      operationId: 'search_type_daymet',
    },
  })
  .get('/repository/search/type/type_db_table', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_db_tableQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_db_table'],
      summary: "Search API for 'Database Table' entry type",
      description: 'API to search for entries of type Database Table',
      operationId: 'search_type_db_table',
    },
  })
  .get('/repository/search/type/type_document_csv', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_document_csvQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_document_csv'],
      summary: "Search API for 'CSV File' entry type",
      description: 'API to search for entries of type CSV File',
      operationId: 'search_type_document_csv',
    },
  })
  .get('/repository/search/type/type_document_doc', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_document_docQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_document_doc'],
      summary: "Search API for 'Word File' entry type",
      description: 'API to search for entries of type Word File',
      operationId: 'search_type_document_doc',
    },
  })
  .get('/repository/search/type/type_document_html', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_document_htmlQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_document_html'],
      summary: "Search API for 'HTML File' entry type",
      description: 'API to search for entries of type HTML File',
      operationId: 'search_type_document_html',
    },
  })
  .get('/repository/search/type/type_document_pdf', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_document_pdfQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_document_pdf'],
      summary: "Search API for 'PDF File' entry type",
      description: 'API to search for entries of type PDF File',
      operationId: 'search_type_document_pdf',
    },
  })
  .get('/repository/search/type/type_document_ppt', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_document_pptQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_document_ppt'],
      summary: "Search API for 'Powerpoint File' entry type",
      description: 'API to search for entries of type Powerpoint File',
      operationId: 'search_type_document_ppt',
    },
  })
  .get('/repository/search/type/type_document_xls', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_document_xlsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_document_xls'],
      summary: "Search API for 'Excel File' entry type",
      description: 'API to search for entries of type Excel File',
      operationId: 'search_type_document_xls',
    },
  })
  .get('/repository/search/type/type_drilsdown_casestudy', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_drilsdown_casestudyQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_drilsdown_casestudy'],
      summary: "Search API for 'Drilsdown Case Study' entry type",
      description: 'API to search for entries of type Drilsdown Case Study',
      operationId: 'search_type_drilsdown_casestudy',
    },
  })
  .get('/repository/search/type/type_edgar_filing', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_edgar_filingQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_edgar_filing'],
      summary: "Search API for 'SEC EDGAR Filing' entry type",
      description: 'API to search for entries of type SEC EDGAR Filing',
      operationId: 'search_type_edgar_filing',
    },
  })
  .get('/repository/search/type/type_eia_category', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_eia_categoryQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_eia_category'],
      summary: "Search API for 'EIA Category' entry type",
      description: 'API to search for entries of type EIA Category',
      operationId: 'search_type_eia_category',
    },
  })
  .get('/repository/search/type/type_eia_series', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_eia_seriesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_eia_series'],
      summary: "Search API for 'EIA Series' entry type",
      description: 'API to search for entries of type EIA Series',
      operationId: 'search_type_eia_series',
    },
  })
  .get('/repository/search/type/type_esri_featureserver', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_esri_featureserverQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_esri_featureserver'],
      summary: "Search API for 'ESRI Feature Server' entry type",
      description: 'API to search for entries of type ESRI Feature Server',
      operationId: 'search_type_esri_featureserver',
    },
  })
  .get('/repository/search/type/type_esri_geometryserver', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_esri_geometryserverQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_esri_geometryserver'],
      summary: "Search API for 'ESRI Geometry Server' entry type",
      description: 'API to search for entries of type ESRI Geometry Server',
      operationId: 'search_type_esri_geometryserver',
    },
  })
  .get('/repository/search/type/type_esri_gpserver', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_esri_gpserverQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_esri_gpserver'],
      summary: "Search API for 'ESRI GP Server' entry type",
      description: 'API to search for entries of type ESRI GP Server',
      operationId: 'search_type_esri_gpserver',
    },
  })
  .get('/repository/search/type/type_esri_imageserver', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_esri_imageserverQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_esri_imageserver'],
      summary: "Search API for 'ESRI Image Server' entry type",
      description: 'API to search for entries of type ESRI Image Server',
      operationId: 'search_type_esri_imageserver',
    },
  })
  .get('/repository/search/type/type_esri_layer', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_esri_layerQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_esri_layer'],
      summary: "Search API for 'ESRI Layer' entry type",
      description: 'API to search for entries of type ESRI Layer',
      operationId: 'search_type_esri_layer',
    },
  })
  .get('/repository/search/type/type_esri_mapserver', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_esri_mapserverQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_esri_mapserver'],
      summary: "Search API for 'ESRI Map Server' entry type",
      description: 'API to search for entries of type ESRI Map Server',
      operationId: 'search_type_esri_mapserver',
    },
  })
  .get('/repository/search/type/type_esri_restfolder', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_esri_restfolderQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_esri_restfolder'],
      summary: "Search API for 'ESRI Services Folder' entry type",
      description: 'API to search for entries of type ESRI Services Folder',
      operationId: 'search_type_esri_restfolder',
    },
  })
  .get('/repository/search/type/type_esri_restserver', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_esri_restserverQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_esri_restserver'],
      summary: "Search API for 'ESRI Web Server' entry type",
      description: 'API to search for entries of type ESRI Web Server',
      operationId: 'search_type_esri_restserver',
    },
  })
  .get('/repository/search/type/type_esri_restservice', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_esri_restserviceQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_esri_restservice'],
      summary: "Search API for 'ESRI Rest Service' entry type",
      description: 'API to search for entries of type ESRI Rest Service',
      operationId: 'search_type_esri_restservice',
    },
  })
  .get('/repository/search/type/type_extremes', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_extremesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_extremes'],
      summary: "Search API for 'NOAA Extremes Data' entry type",
      description: 'API to search for entries of type NOAA Extremes Data',
      operationId: 'search_type_extremes',
    },
  })
  .get('/repository/search/type/type_fred_category', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_fred_categoryQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_fred_category'],
      summary: "Search API for 'FRED Category' entry type",
      description: 'API to search for entries of type FRED Category',
      operationId: 'search_type_fred_category',
    },
  })
  .get('/repository/search/type/type_fred_series', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_fred_seriesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_fred_series'],
      summary: "Search API for 'FRED Series' entry type",
      description: 'API to search for entries of type FRED Series',
      operationId: 'search_type_fred_series',
    },
  })
  .get('/repository/search/type/type_gtfs_agency', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_gtfs_agencyQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_gtfs_agency'],
      summary: "Search API for 'Transit Agency' entry type",
      description: 'API to search for entries of type Transit Agency',
      operationId: 'search_type_gtfs_agency',
    },
  })
  .get('/repository/search/type/type_gtfs_route', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_gtfs_routeQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_gtfs_route'],
      summary: "Search API for 'Transit Route' entry type",
      description: 'API to search for entries of type Transit Route',
      operationId: 'search_type_gtfs_route',
    },
  })
  .get('/repository/search/type/type_gtfs_routes', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_gtfs_routesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_gtfs_routes'],
      summary: "Search API for 'Transit Route Collection' entry type",
      description: 'API to search for entries of type Transit Route Collection',
      operationId: 'search_type_gtfs_routes',
    },
  })
  .get('/repository/search/type/type_gtfs_stop', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_gtfs_stopQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_gtfs_stop'],
      summary: "Search API for 'Transit Stop' entry type",
      description: 'API to search for entries of type Transit Stop',
      operationId: 'search_type_gtfs_stop',
    },
  })
  .get('/repository/search/type/type_gtfs_stops', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_gtfs_stopsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_gtfs_stops'],
      summary: "Search API for 'Transit Stop Collection' entry type",
      description: 'API to search for entries of type Transit Stop Collection',
      operationId: 'search_type_gtfs_stops',
    },
  })
  .get('/repository/search/type/type_gtfs_trip', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_gtfs_tripQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_gtfs_trip'],
      summary: "Search API for 'Transit Trip' entry type",
      description: 'API to search for entries of type Transit Trip',
      operationId: 'search_type_gtfs_trip',
    },
  })
  .get('/repository/search/type/type_hazarddata', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_hazarddataQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_hazarddata'],
      summary: "Search API for 'Hazard Data' entry type",
      description: 'API to search for entries of type Hazard Data',
      operationId: 'search_type_hazarddata',
    },
  })
  .get('/repository/search/type/type_hydro_colorado', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_hydro_coloradoQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_hydro_colorado'],
      summary: "Search API for 'Colorado DNR Stream Gage' entry type",
      description: 'API to search for entries of type Colorado DNR Stream Gage',
      operationId: 'search_type_hydro_colorado',
    },
  })
  .get('/repository/search/type/type_idv_bundle', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_idv_bundleQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_idv_bundle'],
      summary: "Search API for 'IDV Bundle' entry type",
      description: 'API to search for entries of type IDV Bundle',
      operationId: 'search_type_idv_bundle',
    },
  })
  .get('/repository/search/type/type_image', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_imageQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_image'],
      summary: "Search API for 'Image' entry type",
      description: 'API to search for entries of type Image',
      operationId: 'search_type_image',
    },
  })
  .get('/repository/search/type/type_image_airport', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_image_airportQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_image_airport'],
      summary: "Search API for 'Airport Image' entry type",
      description: 'API to search for entries of type Airport Image',
      operationId: 'search_type_image_airport',
    },
  })
  .get('/repository/search/type/type_image_webcam', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_image_webcamQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_image_webcam'],
      summary: "Search API for 'Webcam' entry type",
      description: 'API to search for entries of type Webcam',
      operationId: 'search_type_image_webcam',
    },
  })
  .get('/repository/search/type/type_mb', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_mbQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_mb'],
      summary: "Search API for 'MB Bathymetry' entry type",
      description: 'API to search for entries of type MB Bathymetry',
      operationId: 'search_type_mb',
    },
  })
  .get('/repository/search/type/type_mb_collection', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_mb_collectionQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_mb_collection'],
      summary: "Search API for 'Bathymetry Collection' entry type",
      description: 'API to search for entries of type Bathymetry Collection',
      operationId: 'search_type_mb_collection',
    },
  })
  .get('/repository/search/type/type_mb_point_basic', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_mb_point_basicQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_mb_point_basic'],
      summary: "Search API for 'Basic MB point file' entry type",
      description: 'API to search for entries of type Basic MB point file',
      operationId: 'search_type_mb_point_basic',
    },
  })
  .get('/repository/search/type/type_metameta_dictionary', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_metameta_dictionaryQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_metameta_dictionary'],
      summary: "Search API for 'Metadata Dictionary' entry type",
      description: 'API to search for entries of type Metadata Dictionary',
      operationId: 'search_type_metameta_dictionary',
    },
  })
  .get('/repository/search/type/type_metameta_field', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_metameta_fieldQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_metameta_field'],
      summary: "Search API for 'Metadata Field' entry type",
      description: 'API to search for entries of type Metadata Field',
      operationId: 'search_type_metameta_field',
    },
  })
  .get('/repository/search/type/type_nasaames', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_nasaamesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_nasaames'],
      summary: "Search API for 'NASA AMES File' entry type",
      description: 'API to search for entries of type NASA AMES File',
      operationId: 'search_type_nasaames',
    },
  })
  .get('/repository/search/type/type_ncss', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_ncssQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_ncss'],
      summary: "Search API for 'NetCDF Point Subset' entry type",
      description: 'API to search for entries of type NetCDF Point Subset',
      operationId: 'search_type_ncss',
    },
  })
  .get('/repository/search/type/type_nitf', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_nitfQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_nitf'],
      summary: "Search API for 'NITF File' entry type",
      description: 'API to search for entries of type NITF File',
      operationId: 'search_type_nitf',
    },
  })
  .get('/repository/search/type/type_point_ameriflux_level2', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_point_ameriflux_level2Query,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_point_ameriflux_level2'],
      summary: "Search API for 'Ameriflux Level 2 CSV File' entry type",
      description: 'API to search for entries of type Ameriflux Level 2 CSV File',
      operationId: 'search_type_point_ameriflux_level2',
    },
  })
  .get('/repository/search/type/type_point_amrc_final', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_point_amrc_finalQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_point_amrc_final'],
      summary: "Search API for 'AMRC Final QC Data' entry type",
      description: 'API to search for entries of type AMRC Final QC Data',
      operationId: 'search_type_point_amrc_final',
    },
  })
  .get('/repository/search/type/type_point_amrc_freewave', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_point_amrc_freewaveQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_point_amrc_freewave'],
      summary: "Search API for 'AMRC Freewave  Data' entry type",
      description: 'API to search for entries of type AMRC Freewave  Data',
      operationId: 'search_type_point_amrc_freewave',
    },
  })
  .get('/repository/search/type/type_point_czo', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_point_czoQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_point_czo'],
      summary: "Search API for 'CZO Display File Format' entry type",
      description: 'API to search for entries of type CZO Display File Format',
      operationId: 'search_type_point_czo',
    },
  })
  .get('/repository/search/type/type_point_gcnet', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_point_gcnetQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_point_gcnet'],
      summary: "Search API for 'GC-Net Point Data' entry type",
      description: 'API to search for entries of type GC-Net Point Data',
      operationId: 'search_type_point_gcnet',
    },
  })
  .get('/repository/search/type/type_point_geomag_iaga2002', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_point_geomag_iaga2002Query,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_point_geomag_iaga2002'],
      summary: "Search API for 'IAGA 2002 Geomagnetism Data' entry type",
      description: 'API to search for entries of type IAGA 2002 Geomagnetism Data',
      operationId: 'search_type_point_geomag_iaga2002',
    },
  })
  .get('/repository/search/type/type_point_hydro_waterml', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_point_hydro_watermlQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_point_hydro_waterml'],
      summary: "Search API for 'WaterML' entry type",
      description: 'API to search for entries of type WaterML',
      operationId: 'search_type_point_hydro_waterml',
    },
  })
  .get('/repository/search/type/type_point_icebridge_atm_icessn', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_point_icebridge_atm_icessnQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_point_icebridge_atm_icessn'],
      summary: "Search API for 'ATM Ice SSN Data' entry type",
      description: 'API to search for entries of type ATM Ice SSN Data',
      operationId: 'search_type_point_icebridge_atm_icessn',
    },
  })
  .get('/repository/search/type/type_point_icebridge_atm_qfit', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_point_icebridge_atm_qfitQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_point_icebridge_atm_qfit'],
      summary: "Search API for 'ATM QFIT Data' entry type",
      description: 'API to search for entries of type ATM QFIT Data',
      operationId: 'search_type_point_icebridge_atm_qfit',
    },
  })
  .get('/repository/search/type/type_point_icebridge_mccords_irmcr2', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_point_icebridge_mccords_irmcr2Query,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_point_icebridge_mccords_irmcr2'],
      summary: "Search API for 'McCords Irmcr2 Data' entry type",
      description: 'API to search for entries of type McCords Irmcr2 Data',
      operationId: 'search_type_point_icebridge_mccords_irmcr2',
    },
  })
  .get('/repository/search/type/type_point_icebridge_mccords_irmcr3', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_point_icebridge_mccords_irmcr3Query,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_point_icebridge_mccords_irmcr3'],
      summary: "Search API for 'McCords Irmcr3 Data' entry type",
      description: 'API to search for entries of type McCords Irmcr3 Data',
      operationId: 'search_type_point_icebridge_mccords_irmcr3',
    },
  })
  .get('/repository/search/type/type_point_icebridge_paris', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_point_icebridge_parisQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_point_icebridge_paris'],
      summary: "Search API for 'Paris Data' entry type",
      description: 'API to search for entries of type Paris Data',
      operationId: 'search_type_point_icebridge_paris',
    },
  })
  .get('/repository/search/type/type_point_idv', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_point_idvQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_point_idv'],
      summary: "Search API for 'IDV Point File' entry type",
      description: 'API to search for entries of type IDV Point File',
      operationId: 'search_type_point_idv',
    },
  })
  .get('/repository/search/type/type_point_inline', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_point_inlineQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_point_inline'],
      summary: "Search API for 'Inline Point File' entry type",
      description: 'API to search for entries of type Inline Point File',
      operationId: 'search_type_point_inline',
    },
  })
  .get('/repository/search/type/type_point_ncdc_climate', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_point_ncdc_climateQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_point_ncdc_climate'],
      summary: "Search API for 'NC  DC Climate Data' entry type",
      description: 'API to search for entries of type NC  DC Climate Data',
      operationId: 'search_type_point_ncdc_climate',
    },
  })
  .get('/repository/search/type/type_point_netcdf', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_point_netcdfQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_point_netcdf'],
      summary: "Search API for 'NetCDF Point File' entry type",
      description: 'API to search for entries of type NetCDF Point File',
      operationId: 'search_type_point_netcdf',
    },
  })
  .get('/repository/search/type/type_point_noaa_carbon', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_point_noaa_carbonQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_point_noaa_carbon'],
      summary: "Search API for 'NOAA Carbon Measurements' entry type",
      description: 'API to search for entries of type NOAA Carbon Measurements',
      operationId: 'search_type_point_noaa_carbon',
    },
  })
  .get('/repository/search/type/type_point_noaa_flask_event', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_point_noaa_flask_eventQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_point_noaa_flask_event'],
      summary: "Search API for 'NOAA Flask Event Measurements' entry type",
      description: 'API to search for entries of type NOAA Flask Event Measurements',
      operationId: 'search_type_point_noaa_flask_event',
    },
  })
  .get('/repository/search/type/type_point_noaa_flask_month', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_point_noaa_flask_monthQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_point_noaa_flask_month'],
      summary: "Search API for 'NOAA Flask Month Measurements' entry type",
      description: 'API to search for entries of type NOAA Flask Month Measurements',
      operationId: 'search_type_point_noaa_flask_month',
    },
  })
  .get('/repository/search/type/type_point_noaa_madis', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_point_noaa_madisQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_point_noaa_madis'],
      summary: "Search API for 'NOAA MADIS Point Data' entry type",
      description: 'API to search for entries of type NOAA MADIS Point Data',
      operationId: 'search_type_point_noaa_madis',
    },
  })
  .get('/repository/search/type/type_point_noaa_tower', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_point_noaa_towerQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_point_noaa_tower'],
      summary: "Search API for 'NOAA Tower Network' entry type",
      description: 'API to search for entries of type NOAA Tower Network',
      operationId: 'search_type_point_noaa_tower',
    },
  })
  .get('/repository/search/type/type_point_ocean_cnv', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_point_ocean_cnvQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_point_ocean_cnv'],
      summary: "Search API for 'SeaBird CNV Data' entry type",
      description: 'API to search for entries of type SeaBird CNV Data',
      operationId: 'search_type_point_ocean_cnv',
    },
  })
  .get('/repository/search/type/type_point_ocean_csv_sado_TTS', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_point_ocean_csv_sado_TTSQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_point_ocean_csv_sado_TTS'],
      summary: "Search API for 'SADO TTS Data' entry type",
      description: 'API to search for entries of type SADO TTS Data',
      operationId: 'search_type_point_ocean_csv_sado_TTS',
    },
  })
  .get('/repository/search/type/type_point_ocean_csv_sado_meteo', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_point_ocean_csv_sado_meteoQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_point_ocean_csv_sado_meteo'],
      summary: "Search API for 'SADO Meteo Data' entry type",
      description: 'API to search for entries of type SADO Meteo Data',
      operationId: 'search_type_point_ocean_csv_sado_meteo',
    },
  })
  .get('/repository/search/type/type_point_ocean_csv_sado_position', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_point_ocean_csv_sado_positionQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_point_ocean_csv_sado_position'],
      summary: "Search API for 'SADO Position Data' entry type",
      description: 'API to search for entries of type SADO Position Data',
      operationId: 'search_type_point_ocean_csv_sado_position',
    },
  })
  .get('/repository/search/type/type_point_ocean_netcdf_glider', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_point_ocean_netcdf_gliderQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_point_ocean_netcdf_glider'],
      summary: "Search API for 'NetCDF Glider Data' entry type",
      description: 'API to search for entries of type NetCDF Glider Data',
      operationId: 'search_type_point_ocean_netcdf_glider',
    },
  })
  .get('/repository/search/type/type_point_ocean_netcdf_track', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_point_ocean_netcdf_trackQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_point_ocean_netcdf_track'],
      summary: "Search API for 'NetCDF Track Data' entry type",
      description: 'API to search for entries of type NetCDF Track Data',
      operationId: 'search_type_point_ocean_netcdf_track',
    },
  })
  .get('/repository/search/type/type_point_ocean_ooi_dmgx', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_point_ocean_ooi_dmgxQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_point_ocean_ooi_dmgx'],
      summary: "Search API for 'OOI Data' entry type",
      description: 'API to search for entries of type OOI Data',
      operationId: 'search_type_point_ocean_ooi_dmgx',
    },
  })
  .get('/repository/search/type/type_point_openaq', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_point_openaqQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_point_openaq'],
      summary: "Search API for 'Open AQ Air Quality' entry type",
      description: 'API to search for entries of type Open AQ Air Quality',
      operationId: 'search_type_point_openaq',
    },
  })
  .get('/repository/search/type/type_point_pbo_position_time_series', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_point_pbo_position_time_seriesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_point_pbo_position_time_series'],
      summary: "Search API for 'PBO Position Time Series' entry type",
      description: 'API to search for entries of type PBO Position Time Series',
      operationId: 'search_type_point_pbo_position_time_series',
    },
  })
  .get('/repository/search/type/type_point_simple_records', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_point_simple_recordsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_point_simple_records'],
      summary: "Search API for 'Simple Records' entry type",
      description: 'API to search for entries of type Simple Records',
      operationId: 'search_type_point_simple_records',
    },
  })
  .get('/repository/search/type/type_point_snotel', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_point_snotelQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_point_snotel'],
      summary: "Search API for 'SNOTEL Snow Data' entry type",
      description: 'API to search for entries of type SNOTEL Snow Data',
      operationId: 'search_type_point_snotel',
    },
  })
  .get('/repository/search/type/type_point_text', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_point_textQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_point_text'],
      summary: "Search API for 'Record Text File' entry type",
      description: 'API to search for entries of type Record Text File',
      operationId: 'search_type_point_text',
    },
  })
  .get('/repository/search/type/type_point_wsbb_ggp', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_point_wsbb_ggpQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_point_wsbb_ggp'],
      summary: "Search API for 'Global Geodynamics GGP Format' entry type",
      description: 'API to search for entries of type Global Geodynamics GGP Format',
      operationId: 'search_type_point_wsbb_ggp',
    },
  })
  .get('/repository/search/type/type_psd_monthly_climate_index', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_psd_monthly_climate_indexQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_psd_monthly_climate_index'],
      summary: "Search API for 'NOAA-ESRL-PSD Monthly Climate Index' entry type",
      description: 'API to search for entries of type NOAA-ESRL-PSD Monthly Climate Index',
      operationId: 'search_type_psd_monthly_climate_index',
    },
  })
  .get('/repository/search/type/type_quandl_series', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_quandl_seriesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_quandl_series'],
      summary: "Search API for 'QUANDL Series' entry type",
      description: 'API to search for entries of type QUANDL Series',
      operationId: 'search_type_quandl_series',
    },
  })
  .get('/repository/search/type/type_service_group', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_service_groupQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_service_group'],
      summary: "Search API for 'Service Group' entry type",
      description: 'API to search for entries of type Service Group',
      operationId: 'search_type_service_group',
    },
  })
  .get('/repository/search/type/type_service_link', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_service_linkQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_service_link'],
      summary: "Search API for 'Service Link' entry type",
      description: 'API to search for entries of type Service Link',
      operationId: 'search_type_service_link',
    },
  })
  .get('/repository/search/type/type_socrata_series', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_socrata_seriesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_socrata_series'],
      summary: "Search API for 'SOCRATA Series' entry type",
      description: 'API to search for entries of type SOCRATA Series',
      operationId: 'search_type_socrata_series',
    },
  })
  .get('/repository/search/type/type_sounding_cod', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_sounding_codQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_sounding_cod'],
      summary: "Search API for 'COD Sounding' entry type",
      description: 'API to search for entries of type COD Sounding',
      operationId: 'search_type_sounding_cod',
    },
  })
  .get('/repository/search/type/type_sounding_frd', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_sounding_frdQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_sounding_frd'],
      summary: "Search API for 'FRD Sounding' entry type",
      description: 'API to search for entries of type FRD Sounding',
      operationId: 'search_type_sounding_frd',
    },
  })
  .get('/repository/search/type/type_sounding_gsd', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_sounding_gsdQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_sounding_gsd'],
      summary: "Search API for 'GSD Sounding' entry type",
      description: 'API to search for entries of type GSD Sounding',
      operationId: 'search_type_sounding_gsd',
    },
  })
  .get('/repository/search/type/type_sounding_wyoming', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_sounding_wyomingQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_sounding_wyoming'],
      summary: "Search API for 'UW Sounding' entry type",
      description: 'API to search for entries of type UW Sounding',
      operationId: 'search_type_sounding_wyoming',
    },
  })
  .get('/repository/search/type/type_tmy', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_tmyQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_tmy'],
      summary: "Search API for 'NREL TMY Data' entry type",
      description: 'API to search for entries of type NREL TMY Data',
      operationId: 'search_type_tmy',
    },
  })
  .get('/repository/search/type/type_tweet', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_tweetQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_tweet'],
      summary: "Search API for 'Tweet' entry type",
      description: 'API to search for entries of type Tweet',
      operationId: 'search_type_tweet',
    },
  })
  .get('/repository/search/type/type_usgs_gauge', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_usgs_gaugeQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_usgs_gauge'],
      summary: "Search API for 'USGS Stream Gauge' entry type",
      description: 'API to search for entries of type USGS Stream Gauge',
      operationId: 'search_type_usgs_gauge',
    },
  })
  .get('/repository/search/type/type_virtual', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_virtualQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_virtual'],
      summary: "Search API for 'Virtual Group' entry type",
      description: 'API to search for entries of type Virtual Group',
      operationId: 'search_type_virtual',
    },
  })
  .get('/repository/search/type/type_wms_capabilities', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_wms_capabilitiesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_wms_capabilities'],
      summary: "Search API for 'WMS Capabilities' entry type",
      description: 'API to search for entries of type WMS Capabilities',
      operationId: 'search_type_wms_capabilities',
    },
  })
  .get('/repository/search/type/type_wms_layer', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_type_wms_layerQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/type_wms_layer'],
      summary: "Search API for 'WMS Layer' entry type",
      description: 'API to search for entries of type WMS Layer',
      operationId: 'search_type_wms_layer',
    },
  })
  .get('/repository/search/type/ufo_sightings', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_ufo_sightingsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/ufo_sightings'],
      summary: "Search API for 'Ufo Sightings' entry type",
      description: 'API to search for entries of type Ufo Sightings',
      operationId: 'search_ufo_sightings',
    },
  })
  .get('/repository/search/type/us_places', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_us_placesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/us_places'],
      summary: "Search API for 'US Places' entry type",
      description: 'API to search for entries of type US Places',
      operationId: 'search_us_places',
    },
  })
  .get('/repository/search/type/vote_yesno', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_vote_yesnoQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/vote_yesno'],
      summary: "Search API for 'Simple Yes-No Vote' entry type",
      description: 'API to search for entries of type Simple Yes-No Vote',
      operationId: 'search_vote_yesno',
    },
  })
  .get('/repository/search/type/weblog', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_weblogQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/weblog'],
      summary: "Search API for 'Weblog' entry type",
      description: 'API to search for entries of type Weblog',
      operationId: 'search_weblog',
    },
  })
  .get('/repository/search/type/wikipage', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoryModel.search_wikipageQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['type/wikipage'],
      summary: "Search API for 'Wiki Page' entry type",
      description: 'API to search for entries of type Wiki Page',
      operationId: 'search_wikipage',
    },
  })
