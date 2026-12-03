import { Hono } from 'hono'
import {
  getSharedColorTransformationAttributesIdHandler,
  getSharedColorTransformationsIdHandler,
  getSharedColorTypesHandler,
  getSharedColorTypesTypeIdTypeIdHandler,
  getSharedColorTypesIdHandler,
  getSharedDashTypesHandler,
  getSharedDashTypesTypeIdTypeIdHandler,
  getSharedDashTypesIdHandler,
  getSharedEffectAttributesIdHandler,
  getSharedEffectTypesHandler,
  getSharedEffectTypesTypeIdTypeIdHandler,
  getSharedEffectTypesIdHandler,
  getSharedEffectsIdHandler,
  getSharedFillMapIdHandler,
  getSharedFillTypesHandler,
  getSharedFillTypesTypeIdTypeIdHandler,
  getSharedFillTypesIdHandler,
  getSharedGradientFillsIdHandler,
  getSharedGradientStopsIdHandler,
  getSharedImageFillsIdHandler,
  getSharedLineEndSizesHandler,
  getSharedLineEndSizesTypeIdTypeIdHandler,
  getSharedLineEndSizesIdHandler,
  getSharedLineEndTypesHandler,
  getSharedLineEndTypesTypeIdTypeIdHandler,
  getSharedLineEndTypesIdHandler,
  getSharedLinesIdHandler,
  getSharedParagraphIdHandler,
  getSharedSolidFillsIdHandler,
  getSharedTextIdHandler,
  getSharedTextContainerIdHandler,
} from '../routes'

export const sharedHandler = new Hono()
  .get(
    '/Shared/ColorTransformationAttributes/:id',
    getSharedColorTransformationAttributesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Shared/ColorTransformations/:id',
    getSharedColorTransformationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Shared/ColorTypes',
    getSharedColorTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Shared/ColorTypes/TypeId/:type_id',
    getSharedColorTypesTypeIdTypeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Shared/ColorTypes/:id',
    getSharedColorTypesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Shared/DashTypes',
    getSharedDashTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Shared/DashTypes/TypeId/:type_id',
    getSharedDashTypesTypeIdTypeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Shared/DashTypes/:id',
    getSharedDashTypesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Shared/EffectAttributes/:id',
    getSharedEffectAttributesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Shared/EffectTypes',
    getSharedEffectTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Shared/EffectTypes/TypeId/:type_id',
    getSharedEffectTypesTypeIdTypeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Shared/EffectTypes/:id',
    getSharedEffectTypesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Shared/Effects/:id',
    getSharedEffectsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Shared/FillMap/:id',
    getSharedFillMapIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Shared/FillTypes',
    getSharedFillTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Shared/FillTypes/TypeId/:type_id',
    getSharedFillTypesTypeIdTypeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Shared/FillTypes/:id',
    getSharedFillTypesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Shared/GradientFills/:id',
    getSharedGradientFillsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Shared/GradientStops/:id',
    getSharedGradientStopsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Shared/ImageFills/:id',
    getSharedImageFillsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Shared/LineEndSizes',
    getSharedLineEndSizesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Shared/LineEndSizes/TypeId/:type_id',
    getSharedLineEndSizesTypeIdTypeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Shared/LineEndSizes/:id',
    getSharedLineEndSizesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Shared/LineEndTypes',
    getSharedLineEndTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Shared/LineEndTypes/TypeId/:type_id',
    getSharedLineEndTypesTypeIdTypeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Shared/LineEndTypes/:id',
    getSharedLineEndTypesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Shared/Lines/:id',
    getSharedLinesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Shared/Paragraph/:id',
    getSharedParagraphIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Shared/SolidFills/:id',
    getSharedSolidFillsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Shared/Text/:id',
    getSharedTextIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Shared/TextContainer/:id',
    getSharedTextContainerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
