import { Hono } from 'hono'
import {
  getRepositoryEntryShowHandler,
  getRepositorySearchType2017BoulderElectionExpendituresHandler,
  getRepositorySearchTypeAnyHandler,
  getRepositorySearchTypeBeforeafterHandler,
  getRepositorySearchTypeBiblioHandler,
  getRepositorySearchTypeBioDicomHandler,
  getRepositorySearchTypeBioDicomTestHandler,
  getRepositorySearchTypeBioFastaHandler,
  getRepositorySearchTypeBioFastqHandler,
  getRepositorySearchTypeBioHmmerIndexHandler,
  getRepositorySearchTypeBioOmeTiffHandler,
  getRepositorySearchTypeBioOntologyAssayHandler,
  getRepositorySearchTypeBioOntologyCohortHandler,
  getRepositorySearchTypeBioOntologyPersonHandler,
  getRepositorySearchTypeBioOntologySampleHandler,
  getRepositorySearchTypeBioOntologySeriesHandler,
  getRepositorySearchTypeBioOntologyStudyHandler,
  getRepositorySearchTypeBioSamHandler,
  getRepositorySearchTypeBioSfPdbHandler,
  getRepositorySearchTypeBioSraHandler,
  getRepositorySearchTypeBioStockholmHandler,
  getRepositorySearchTypeBioTaxonomyHandler,
  getRepositorySearchTypeBlogentryHandler,
  getRepositorySearchTypeBolderRentalHousingHandler,
  getRepositorySearchTypeBookmarksHandler,
  getRepositorySearchTypeBostonCrimeHandler,
  getRepositorySearchTypeBoulder2017ElectionContributionsHandler,
  getRepositorySearchTypeBoulderCampaignContributionsHandler,
  getRepositorySearchTypeBoulderConsultingServicesHandler,
  getRepositorySearchTypeBoulderCountyVoterDetailsHandler,
  getRepositorySearchTypeBoulderCrimesHandler,
  getRepositorySearchTypeBoulderEmailsHandler,
  getRepositorySearchTypeBoulderEmployeeSalariesHandler,
  getRepositorySearchTypeCalendarHandler,
  getRepositorySearchTypeCampaignDonorsHandler,
  getRepositorySearchTypeCampaignExpendituresHandler,
  getRepositorySearchTypeCataloglinkHandler,
  getRepositorySearchTypeCdmGridHandler,
  getRepositorySearchTypeChatroomHandler,
  getRepositorySearchTypeColoradoWaterRightsHandler,
  getRepositorySearchTypeCommitteeDonationsHandler,
  getRepositorySearchTypeCommunityDatahubHandler,
  getRepositorySearchTypeCommunityResourceHandler,
  getRepositorySearchTypeConstructionPermitsHandler,
  getRepositorySearchTypeContactHandler,
  getRepositorySearchTypeDbCoIndicatorsHandler,
  getRepositorySearchTypeEarthSatelliteLandsatHandler,
  getRepositorySearchTypeFaqHandler,
  getRepositorySearchTypeFecPacsHandler,
  getRepositorySearchTypeFeccandidatesHandler,
  getRepositorySearchTypeFeedHandler,
  getRepositorySearchTypeFileHandler,
  getRepositorySearchTypeFitsDataHandler,
  getRepositorySearchTypeFtpHandler,
  getRepositorySearchTypeGadgetsCountdownHandler,
  getRepositorySearchTypeGadgetsStockHandler,
  getRepositorySearchTypeGadgetsWeatherHandler,
  getRepositorySearchTypeGazeteerCensusTractsHandler,
  getRepositorySearchTypeGazeteerCountiesHandler,
  getRepositorySearchTypeGeoGeojsonHandler,
  getRepositorySearchTypeGeoGeotiffHandler,
  getRepositorySearchTypeGeoGpxHandler,
  getRepositorySearchTypeGeoHdf5Handler,
  getRepositorySearchTypeGeoKmlHandler,
  getRepositorySearchTypeGeoShapefileHandler,
  getRepositorySearchTypeGeoShapefileFipsHandler,
  getRepositorySearchTypeGlossaryHandler,
  getRepositorySearchTypeGridaggregationHandler,
  getRepositorySearchTypeGroupHandler,
  getRepositorySearchTypeHipchatGroupHandler,
  getRepositorySearchTypeHomepageHandler,
  getRepositorySearchTypeIncidentHandler,
  getRepositorySearchTypeJeopardyHandler,
  getRepositorySearchTypeLatlonimageHandler,
  getRepositorySearchTypeLidarCollectionHandler,
  getRepositorySearchTypeLidarLasHandler,
  getRepositorySearchTypeLidarLvisHandler,
  getRepositorySearchTypeLinkHandler,
  getRepositorySearchTypeLocalfilesHandler,
  getRepositorySearchTypeLocationsHandler,
  getRepositorySearchTypeMapGooglemapHandler,
  getRepositorySearchTypeMediaAudiofileHandler,
  getRepositorySearchTypeMediaImageloopHandler,
  getRepositorySearchTypeMediaPhotoalbumHandler,
  getRepositorySearchTypeMediaVideoChannelHandler,
  getRepositorySearchTypeMediaVideoQuicktimeHandler,
  getRepositorySearchTypeMediaYoutubevideoHandler,
  getRepositorySearchTypeNotesHandler,
  getRepositorySearchTypeNotesJsonfileHandler,
  getRepositorySearchTypeNotesNoteHandler,
  getRepositorySearchTypeNotesNotebookHandler,
  getRepositorySearchTypeNwsfeedHandler,
  getRepositorySearchTypeOpendaplinkHandler,
  getRepositorySearchTypeOwlClassHandler,
  getRepositorySearchTypeOwlOntologyHandler,
  getRepositorySearchTypePasteitentryHandler,
  getRepositorySearchTypePointTextHandler,
  getRepositorySearchTypePoliceStopDataHandler,
  getRepositorySearchTypePollHandler,
  getRepositorySearchTypeProjectCampaignHandler,
  getRepositorySearchTypeProjectCasestudyHandler,
  getRepositorySearchTypeProjectContributionHandler,
  getRepositorySearchTypeProjectDataformatHandler,
  getRepositorySearchTypeProjectDatasetHandler,
  getRepositorySearchTypeProjectDeploymentHandler,
  getRepositorySearchTypeProjectExperimentHandler,
  getRepositorySearchTypeProjectFieldnoteHandler,
  getRepositorySearchTypeProjectGpsControlpointsHandler,
  getRepositorySearchTypeProjectGpsRawHandler,
  getRepositorySearchTypeProjectGpsRinexHandler,
  getRepositorySearchTypeProjectInstrumentHandler,
  getRepositorySearchTypeProjectLearningResourceHandler,
  getRepositorySearchTypeProjectMeetingHandler,
  getRepositorySearchTypeProjectOrganizationHandler,
  getRepositorySearchTypeProjectProgramHandler,
  getRepositorySearchTypeProjectProjectHandler,
  getRepositorySearchTypeProjectServiceHandler,
  getRepositorySearchTypeProjectSiteHandler,
  getRepositorySearchTypeProjectSoftwarepackageHandler,
  getRepositorySearchTypeProjectStandardNameHandler,
  getRepositorySearchTypeProjectSurveylocationHandler,
  getRepositorySearchTypeProjectTermHandler,
  getRepositorySearchTypeProjectVisitHandler,
  getRepositorySearchTypeProjectVocabularyHandler,
  getRepositorySearchTypePropertySalesHandler,
  getRepositorySearchTypePropertydbHandler,
  getRepositorySearchTypePythonNotebookHandler,
  getRepositorySearchTypeSlackTeamHandler,
  getRepositorySearchTypeStatusboardHandler,
  getRepositorySearchTypeSunrisesunsetHandler,
  getRepositorySearchTypeTasksHandler,
  getRepositorySearchTypeTmdbmoviesHandler,
  getRepositorySearchTypeTodoHandler,
  getRepositorySearchTypeTripEventHandler,
  getRepositorySearchTypeTripFlightHandler,
  getRepositorySearchTypeTripHotelHandler,
  getRepositorySearchTypeTripReportHandler,
  getRepositorySearchTypeTripTripHandler,
  getRepositorySearchTypeTypeAwcMetarHandler,
  getRepositorySearchTypeTypeBizStockseriesHandler,
  getRepositorySearchTypeTypeBlsSeriesHandler,
  getRepositorySearchTypeTypeBlsSurveyHandler,
  getRepositorySearchTypeTypeCensusAcsHandler,
  getRepositorySearchTypeTypeDaymetHandler,
  getRepositorySearchTypeTypeDbTableHandler,
  getRepositorySearchTypeTypeDocumentCsvHandler,
  getRepositorySearchTypeTypeDocumentDocHandler,
  getRepositorySearchTypeTypeDocumentHtmlHandler,
  getRepositorySearchTypeTypeDocumentPdfHandler,
  getRepositorySearchTypeTypeDocumentPptHandler,
  getRepositorySearchTypeTypeDocumentXlsHandler,
  getRepositorySearchTypeTypeDrilsdownCasestudyHandler,
  getRepositorySearchTypeTypeEdgarFilingHandler,
  getRepositorySearchTypeTypeEiaCategoryHandler,
  getRepositorySearchTypeTypeEiaSeriesHandler,
  getRepositorySearchTypeTypeEsriFeatureserverHandler,
  getRepositorySearchTypeTypeEsriGeometryserverHandler,
  getRepositorySearchTypeTypeEsriGpserverHandler,
  getRepositorySearchTypeTypeEsriImageserverHandler,
  getRepositorySearchTypeTypeEsriLayerHandler,
  getRepositorySearchTypeTypeEsriMapserverHandler,
  getRepositorySearchTypeTypeEsriRestfolderHandler,
  getRepositorySearchTypeTypeEsriRestserverHandler,
  getRepositorySearchTypeTypeEsriRestserviceHandler,
  getRepositorySearchTypeTypeExtremesHandler,
  getRepositorySearchTypeTypeFredCategoryHandler,
  getRepositorySearchTypeTypeFredSeriesHandler,
  getRepositorySearchTypeTypeGtfsAgencyHandler,
  getRepositorySearchTypeTypeGtfsRouteHandler,
  getRepositorySearchTypeTypeGtfsRoutesHandler,
  getRepositorySearchTypeTypeGtfsStopHandler,
  getRepositorySearchTypeTypeGtfsStopsHandler,
  getRepositorySearchTypeTypeGtfsTripHandler,
  getRepositorySearchTypeTypeHazarddataHandler,
  getRepositorySearchTypeTypeHydroColoradoHandler,
  getRepositorySearchTypeTypeIdvBundleHandler,
  getRepositorySearchTypeTypeImageHandler,
  getRepositorySearchTypeTypeImageAirportHandler,
  getRepositorySearchTypeTypeImageWebcamHandler,
  getRepositorySearchTypeTypeMbHandler,
  getRepositorySearchTypeTypeMbCollectionHandler,
  getRepositorySearchTypeTypeMbPointBasicHandler,
  getRepositorySearchTypeTypeMetametaDictionaryHandler,
  getRepositorySearchTypeTypeMetametaFieldHandler,
  getRepositorySearchTypeTypeNasaamesHandler,
  getRepositorySearchTypeTypeNcssHandler,
  getRepositorySearchTypeTypeNitfHandler,
  getRepositorySearchTypeTypePointAmerifluxLevel2Handler,
  getRepositorySearchTypeTypePointAmrcFinalHandler,
  getRepositorySearchTypeTypePointAmrcFreewaveHandler,
  getRepositorySearchTypeTypePointCzoHandler,
  getRepositorySearchTypeTypePointGcnetHandler,
  getRepositorySearchTypeTypePointGeomagIaga2002Handler,
  getRepositorySearchTypeTypePointHydroWatermlHandler,
  getRepositorySearchTypeTypePointIcebridgeAtmIcessnHandler,
  getRepositorySearchTypeTypePointIcebridgeAtmQfitHandler,
  getRepositorySearchTypeTypePointIcebridgeMccordsIrmcr2Handler,
  getRepositorySearchTypeTypePointIcebridgeMccordsIrmcr3Handler,
  getRepositorySearchTypeTypePointIcebridgeParisHandler,
  getRepositorySearchTypeTypePointIdvHandler,
  getRepositorySearchTypeTypePointInlineHandler,
  getRepositorySearchTypeTypePointNcdcClimateHandler,
  getRepositorySearchTypeTypePointNetcdfHandler,
  getRepositorySearchTypeTypePointNoaaCarbonHandler,
  getRepositorySearchTypeTypePointNoaaFlaskEventHandler,
  getRepositorySearchTypeTypePointNoaaFlaskMonthHandler,
  getRepositorySearchTypeTypePointNoaaMadisHandler,
  getRepositorySearchTypeTypePointNoaaTowerHandler,
  getRepositorySearchTypeTypePointOceanCnvHandler,
  getRepositorySearchTypeTypePointOceanCsvSadoTTSHandler,
  getRepositorySearchTypeTypePointOceanCsvSadoMeteoHandler,
  getRepositorySearchTypeTypePointOceanCsvSadoPositionHandler,
  getRepositorySearchTypeTypePointOceanNetcdfGliderHandler,
  getRepositorySearchTypeTypePointOceanNetcdfTrackHandler,
  getRepositorySearchTypeTypePointOceanOoiDmgxHandler,
  getRepositorySearchTypeTypePointOpenaqHandler,
  getRepositorySearchTypeTypePointPboPositionTimeSeriesHandler,
  getRepositorySearchTypeTypePointSimpleRecordsHandler,
  getRepositorySearchTypeTypePointSnotelHandler,
  getRepositorySearchTypeTypePointTextHandler,
  getRepositorySearchTypeTypePointWsbbGgpHandler,
  getRepositorySearchTypeTypePsdMonthlyClimateIndexHandler,
  getRepositorySearchTypeTypeQuandlSeriesHandler,
  getRepositorySearchTypeTypeServiceGroupHandler,
  getRepositorySearchTypeTypeServiceLinkHandler,
  getRepositorySearchTypeTypeSocrataSeriesHandler,
  getRepositorySearchTypeTypeSoundingCodHandler,
  getRepositorySearchTypeTypeSoundingFrdHandler,
  getRepositorySearchTypeTypeSoundingGsdHandler,
  getRepositorySearchTypeTypeSoundingWyomingHandler,
  getRepositorySearchTypeTypeTmyHandler,
  getRepositorySearchTypeTypeTweetHandler,
  getRepositorySearchTypeTypeUsgsGaugeHandler,
  getRepositorySearchTypeTypeVirtualHandler,
  getRepositorySearchTypeTypeWmsCapabilitiesHandler,
  getRepositorySearchTypeTypeWmsLayerHandler,
  getRepositorySearchTypeUfoSightingsHandler,
  getRepositorySearchTypeUsPlacesHandler,
  getRepositorySearchTypeVoteYesnoHandler,
  getRepositorySearchTypeWeblogHandler,
  getRepositorySearchTypeWikipageHandler,
} from '../routes'

