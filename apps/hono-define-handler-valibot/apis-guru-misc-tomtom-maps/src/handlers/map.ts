import { Hono } from 'hono'
import {
  getMapVersionNumberCopyrightsFormatHandler,
  getMapVersionNumberCopyrightsCaptionFormatHandler,
  getMapVersionNumberCopyrightsMinLonMinLatMaxLonMaxLatFormatHandler,
  getMapVersionNumberCopyrightsZoomXYFormatHandler,
  getMapVersionNumberStaticimageHandler,
  getMapVersionNumberTileLayerStyleZoomXYPbfHandler,
  getMapVersionNumberTileLayerStyleZoomXYFormatHandler,
  getMapVersionNumberWmsIndexHandler,
  getMapVersionNumberWmsIndexHandler2,
  getMapVersionNumberWmtsKeyWmtsVersionWMTSCapabilitiesXmlHandler,
} from '../routes'

export const mapHandler = new Hono()
  .get(
    '/map/:versionNumber/copyrights.:format',
    getMapVersionNumberCopyrightsFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/map/:versionNumber/copyrights/caption.:format',
    getMapVersionNumberCopyrightsCaptionFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/map/:versionNumber/copyrights/:minLon/:minLat/:maxLon/:maxLat.:format',
    getMapVersionNumberCopyrightsMinLonMinLatMaxLonMaxLatFormatHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/map/:versionNumber/copyrights/:zoom/:X/:Y.:format',
    getMapVersionNumberCopyrightsZoomXYFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/map/:versionNumber/staticimage',
    getMapVersionNumberStaticimageHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/map/:versionNumber/tile/:layer/:style/:zoom/:X/:Y.pbf',
    getMapVersionNumberTileLayerStyleZoomXYPbfHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/map/:versionNumber/tile/:layer/:style/:zoom/:X/:Y.:format',
    getMapVersionNumberTileLayerStyleZoomXYFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/map/:versionNumber/wms/',
    getMapVersionNumberWmsIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/map/:versionNumber/wms//',
    getMapVersionNumberWmsIndexHandler2(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/map/:versionNumber/wmts/:key/:wmtsVersion/WMTSCapabilities.xml',
    getMapVersionNumberWmtsKeyWmtsVersionWMTSCapabilitiesXmlHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
