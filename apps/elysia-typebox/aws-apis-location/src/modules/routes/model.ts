import { t, type UnwrapSchema } from 'elysia'
import {
  BooleanSchema,
  DoubleSchema,
  PositionSchema,
  TagValueSchema,
  TruckDimensionsSchema,
  TruckWeightSchema,
} from '../../components/schemas'

export const RoutesModel = {
  CalculateRouteParams: t.Object({
    CalculatorName: t.String({ pattern: '^[-._\\w]+$', minLength: 1, maxLength: 100 }),
  }),
  CalculateRouteHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CalculateRouteBody: t.Object({
    CarModeOptions: t.Optional(
      t.Object(
        {
          AvoidFerries: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          AvoidTolls: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
        },
        {
          description:
            'Contains details about additional route preferences for requests that specify <code>TravelMode</code> as <code>Car</code>.',
        },
      ),
    ),
    DepartNow: t.Optional(
      t.Boolean({
        description:
          '<p>Sets the time of departure as the current time. Uses the current time to calculate a route. Otherwise, the best time of day to travel with the best traffic conditions is used to calculate the route.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
      }),
    ),
    DeparturePosition: t.Array(DoubleSchema, {
      minItems: 2,
      maxItems: 2,
      description:
        '<p>The start position for the route. Defined in <a href="https://earth-info.nga.mil/index.php?dir=wgs84&amp;action=wgs84">World Geodetic System (WGS 84)</a> format: <code>[longitude, latitude]</code>.</p> <ul> <li> <p>For example, <code>[-123.115, 49.285]</code> </p> </li> </ul> <note> <p>If you specify a departure that\'s not located on a road, Amazon Location <a href="https://docs.aws.amazon.com/location/latest/developerguide/snap-to-nearby-road.html">moves the position to the nearest road</a>. If Esri is the provider for your route calculator, specifying a route that is longer than 400 km returns a <code>400 RoutesValidationException</code> error.</p> </note> <p>Valid Values: <code>[-180 to 180,-90 to 90]</code> </p>',
    }),
    DepartureTime: t.Optional(
      t.Date({
        description:
          '<p>Specifies the desired time of departure. Uses the given time to calculate the route. Otherwise, the best time of day to travel with the best traffic conditions is used to calculate the route.</p> <note> <p>Setting a departure time in the past returns a <code>400 ValidationException</code> error.</p> </note> <ul> <li> <p>In <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. For example, <code>2020–07-2T12:15:20.000Z+01:00</code> </p> </li> </ul>',
      }),
    ),
    DestinationPosition: t.Array(DoubleSchema, {
      minItems: 2,
      maxItems: 2,
      description:
        '<p>The finish position for the route. Defined in <a href="https://earth-info.nga.mil/index.php?dir=wgs84&amp;action=wgs84">World Geodetic System (WGS 84)</a> format: <code>[longitude, latitude]</code>.</p> <ul> <li> <p> For example, <code>[-122.339, 47.615]</code> </p> </li> </ul> <note> <p>If you specify a destination that\'s not located on a road, Amazon Location <a href="https://docs.aws.amazon.com/location/latest/developerguide/snap-to-nearby-road.html">moves the position to the nearest road</a>. </p> </note> <p>Valid Values: <code>[-180 to 180,-90 to 90]</code> </p>',
    }),
    DistanceUnit: t.Optional(
      t.UnionEnum(['Kilometers', 'Miles'], {
        description:
          '<p>Set the unit system to specify the distance.</p> <p>Default Value: <code>Kilometers</code> </p>',
        default: undefined,
      }),
    ),
    IncludeLegGeometry: t.Optional(
      t.Boolean({
        description:
          '<p>Set to include the geometry details in the result for each path between a pair of positions.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>',
      }),
    ),
    TravelMode: t.Optional(
      t.UnionEnum(['Car', 'Truck', 'Walking', 'Bicycle', 'Motorcycle'], {
        description:
          '<p>Specifies the mode of transport when calculating a route. Used in estimating the speed of travel and road compatibility. You can choose <code>Car</code>, <code>Truck</code>, <code>Walking</code>, <code>Bicycle</code> or <code>Motorcycle</code> as options for the <code>TravelMode</code>.</p> <note> <p> <code>Bicycle</code> and <code>Motorcycle</code> are only valid when using Grab as a data provider, and only within Southeast Asia.</p> <p> <code>Truck</code> is not available for Grab.</p> <p>For more details on the using Grab for routing, including areas of coverage, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html">GrabMaps</a> in the <i>Amazon Location Service Developer Guide</i>.</p> </note> <p>The <code>TravelMode</code> you specify also determines how you specify route preferences: </p> <ul> <li> <p>If traveling by <code>Car</code> use the <code>CarModeOptions</code> parameter.</p> </li> <li> <p>If traveling by <code>Truck</code> use the <code>TruckModeOptions</code> parameter.</p> </li> </ul> <p>Default Value: <code>Car</code> </p>',
        default: undefined,
      }),
    ),
    TruckModeOptions: t.Optional(
      t.Object(
        {
          AvoidFerries: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          AvoidTolls: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          Dimensions: t.Optional(t.Intersect([TruckDimensionsSchema, t.Unknown()])),
          Weight: t.Optional(t.Intersect([TruckWeightSchema, t.Unknown()])),
        },
        {
          description:
            'Contains details about additional route preferences for requests that specify <code>TravelMode</code> as <code>Truck</code>.',
        },
      ),
    ),
    WaypointPositions: t.Optional(
      t.Array(PositionSchema, {
        minItems: 0,
        maxItems: 23,
        description:
          '<p>Specifies an ordered list of up to 23 intermediate positions to include along a route between the departure position and destination position. </p> <ul> <li> <p>For example, from the <code>DeparturePosition</code> <code>[-123.115, 49.285]</code>, the route follows the order that the waypoint positions are given <code>[[-122.757, 49.0021],[-122.349, 47.620]]</code> </p> </li> </ul> <note> <p>If you specify a waypoint position that\'s not located on a road, Amazon Location <a href="https://docs.aws.amazon.com/location/latest/developerguide/snap-to-nearby-road.html">moves the position to the nearest road</a>. </p> <p>Specifying more than 23 waypoints returns a <code>400 ValidationException</code> error.</p> <p>If Esri is the provider for your route calculator, specifying a route that is longer than 400 km returns a <code>400 RoutesValidationException</code> error.</p> </note> <p>Valid Values: <code>[-180 to 180,-90 to 90]</code> </p>',
      }),
    ),
  }),
  CalculateRouteMatrixParams: t.Object({
    CalculatorName: t.String({ pattern: '^[-._\\w]+$', minLength: 1, maxLength: 100 }),
  }),
  CalculateRouteMatrixHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CalculateRouteMatrixBody: t.Object({
    CarModeOptions: t.Optional(
      t.Object(
        {
          AvoidFerries: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          AvoidTolls: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
        },
        {
          description:
            'Contains details about additional route preferences for requests that specify <code>TravelMode</code> as <code>Car</code>.',
        },
      ),
    ),
    DepartNow: t.Optional(
      t.Boolean({
        description:
          "<p>Sets the time of departure as the current time. Uses the current time to calculate the route matrix. You can't set both <code>DepartureTime</code> and <code>DepartNow</code>. If neither is set, the best time of day to travel with the best traffic conditions is used to calculate the route matrix.</p> <p>Default Value: <code>false</code> </p> <p>Valid Values: <code>false</code> | <code>true</code> </p>",
      }),
    ),
    DeparturePositions: t.Array(PositionSchema, {
      minItems: 1,
      maxItems: 350,
      description:
        '<p>The list of departure (origin) positions for the route matrix. An array of points, each of which is itself a 2-value array defined in <a href="https://earth-info.nga.mil/GandG/wgs84/index.html">WGS 84</a> format: <code>[longitude, latitude]</code>. For example, <code>[-123.115, 49.285]</code>.</p> <important> <p>Depending on the data provider selected in the route calculator resource there may be additional restrictions on the inputs you can choose. See <a href="https://docs.aws.amazon.com/location/latest/developerguide/calculate-route-matrix.html#matrix-routing-position-limits"> Position restrictions</a> in the <i>Amazon Location Service Developer Guide</i>.</p> </important> <note> <p>For route calculators that use Esri as the data provider, if you specify a departure that\'s not located on a road, Amazon Location <a href="https://docs.aws.amazon.com/location/latest/developerguide/snap-to-nearby-road.html"> moves the position to the nearest road</a>. The snapped value is available in the result in <code>SnappedDeparturePositions</code>.</p> </note> <p>Valid Values: <code>[-180 to 180,-90 to 90]</code> </p>',
    }),
    DepartureTime: t.Optional(
      t.Date({
        description:
          '<p>Specifies the desired time of departure. Uses the given time to calculate the route matrix. You can\'t set both <code>DepartureTime</code> and <code>DepartNow</code>. If neither is set, the best time of day to travel with the best traffic conditions is used to calculate the route matrix.</p> <note> <p>Setting a departure time in the past returns a <code>400 ValidationException</code> error.</p> </note> <ul> <li> <p>In <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. For example, <code>2020–07-2T12:15:20.000Z+01:00</code> </p> </li> </ul>',
      }),
    ),
    DestinationPositions: t.Array(PositionSchema, {
      minItems: 1,
      maxItems: 350,
      description:
        '<p>The list of destination positions for the route matrix. An array of points, each of which is itself a 2-value array defined in <a href="https://earth-info.nga.mil/GandG/wgs84/index.html">WGS 84</a> format: <code>[longitude, latitude]</code>. For example, <code>[-122.339, 47.615]</code> </p> <important> <p>Depending on the data provider selected in the route calculator resource there may be additional restrictions on the inputs you can choose. See <a href="https://docs.aws.amazon.com/location/latest/developerguide/calculate-route-matrix.html#matrix-routing-position-limits"> Position restrictions</a> in the <i>Amazon Location Service Developer Guide</i>.</p> </important> <note> <p>For route calculators that use Esri as the data provider, if you specify a destination that\'s not located on a road, Amazon Location <a href="https://docs.aws.amazon.com/location/latest/developerguide/snap-to-nearby-road.html"> moves the position to the nearest road</a>. The snapped value is available in the result in <code>SnappedDestinationPositions</code>.</p> </note> <p>Valid Values: <code>[-180 to 180,-90 to 90]</code> </p>',
    }),
    DistanceUnit: t.Optional(
      t.UnionEnum(['Kilometers', 'Miles'], {
        description:
          '<p>Set the unit system to specify the distance.</p> <p>Default Value: <code>Kilometers</code> </p>',
        default: undefined,
      }),
    ),
    TravelMode: t.Optional(
      t.UnionEnum(['Car', 'Truck', 'Walking', 'Bicycle', 'Motorcycle'], {
        description:
          '<p>Specifies the mode of transport when calculating a route. Used in estimating the speed of travel and road compatibility.</p> <p>The <code>TravelMode</code> you specify also determines how you specify route preferences: </p> <ul> <li> <p>If traveling by <code>Car</code> use the <code>CarModeOptions</code> parameter.</p> </li> <li> <p>If traveling by <code>Truck</code> use the <code>TruckModeOptions</code> parameter.</p> </li> </ul> <note> <p> <code>Bicycle</code> or <code>Motorcycle</code> are only valid when using <code>Grab</code> as a data provider, and only within Southeast Asia.</p> <p> <code>Truck</code> is not available for Grab.</p> <p>For more information about using Grab as a data provider, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html">GrabMaps</a> in the <i>Amazon Location Service Developer Guide</i>.</p> </note> <p>Default Value: <code>Car</code> </p>',
        default: undefined,
      }),
    ),
    TruckModeOptions: t.Optional(
      t.Object(
        {
          AvoidFerries: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          AvoidTolls: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          Dimensions: t.Optional(t.Intersect([TruckDimensionsSchema, t.Unknown()])),
          Weight: t.Optional(t.Intersect([TruckWeightSchema, t.Unknown()])),
        },
        {
          description:
            'Contains details about additional route preferences for requests that specify <code>TravelMode</code> as <code>Truck</code>.',
        },
      ),
    ),
  }),
  CreateRouteCalculatorHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateRouteCalculatorBody: t.Object({
    CalculatorName: t.String({
      pattern: '^[-._\\w]+$',
      minLength: 1,
      maxLength: 100,
      description:
        '<p>The name of the route calculator resource. </p> <p>Requirements:</p> <ul> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9) , hyphens (-), periods (.), and underscores (_).</p> </li> <li> <p>Must be a unique Route calculator resource name.</p> </li> <li> <p>No spaces allowed. For example, <code>ExampleRouteCalculator</code>.</p> </li> </ul>',
    }),
    DataSource: t.String({
      description:
        '<p>Specifies the data provider of traffic and road network data.</p> <note> <p>This field is case-sensitive. Enter the valid values as shown. For example, entering <code>HERE</code> returns an error.</p> </note> <p>Valid values include:</p> <ul> <li> <p> <code>Esri</code> – For additional information about <a href="https://docs.aws.amazon.com/location/latest/developerguide/esri.html">Esri</a>\'s coverage in your region of interest, see <a href="https://doc.arcgis.com/en/arcgis-online/reference/network-coverage.htm">Esri details on street networks and traffic coverage</a>.</p> <p>Route calculators that use Esri as a data source only calculate routes that are shorter than 400 km.</p> </li> <li> <p> <code>Grab</code> – Grab provides routing functionality for Southeast Asia. For additional information about <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html">GrabMaps</a>\' coverage, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html#grab-coverage-area">GrabMaps countries and areas covered</a>.</p> </li> <li> <p> <code>Here</code> – For additional information about <a href="https://docs.aws.amazon.com/location/latest/developerguide/HERE.html">HERE Technologies</a>\' coverage in your region of interest, see <a href="https://developer.here.com/documentation/routing-api/dev_guide/topics/coverage/car-routing.html">HERE car routing coverage</a> and <a href="https://developer.here.com/documentation/routing-api/dev_guide/topics/coverage/truck-routing.html">HERE truck routing coverage</a>.</p> </li> </ul> <p>For additional information , see <a href="https://docs.aws.amazon.com/location/latest/developerguide/what-is-data-provider.html">Data providers</a> on the <i>Amazon Location Service Developer Guide</i>.</p>',
    }),
    Description: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 1000,
        description: 'The optional description for the route calculator resource.',
      }),
    ),
    PricingPlan: t.Optional(
      t.UnionEnum(['RequestBasedUsage', 'MobileAssetTracking', 'MobileAssetManagement'], {
        description:
          'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.',
        default: undefined,
      }),
    ),
    Tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 0,
        maxProperties: 50,
        description:
          '<p>Applies one or more tags to the route calculator resource. A tag is a key-value pair helps manage, identify, search, and filter your resources by labelling them.</p> <ul> <li> <p>For example: { <code>"tag1" : "value1"</code>, <code>"tag2" : "value2"</code>}</p> </li> </ul> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource</p> </li> <li> <p>Each resource tag must be unique with a maximum of one value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @. </p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
      }),
    ),
  }),
  DescribeRouteCalculatorParams: t.Object({
    CalculatorName: t.String({ pattern: '^[-._\\w]+$', minLength: 1, maxLength: 100 }),
  }),
  DescribeRouteCalculatorHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteRouteCalculatorParams: t.Object({
    CalculatorName: t.String({ pattern: '^[-._\\w]+$', minLength: 1, maxLength: 100 }),
  }),
  DeleteRouteCalculatorHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateRouteCalculatorParams: t.Object({
    CalculatorName: t.String({ pattern: '^[-._\\w]+$', minLength: 1, maxLength: 100 }),
  }),
  UpdateRouteCalculatorHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateRouteCalculatorBody: t.Object({
    Description: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 1000,
        description: 'Updates the description for the route calculator resource.',
      }),
    ),
    PricingPlan: t.Optional(
      t.UnionEnum(['RequestBasedUsage', 'MobileAssetTracking', 'MobileAssetManagement'], {
        description:
          'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.',
        default: undefined,
      }),
    ),
  }),
  ListRouteCalculatorsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListRouteCalculatorsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListRouteCalculatorsBody: t.Object({
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description:
          '<p>An optional maximum number of results returned in a single call.</p> <p>Default Value: <code>100</code> </p>',
      }),
    ),
    NextToken: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 2000,
        description:
          '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page.</p> <p>Default Value: <code>null</code> </p>',
      }),
    ),
  }),
} as const

export type RoutesModel = { [k in keyof typeof RoutesModel]: UnwrapSchema<(typeof RoutesModel)[k]> }