export const repositoryHandler = new Hono()
  .get(
    '/repository/entry/show',
    getRepositoryEntryShowHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/2017_boulder_election_expenditures',
    getRepositorySearchType2017BoulderElectionExpendituresHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/any',
    getRepositorySearchTypeAnyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/beforeafter',
    getRepositorySearchTypeBeforeafterHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/biblio',
    getRepositorySearchTypeBiblioHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/bio_dicom',
    getRepositorySearchTypeBioDicomHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/bio_dicom_test',
    getRepositorySearchTypeBioDicomTestHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/bio_fasta',
    getRepositorySearchTypeBioFastaHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/bio_fastq',
    getRepositorySearchTypeBioFastqHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/bio_hmmer_index',
    getRepositorySearchTypeBioHmmerIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/bio_ome_tiff',
    getRepositorySearchTypeBioOmeTiffHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/bio_ontology_assay',
    getRepositorySearchTypeBioOntologyAssayHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/bio_ontology_cohort',
    getRepositorySearchTypeBioOntologyCohortHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/bio_ontology_person',
    getRepositorySearchTypeBioOntologyPersonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/bio_ontology_sample',
    getRepositorySearchTypeBioOntologySampleHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/bio_ontology_series',
    getRepositorySearchTypeBioOntologySeriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/bio_ontology_study',
    getRepositorySearchTypeBioOntologyStudyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/bio_sam',
    getRepositorySearchTypeBioSamHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/bio_sf_pdb',
    getRepositorySearchTypeBioSfPdbHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/bio_sra',
    getRepositorySearchTypeBioSraHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/bio_stockholm',
    getRepositorySearchTypeBioStockholmHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/bio_taxonomy',
    getRepositorySearchTypeBioTaxonomyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/blogentry',
    getRepositorySearchTypeBlogentryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/bolder_rental_housing',
    getRepositorySearchTypeBolderRentalHousingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/bookmarks',
    getRepositorySearchTypeBookmarksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/boston_crime',
    getRepositorySearchTypeBostonCrimeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/boulder_2017_election_contributions',
    getRepositorySearchTypeBoulder2017ElectionContributionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/boulder_campaign_contributions',
    getRepositorySearchTypeBoulderCampaignContributionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/boulder_consulting_services',
    getRepositorySearchTypeBoulderConsultingServicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/boulder_county_voter_details',
    getRepositorySearchTypeBoulderCountyVoterDetailsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/boulder_crimes',
    getRepositorySearchTypeBoulderCrimesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/boulder_emails',
    getRepositorySearchTypeBoulderEmailsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/boulder_employee_salaries',
    getRepositorySearchTypeBoulderEmployeeSalariesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/calendar',
    getRepositorySearchTypeCalendarHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/campaign_donors',
    getRepositorySearchTypeCampaignDonorsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/campaign_expenditures',
    getRepositorySearchTypeCampaignExpendituresHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/cataloglink',
    getRepositorySearchTypeCataloglinkHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/cdm_grid',
    getRepositorySearchTypeCdmGridHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/chatroom',
    getRepositorySearchTypeChatroomHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/colorado_water_rights',
    getRepositorySearchTypeColoradoWaterRightsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/committee_donations',
    getRepositorySearchTypeCommitteeDonationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/community_datahub',
    getRepositorySearchTypeCommunityDatahubHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/community_resource',
    getRepositorySearchTypeCommunityResourceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/construction_permits',
    getRepositorySearchTypeConstructionPermitsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/contact',
    getRepositorySearchTypeContactHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/db_co_indicators',
    getRepositorySearchTypeDbCoIndicatorsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/earth_satellite_landsat',
    getRepositorySearchTypeEarthSatelliteLandsatHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/faq',
    getRepositorySearchTypeFaqHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/fec_pacs',
    getRepositorySearchTypeFecPacsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/feccandidates',
    getRepositorySearchTypeFeccandidatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/feed',
    getRepositorySearchTypeFeedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/file',
    getRepositorySearchTypeFileHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/fits_data',
    getRepositorySearchTypeFitsDataHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/ftp',
    getRepositorySearchTypeFtpHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/gadgets_countdown',
    getRepositorySearchTypeGadgetsCountdownHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/gadgets_stock',
    getRepositorySearchTypeGadgetsStockHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/gadgets_weather',
    getRepositorySearchTypeGadgetsWeatherHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/gazeteer_census_tracts',
    getRepositorySearchTypeGazeteerCensusTractsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/gazeteer_counties',
    getRepositorySearchTypeGazeteerCountiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/geo_geojson',
    getRepositorySearchTypeGeoGeojsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/geo_geotiff',
    getRepositorySearchTypeGeoGeotiffHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/geo_gpx',
    getRepositorySearchTypeGeoGpxHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/geo_hdf5',
    getRepositorySearchTypeGeoHdf5Handler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/geo_kml',
    getRepositorySearchTypeGeoKmlHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/geo_shapefile',
    getRepositorySearchTypeGeoShapefileHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/geo_shapefile_fips',
    getRepositorySearchTypeGeoShapefileFipsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/glossary',
    getRepositorySearchTypeGlossaryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/gridaggregation',
    getRepositorySearchTypeGridaggregationHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/group',
    getRepositorySearchTypeGroupHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/hipchat_group',
    getRepositorySearchTypeHipchatGroupHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/homepage',
    getRepositorySearchTypeHomepageHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/incident',
    getRepositorySearchTypeIncidentHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/jeopardy',
    getRepositorySearchTypeJeopardyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/latlonimage',
    getRepositorySearchTypeLatlonimageHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/lidar_collection',
    getRepositorySearchTypeLidarCollectionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/lidar_las',
    getRepositorySearchTypeLidarLasHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/lidar_lvis',
    getRepositorySearchTypeLidarLvisHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/link',
    getRepositorySearchTypeLinkHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/localfiles',
    getRepositorySearchTypeLocalfilesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/locations',
    getRepositorySearchTypeLocationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/map_googlemap',
    getRepositorySearchTypeMapGooglemapHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/media_audiofile',
    getRepositorySearchTypeMediaAudiofileHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/media_imageloop',
    getRepositorySearchTypeMediaImageloopHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/media_photoalbum',
    getRepositorySearchTypeMediaPhotoalbumHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/media_video_channel',
    getRepositorySearchTypeMediaVideoChannelHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/media_video_quicktime',
    getRepositorySearchTypeMediaVideoQuicktimeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/media_youtubevideo',
    getRepositorySearchTypeMediaYoutubevideoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/notes',
    getRepositorySearchTypeNotesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/notes_jsonfile',
    getRepositorySearchTypeNotesJsonfileHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/notes_note',
    getRepositorySearchTypeNotesNoteHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/notes_notebook',
    getRepositorySearchTypeNotesNotebookHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/nwsfeed',
    getRepositorySearchTypeNwsfeedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/opendaplink',
    getRepositorySearchTypeOpendaplinkHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/owl.class',
    getRepositorySearchTypeOwlClassHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/owl.ontology',
    getRepositorySearchTypeOwlOntologyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/pasteitentry',
    getRepositorySearchTypePasteitentryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/point_text',
    getRepositorySearchTypePointTextHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/police_stop_data',
    getRepositorySearchTypePoliceStopDataHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/poll',
    getRepositorySearchTypePollHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/project_campaign',
    getRepositorySearchTypeProjectCampaignHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/project_casestudy',
    getRepositorySearchTypeProjectCasestudyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/project_contribution',
    getRepositorySearchTypeProjectContributionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/project_dataformat',
    getRepositorySearchTypeProjectDataformatHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/project_dataset',
    getRepositorySearchTypeProjectDatasetHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/project_deployment',
    getRepositorySearchTypeProjectDeploymentHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/project_experiment',
    getRepositorySearchTypeProjectExperimentHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/project_fieldnote',
    getRepositorySearchTypeProjectFieldnoteHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/project_gps_controlpoints',
    getRepositorySearchTypeProjectGpsControlpointsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/project_gps_raw',
    getRepositorySearchTypeProjectGpsRawHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/project_gps_rinex',
    getRepositorySearchTypeProjectGpsRinexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/project_instrument',
    getRepositorySearchTypeProjectInstrumentHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/project_learning_resource',
    getRepositorySearchTypeProjectLearningResourceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/project_meeting',
    getRepositorySearchTypeProjectMeetingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/project_organization',
    getRepositorySearchTypeProjectOrganizationHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/project_program',
    getRepositorySearchTypeProjectProgramHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/project_project',
    getRepositorySearchTypeProjectProjectHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/project_service',
    getRepositorySearchTypeProjectServiceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/project_site',
    getRepositorySearchTypeProjectSiteHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/project_softwarepackage',
    getRepositorySearchTypeProjectSoftwarepackageHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/project_standard_name',
    getRepositorySearchTypeProjectStandardNameHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/project_surveylocation',
    getRepositorySearchTypeProjectSurveylocationHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/project_term',
    getRepositorySearchTypeProjectTermHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/project_visit',
    getRepositorySearchTypeProjectVisitHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/project_vocabulary',
    getRepositorySearchTypeProjectVocabularyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/property_sales',
    getRepositorySearchTypePropertySalesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/propertydb',
    getRepositorySearchTypePropertydbHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/python_notebook',
    getRepositorySearchTypePythonNotebookHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/slack_team',
    getRepositorySearchTypeSlackTeamHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/statusboard',
    getRepositorySearchTypeStatusboardHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/sunrisesunset',
    getRepositorySearchTypeSunrisesunsetHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/tasks',
    getRepositorySearchTypeTasksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/tmdbmovies',
    getRepositorySearchTypeTmdbmoviesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/todo',
    getRepositorySearchTypeTodoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/trip_event',
    getRepositorySearchTypeTripEventHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/trip_flight',
    getRepositorySearchTypeTripFlightHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/trip_hotel',
    getRepositorySearchTypeTripHotelHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/trip_report',
    getRepositorySearchTypeTripReportHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/trip_trip',
    getRepositorySearchTypeTripTripHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_awc_metar',
    getRepositorySearchTypeTypeAwcMetarHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_biz_stockseries',
    getRepositorySearchTypeTypeBizStockseriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_bls_series',
    getRepositorySearchTypeTypeBlsSeriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_bls_survey',
    getRepositorySearchTypeTypeBlsSurveyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_census_acs',
    getRepositorySearchTypeTypeCensusAcsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_daymet',
    getRepositorySearchTypeTypeDaymetHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_db_table',
    getRepositorySearchTypeTypeDbTableHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_document_csv',
    getRepositorySearchTypeTypeDocumentCsvHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_document_doc',
    getRepositorySearchTypeTypeDocumentDocHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_document_html',
    getRepositorySearchTypeTypeDocumentHtmlHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_document_pdf',
    getRepositorySearchTypeTypeDocumentPdfHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_document_ppt',
    getRepositorySearchTypeTypeDocumentPptHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_document_xls',
    getRepositorySearchTypeTypeDocumentXlsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_drilsdown_casestudy',
    getRepositorySearchTypeTypeDrilsdownCasestudyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_edgar_filing',
    getRepositorySearchTypeTypeEdgarFilingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_eia_category',
    getRepositorySearchTypeTypeEiaCategoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_eia_series',
    getRepositorySearchTypeTypeEiaSeriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_esri_featureserver',
    getRepositorySearchTypeTypeEsriFeatureserverHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_esri_geometryserver',
    getRepositorySearchTypeTypeEsriGeometryserverHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_esri_gpserver',
    getRepositorySearchTypeTypeEsriGpserverHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_esri_imageserver',
    getRepositorySearchTypeTypeEsriImageserverHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_esri_layer',
    getRepositorySearchTypeTypeEsriLayerHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_esri_mapserver',
    getRepositorySearchTypeTypeEsriMapserverHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_esri_restfolder',
    getRepositorySearchTypeTypeEsriRestfolderHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_esri_restserver',
    getRepositorySearchTypeTypeEsriRestserverHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_esri_restservice',
    getRepositorySearchTypeTypeEsriRestserviceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_extremes',
    getRepositorySearchTypeTypeExtremesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_fred_category',
    getRepositorySearchTypeTypeFredCategoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_fred_series',
    getRepositorySearchTypeTypeFredSeriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_gtfs_agency',
    getRepositorySearchTypeTypeGtfsAgencyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_gtfs_route',
    getRepositorySearchTypeTypeGtfsRouteHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_gtfs_routes',
    getRepositorySearchTypeTypeGtfsRoutesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_gtfs_stop',
    getRepositorySearchTypeTypeGtfsStopHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_gtfs_stops',
    getRepositorySearchTypeTypeGtfsStopsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_gtfs_trip',
    getRepositorySearchTypeTypeGtfsTripHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_hazarddata',
    getRepositorySearchTypeTypeHazarddataHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_hydro_colorado',
    getRepositorySearchTypeTypeHydroColoradoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_idv_bundle',
    getRepositorySearchTypeTypeIdvBundleHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_image',
    getRepositorySearchTypeTypeImageHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_image_airport',
    getRepositorySearchTypeTypeImageAirportHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_image_webcam',
    getRepositorySearchTypeTypeImageWebcamHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_mb',
    getRepositorySearchTypeTypeMbHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_mb_collection',
    getRepositorySearchTypeTypeMbCollectionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_mb_point_basic',
    getRepositorySearchTypeTypeMbPointBasicHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_metameta_dictionary',
    getRepositorySearchTypeTypeMetametaDictionaryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_metameta_field',
    getRepositorySearchTypeTypeMetametaFieldHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_nasaames',
    getRepositorySearchTypeTypeNasaamesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_ncss',
    getRepositorySearchTypeTypeNcssHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_nitf',
    getRepositorySearchTypeTypeNitfHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_point_ameriflux_level2',
    getRepositorySearchTypeTypePointAmerifluxLevel2Handler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_point_amrc_final',
    getRepositorySearchTypeTypePointAmrcFinalHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_point_amrc_freewave',
    getRepositorySearchTypeTypePointAmrcFreewaveHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_point_czo',
    getRepositorySearchTypeTypePointCzoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_point_gcnet',
    getRepositorySearchTypeTypePointGcnetHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_point_geomag_iaga2002',
    getRepositorySearchTypeTypePointGeomagIaga2002Handler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_point_hydro_waterml',
    getRepositorySearchTypeTypePointHydroWatermlHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_point_icebridge_atm_icessn',
    getRepositorySearchTypeTypePointIcebridgeAtmIcessnHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_point_icebridge_atm_qfit',
    getRepositorySearchTypeTypePointIcebridgeAtmQfitHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_point_icebridge_mccords_irmcr2',
    getRepositorySearchTypeTypePointIcebridgeMccordsIrmcr2Handler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_point_icebridge_mccords_irmcr3',
    getRepositorySearchTypeTypePointIcebridgeMccordsIrmcr3Handler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_point_icebridge_paris',
    getRepositorySearchTypeTypePointIcebridgeParisHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_point_idv',
    getRepositorySearchTypeTypePointIdvHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_point_inline',
    getRepositorySearchTypeTypePointInlineHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_point_ncdc_climate',
    getRepositorySearchTypeTypePointNcdcClimateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_point_netcdf',
    getRepositorySearchTypeTypePointNetcdfHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_point_noaa_carbon',
    getRepositorySearchTypeTypePointNoaaCarbonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_point_noaa_flask_event',
    getRepositorySearchTypeTypePointNoaaFlaskEventHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_point_noaa_flask_month',
    getRepositorySearchTypeTypePointNoaaFlaskMonthHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_point_noaa_madis',
    getRepositorySearchTypeTypePointNoaaMadisHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_point_noaa_tower',
    getRepositorySearchTypeTypePointNoaaTowerHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_point_ocean_cnv',
    getRepositorySearchTypeTypePointOceanCnvHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_point_ocean_csv_sado_TTS',
    getRepositorySearchTypeTypePointOceanCsvSadoTTSHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_point_ocean_csv_sado_meteo',
    getRepositorySearchTypeTypePointOceanCsvSadoMeteoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_point_ocean_csv_sado_position',
    getRepositorySearchTypeTypePointOceanCsvSadoPositionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_point_ocean_netcdf_glider',
    getRepositorySearchTypeTypePointOceanNetcdfGliderHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_point_ocean_netcdf_track',
    getRepositorySearchTypeTypePointOceanNetcdfTrackHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_point_ocean_ooi_dmgx',
    getRepositorySearchTypeTypePointOceanOoiDmgxHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_point_openaq',
    getRepositorySearchTypeTypePointOpenaqHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_point_pbo_position_time_series',
    getRepositorySearchTypeTypePointPboPositionTimeSeriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_point_simple_records',
    getRepositorySearchTypeTypePointSimpleRecordsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_point_snotel',
    getRepositorySearchTypeTypePointSnotelHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_point_text',
    getRepositorySearchTypeTypePointTextHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_point_wsbb_ggp',
    getRepositorySearchTypeTypePointWsbbGgpHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_psd_monthly_climate_index',
    getRepositorySearchTypeTypePsdMonthlyClimateIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_quandl_series',
    getRepositorySearchTypeTypeQuandlSeriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_service_group',
    getRepositorySearchTypeTypeServiceGroupHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_service_link',
    getRepositorySearchTypeTypeServiceLinkHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_socrata_series',
    getRepositorySearchTypeTypeSocrataSeriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_sounding_cod',
    getRepositorySearchTypeTypeSoundingCodHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_sounding_frd',
    getRepositorySearchTypeTypeSoundingFrdHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_sounding_gsd',
    getRepositorySearchTypeTypeSoundingGsdHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_sounding_wyoming',
    getRepositorySearchTypeTypeSoundingWyomingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_tmy',
    getRepositorySearchTypeTypeTmyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_tweet',
    getRepositorySearchTypeTypeTweetHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_usgs_gauge',
    getRepositorySearchTypeTypeUsgsGaugeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_virtual',
    getRepositorySearchTypeTypeVirtualHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_wms_capabilities',
    getRepositorySearchTypeTypeWmsCapabilitiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/type_wms_layer',
    getRepositorySearchTypeTypeWmsLayerHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/ufo_sightings',
    getRepositorySearchTypeUfoSightingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/us_places',
    getRepositorySearchTypeUsPlacesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/vote_yesno',
    getRepositorySearchTypeVoteYesnoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/weblog',
    getRepositorySearchTypeWeblogHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repository/search/type/wikipage',
    getRepositorySearchTypeWikipageHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
