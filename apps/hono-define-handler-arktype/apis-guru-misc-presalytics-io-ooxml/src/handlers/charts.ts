import { Hono } from 'hono'
import {
  getChartsAxesIdHandler,
  getChartsAxisDataTypesHandler,
  getChartsAxisDataTypesTypeIdTypeIdHandler,
  getChartsAxisDataTypesIdHandler,
  getChartsChartDataIdHandler,
  getChartsChartUpdateIdHandler,
  putChartsChartUpdateIdHandler,
  getChartsChildObjectsIdHandler,
  getChartsColumnCollectionsIdHandler,
  getChartsColumnsIdHandler,
  getChartsDataPointsIdHandler,
  getChartsDetailsIdHandler,
  getChartsOpenOfficeXmlIdHandler,
  putChartsOpenOfficeXmlIdHandler,
  getChartsPlotTypeHandler,
  getChartsPlotTypeTypeIdTypeIdHandler,
  getChartsPlotTypeIdHandler,
  getChartsRowColHandler,
  getChartsRowColTypeIdTypeIdHandler,
  getChartsRowColIdHandler,
  getChartsRowCollectionsIdHandler,
  getChartsRowNameFormatTypesHandler,
  getChartsRowNameFormatTypesTypeIdTypeIdHandler,
  getChartsRowNameFormatTypesIdHandler,
  getChartsRowsIdHandler,
  getChartsSvgIdHandler,
  getChartsIdHandler,
} from '../routes'

export const chartsHandler = new Hono()
  .get(
    '/Charts/Axes/:id',
    getChartsAxesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Charts/AxisDataTypes',
    getChartsAxisDataTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Charts/AxisDataTypes/TypeId/:type_id',
    getChartsAxisDataTypesTypeIdTypeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Charts/AxisDataTypes/:id',
    getChartsAxisDataTypesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Charts/ChartData/:id',
    getChartsChartDataIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Charts/ChartUpdate/:id',
    getChartsChartUpdateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Charts/ChartUpdate/:id',
    putChartsChartUpdateIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Charts/ChildObjects/:id',
    getChartsChildObjectsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Charts/ColumnCollections/:id',
    getChartsColumnCollectionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Charts/Columns/:id',
    getChartsColumnsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Charts/DataPoints/:id',
    getChartsDataPointsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Charts/Details/:id',
    getChartsDetailsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Charts/OpenOfficeXml/:id',
    getChartsOpenOfficeXmlIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Charts/OpenOfficeXml/:id',
    putChartsOpenOfficeXmlIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Charts/PlotType',
    getChartsPlotTypeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Charts/PlotType/TypeId/:type_id',
    getChartsPlotTypeTypeIdTypeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Charts/PlotType/:id',
    getChartsPlotTypeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Charts/RowCol',
    getChartsRowColHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Charts/RowCol/TypeId/:type_id',
    getChartsRowColTypeIdTypeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Charts/RowCol/:id',
    getChartsRowColIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Charts/RowCollections/:id',
    getChartsRowCollectionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Charts/RowNameFormatTypes',
    getChartsRowNameFormatTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Charts/RowNameFormatTypes/TypeId/:type_id',
    getChartsRowNameFormatTypesTypeIdTypeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Charts/RowNameFormatTypes/:id',
    getChartsRowNameFormatTypesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Charts/Rows/:id',
    getChartsRowsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Charts/Svg/:id',
    getChartsSvgIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Charts/:id',
    getChartsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
