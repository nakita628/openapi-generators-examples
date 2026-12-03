import { Elysia } from 'elysia'
import { Bng2latlongModel } from './model'

export const bng2latlong = new Elysia().get('/bng2latlong/:easting/:northing', ({ params }) => { throw new Error('Not implemented') }, {
  params: Bng2latlongModel.getBng2latlongByEastingByNorthingParams,
  response: { 200: Bng2latlongModel.getBng2latlongByEastingByNorthingResponse200 },
  detail: {
    tags: [],
    summary: 'Returns latitude and longitude for the given easting and northing.',
    description:
      'Takes an OSGB36 easting and northing (British National Grid) and returns the geographically equivalent WGS84 latitude and longitude.\n#### A successful request returns the following fields:\n* status - this will be `ok`\n* easting - the easting provided in the request\n* northing - the northing provided in the request\n* latitude - the latitude of the converted coordinates\n* longitude - the longitude of the converted coordinates\n#### An unsuccessful request returns the following fields:\n* status - this will be `error`\n* error - an error message\n',
    operationId: 'getBng2latlongByEastingByNorthing',
  },
})
