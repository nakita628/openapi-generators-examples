import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CalculateReachableRangePostDataParametersSchema,
  CalculateRoutePostDataParametersSchema,
} from '../components'

export const routingHandler = new Hono()
  .get(
    '/routing/:versionNumber/calculateReachableRange/:origin/:contentType',
    sValidator(
      'param',
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(1),
        ),
        origin: z.string(),
        contentType: z.enum(['xml', 'json', 'jsonp']).default('xml'),
      }),
    ),
    sValidator(
      'query',
      z.object({
        fuelBudgetInLiters: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().min(0),
          )
          .exactOptional(),
        energyBudgetInkWh: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().min(0),
          )
          .exactOptional(),
        timeBudgetInSec: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().min(0),
          )
          .exactOptional(),
        callback: z.string().default('callback').exactOptional(),
        report: z.literal('effectiveSettings').exactOptional(),
        departAt: z.string().default('now').exactOptional(),
        arriveAt: z.string().exactOptional(),
        routeType: z
          .enum(['fastest', 'shortest', 'eco', 'thrilling'])
          .default('fastest')
          .exactOptional(),
        traffic: z.stringbool().default(true).exactOptional(),
        avoid: z.string().exactOptional(),
        travelMode: z
          .enum(['car', 'truck', 'taxi', 'bus', 'van', 'motorcycle', 'bicycle', 'pedestrian'])
          .default('car')
          .exactOptional(),
        hilliness: z.enum(['low', 'normal', 'high']).default('normal').exactOptional(),
        windingness: z.enum(['low', 'normal', 'high']).default('normal').exactOptional(),
        vehicleMaxSpeed: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        vehicleWeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        vehicleAxleWeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        vehicleLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .default(0)
          .exactOptional(),
        vehicleWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .default(0)
          .exactOptional(),
        vehicleHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .default(0)
          .exactOptional(),
        vehicleCommercial: z.stringbool().default(false).exactOptional(),
        vehicleLoadType: z.string().exactOptional(),
        constantSpeedConsumptionInLitersPerHundredkm: z
          .string()
          .regex(/^((\d+\.?\d*,\d+\.?\d*):?)+$/)
          .exactOptional(),
        currentFuelInLiters: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        auxiliaryPowerInLitersPerHour: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        fuelEnergyDensityInMJoulesPerLiter: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        accelerationEfficiency: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        decelerationEfficiency: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        uphillEfficiency: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        downhillEfficiency: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        vehicleEngineType: z.enum(['combustion', 'electric']).default('combustion').exactOptional(),
        constantSpeedConsumptionInkWhPerHundredkm: z
          .string()
          .regex(/^((\d+\.?\d*,\d+\.?\d*):?)+$/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/routing/:versionNumber/calculateReachableRange/:origin/:contentType',
    sValidator(
      'param',
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(1),
        ),
        origin: z.string(),
        contentType: z.enum(['xml', 'json', 'jsonp']).default('xml'),
      }),
    ),
    sValidator(
      'query',
      z.object({
        fuelBudgetInLiters: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().min(0),
          )
          .exactOptional(),
        energyBudgetInkWh: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().min(0),
          )
          .exactOptional(),
        timeBudgetInSec: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().min(0),
          )
          .exactOptional(),
        callback: z.string().default('callback').exactOptional(),
        report: z.literal('effectiveSettings').exactOptional(),
        departAt: z.string().default('now').exactOptional(),
        arriveAt: z.string().exactOptional(),
        routeType: z
          .enum(['fastest', 'shortest', 'eco', 'thrilling'])
          .default('fastest')
          .exactOptional(),
        traffic: z.stringbool().default(true).exactOptional(),
        avoid: z.string().exactOptional(),
        travelMode: z
          .enum(['car', 'truck', 'taxi', 'bus', 'van', 'motorcycle', 'bicycle', 'pedestrian'])
          .default('car')
          .exactOptional(),
        hilliness: z.enum(['low', 'normal', 'high']).default('normal').exactOptional(),
        windingness: z.enum(['low', 'normal', 'high']).default('normal').exactOptional(),
        vehicleMaxSpeed: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        vehicleWeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        vehicleAxleWeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        vehicleLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .default(0)
          .exactOptional(),
        vehicleWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .default(0)
          .exactOptional(),
        vehicleHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .default(0)
          .exactOptional(),
        vehicleCommercial: z.stringbool().default(false).exactOptional(),
        vehicleLoadType: z.string().exactOptional(),
        constantSpeedConsumptionInLitersPerHundredkm: z
          .string()
          .regex(/^((\d+\.?\d*,\d+\.?\d*):?)+$/)
          .exactOptional(),
        currentFuelInLiters: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        auxiliaryPowerInLitersPerHour: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        fuelEnergyDensityInMJoulesPerLiter: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        accelerationEfficiency: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        decelerationEfficiency: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        uphillEfficiency: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        downhillEfficiency: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        vehicleEngineType: z.enum(['combustion', 'electric']).default('combustion').exactOptional(),
        constantSpeedConsumptionInkWhPerHundredkm: z
          .string()
          .regex(/^((\d+\.?\d*,\d+\.?\d*):?)+$/)
          .exactOptional(),
      }),
    ),
    sValidator('json', CalculateReachableRangePostDataParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/routing/:versionNumber/calculateRoute/:locations/:contentType',
    sValidator(
      'param',
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(1),
        ),
        locations: z.string(),
        contentType: z.enum(['xml', 'json', 'jsonp']).default('xml'),
      }),
    ),
    sValidator(
      'query',
      z.object({
        maxAlternatives: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(5),
          )
          .default(0)
          .exactOptional(),
        alternativeType: z.enum(['anyRoute', 'betterRoute']).default('anyRoute').exactOptional(),
        minDeviationDistance: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        minDeviationTime: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        instructionsType: z.enum(['coded', 'text', 'tagged']).exactOptional(),
        language: z.string().default('en-GB').exactOptional(),
        computeBestOrder: z.stringbool().default(false).exactOptional(),
        routeRepresentation: z.enum(['polyline', 'none']).default('polyline').exactOptional(),
        computeTravelTimeFor: z.enum(['none', 'all']).default('none').exactOptional(),
        vehicleHeading: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(359),
          )
          .exactOptional(),
        sectionType: z.string().default('travelMode').exactOptional(),
        callback: z.string().default('callback').exactOptional(),
        report: z.literal('effectiveSettings').exactOptional(),
        departAt: z.string().default('now').exactOptional(),
        arriveAt: z.string().exactOptional(),
        routeType: z
          .enum(['fastest', 'shortest', 'eco', 'thrilling'])
          .default('fastest')
          .exactOptional(),
        traffic: z.stringbool().default(true).exactOptional(),
        avoid: z.string().exactOptional(),
        travelMode: z
          .enum(['car', 'truck', 'taxi', 'bus', 'van', 'motorcycle', 'bicycle', 'pedestrian'])
          .default('car')
          .exactOptional(),
        hilliness: z.enum(['low', 'normal', 'high']).default('normal').exactOptional(),
        windingness: z.enum(['low', 'normal', 'high']).default('normal').exactOptional(),
        vehicleMaxSpeed: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        vehicleWeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        vehicleAxleWeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        vehicleLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .default(0)
          .exactOptional(),
        vehicleWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .default(0)
          .exactOptional(),
        vehicleHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .default(0)
          .exactOptional(),
        vehicleCommercial: z.stringbool().default(false).exactOptional(),
        vehicleLoadType: z.string().exactOptional(),
        vehicleEngineType: z.enum(['combustion', 'electric']).default('combustion').exactOptional(),
        constantSpeedConsumptionInLitersPerHundredkm: z
          .string()
          .regex(/^((\d+\.?\d*,\d+\.?\d*):?)+$/)
          .exactOptional(),
        currentFuelInLiters: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        auxiliaryPowerInLitersPerHour: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        fuelEnergyDensityInMJoulesPerLiter: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        accelerationEfficiency: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        decelerationEfficiency: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        uphillEfficiency: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        downhillEfficiency: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        constantSpeedConsumptionInkWhPerHundredkm: z
          .string()
          .regex(/^((\d+\.?\d*,\d+\.?\d*):?)+$/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/routing/:versionNumber/calculateRoute/:locations/:contentType',
    sValidator(
      'param',
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(1),
        ),
        locations: z.string(),
        contentType: z.enum(['xml', 'json', 'jsonp']).default('xml'),
      }),
    ),
    sValidator(
      'query',
      z.object({
        maxAlternatives: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(5),
          )
          .default(0)
          .exactOptional(),
        alternativeType: z.enum(['anyRoute', 'betterRoute']).default('anyRoute').exactOptional(),
        minDeviationDistance: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        minDeviationTime: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        instructionsType: z.enum(['coded', 'text', 'tagged']).exactOptional(),
        language: z.string().default('en-GB').exactOptional(),
        computeBestOrder: z.stringbool().default(false).exactOptional(),
        routeRepresentation: z.enum(['polyline', 'none']).default('polyline').exactOptional(),
        computeTravelTimeFor: z.enum(['none', 'all']).default('none').exactOptional(),
        vehicleHeading: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(359),
          )
          .exactOptional(),
        sectionType: z.string().default('travelMode').exactOptional(),
        callback: z.string().default('callback').exactOptional(),
        report: z.literal('effectiveSettings').exactOptional(),
        departAt: z.string().default('now').exactOptional(),
        arriveAt: z.string().exactOptional(),
        routeType: z
          .enum(['fastest', 'shortest', 'eco', 'thrilling'])
          .default('fastest')
          .exactOptional(),
        traffic: z.stringbool().default(true).exactOptional(),
        avoid: z.string().exactOptional(),
        travelMode: z
          .enum(['car', 'truck', 'taxi', 'bus', 'van', 'motorcycle', 'bicycle', 'pedestrian'])
          .default('car')
          .exactOptional(),
        hilliness: z.enum(['low', 'normal', 'high']).default('normal').exactOptional(),
        windingness: z.enum(['low', 'normal', 'high']).default('normal').exactOptional(),
        vehicleMaxSpeed: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        vehicleWeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        vehicleAxleWeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        vehicleLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .default(0)
          .exactOptional(),
        vehicleWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .default(0)
          .exactOptional(),
        vehicleHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .default(0)
          .exactOptional(),
        vehicleCommercial: z.stringbool().default(false).exactOptional(),
        vehicleLoadType: z.string().exactOptional(),
        vehicleEngineType: z.enum(['combustion', 'electric']).default('combustion').exactOptional(),
        constantSpeedConsumptionInLitersPerHundredkm: z
          .string()
          .regex(/^((\d+\.?\d*,\d+\.?\d*):?)+$/)
          .exactOptional(),
        currentFuelInLiters: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        auxiliaryPowerInLitersPerHour: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        fuelEnergyDensityInMJoulesPerLiter: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        accelerationEfficiency: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        decelerationEfficiency: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        uphillEfficiency: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        downhillEfficiency: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        constantSpeedConsumptionInkWhPerHundredkm: z
          .string()
          .regex(/^((\d+\.?\d*,\d+\.?\d*):?)+$/)
          .exactOptional(),
      }),
    ),
    sValidator('json', CalculateRoutePostDataParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
