import { Elysia } from 'elysia'
import {
  DetectionHardwareSchema,
  HTTPValidationErrorSchema,
  HardwareUnitSchema,
  HwaccelFamilySchema,
  HwaccelRecommendationSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { HardwareModel } from './model'

export const hardware = new Elysia()
  .model({
    DetectionHardware: DetectionHardwareSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    HardwareUnit: HardwareUnitSchema,
    HwaccelFamily: HwaccelFamilySchema,
    HwaccelRecommendation: HwaccelRecommendationSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/hardware/probe', ({ query }) => { throw new Error('Not implemented') }, {
    query: HardwareModel.probe_hardware_hardware_probe_getQuery,
    response: {
      200: HardwareModel.probe_hardware_hardware_probe_getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Hardware'],
      summary: 'Probe Hardware',
      description:
        '**Access:** Admin role required.\n\nGet the object detection hardware attached to this system.\n\nArgs:\n    refresh: Probe again instead of returning the cached result\n\nReturns:\n    Every kind of detection hardware that was found',
      operationId: 'probe_hardware_hardware_probe_get',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .get('/hardware/hwaccel', ({ query }) => { throw new Error('Not implemented') }, {
    query: HardwareModel.hwaccel_recommendation_hardware_hwaccel_getQuery,
    response: { 200: 'HwaccelRecommendation', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Hardware'],
      summary: 'Hwaccel Recommendation',
      description:
        "**Access:** Admin role required.\n\nGet the hardware decoding this system can do.\n\nArgs:\n    detector: Hardware key of the detection hardware in use, which biases\n        the recommendation toward that hardware's GPU\n    codecs: Comma separated codecs of the streams that will be decoded,\n        used to drop families that cannot decode one of them\n\nReturns:\n    The recommended family (empty when none fits) and every usable family",
      operationId: 'hwaccel_recommendation_hardware_hwaccel_get',
      security: [{ frigateAdminAuth: [] }],
    },
  })
