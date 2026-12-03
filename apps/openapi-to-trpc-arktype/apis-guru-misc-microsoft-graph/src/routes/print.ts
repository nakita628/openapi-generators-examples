import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  MicrosoftGraphGroupCollectionResponseSchema,
  MicrosoftGraphPrintCertificateSigningRequestSchema,
  MicrosoftGraphPrintConnectorCollectionResponseSchema,
  MicrosoftGraphPrintConnectorSchema,
  MicrosoftGraphPrintOperationCollectionResponseSchema,
  MicrosoftGraphPrintOperationSchema,
  MicrosoftGraphPrintSchema,
  MicrosoftGraphPrintServiceCollectionResponseSchema,
  MicrosoftGraphPrintServiceEndpointCollectionResponseSchema,
  MicrosoftGraphPrintServiceEndpointSchema,
  MicrosoftGraphPrintServiceSchema,
  MicrosoftGraphPrintTaskCollectionResponseSchema,
  MicrosoftGraphPrintTaskDefinitionCollectionResponseSchema,
  MicrosoftGraphPrintTaskDefinitionSchema,
  MicrosoftGraphPrintTaskSchema,
  MicrosoftGraphPrintTaskTriggerCollectionResponseSchema,
  MicrosoftGraphPrintTaskTriggerSchema,
  MicrosoftGraphPrinterCollectionResponseSchema,
  MicrosoftGraphPrinterSchema,
  MicrosoftGraphPrinterShareCollectionResponseSchema,
  MicrosoftGraphPrinterShareSchema,
  MicrosoftGraphUserCollectionResponseSchema,
  StringCollectionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const printRouter = t.router({
  getPrint: t.procedure
    .input(
      type({
        '$select?': type(
          "'settings' | 'connectors' | 'operations' | 'printers' | 'services' | 'shares' | 'taskDefinitions'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'connectors' | 'operations' | 'printers' | 'services' | 'shares' | 'taskDefinitions'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphPrintSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPrint: t.procedure
    .input(MicrosoftGraphPrintSchema)
    .output(MicrosoftGraphPrintSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintConnectors: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'appVersion' | 'appVersion desc' | 'displayName' | 'displayName desc' | 'fullyQualifiedDomainName' | 'fullyQualifiedDomainName desc' | 'location' | 'location desc' | 'operatingSystem' | 'operatingSystem desc' | 'registeredDateTime' | 'registeredDateTime desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'appVersion' | 'displayName' | 'fullyQualifiedDomainName' | 'location' | 'operatingSystem' | 'registeredDateTime'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphPrintConnectorCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrintConnectors: t.procedure
    .input(MicrosoftGraphPrintConnectorSchema)
    .output(MicrosoftGraphPrintConnectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintConnectorsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintConnectorsPrintConnectorId: t.procedure
    .input(
      type({
        'printConnector-id': 'string',
        '$select?': type(
          "'id' | 'appVersion' | 'displayName' | 'fullyQualifiedDomainName' | 'location' | 'operatingSystem' | 'registeredDateTime'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphPrintConnectorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrintConnectorsPrintConnectorId: t.procedure
    .input(type({ 'printConnector-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPrintConnectorsPrintConnectorId: t.procedure
    .input(type({ 'printConnector-id': 'string', body: MicrosoftGraphPrintConnectorSchema }))
    .output(MicrosoftGraphPrintConnectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintOperations: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'createdDateTime' | 'createdDateTime desc' | 'status' | 'status desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'createdDateTime' | 'status'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphPrintOperationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrintOperations: t.procedure
    .input(MicrosoftGraphPrintOperationSchema)
    .output(MicrosoftGraphPrintOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintOperationsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintOperationsPrintOperationId: t.procedure
    .input(
      type({
        'printOperation-id': 'string',
        '$select?': type("'id' | 'createdDateTime' | 'status'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphPrintOperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrintOperationsPrintOperationId: t.procedure
    .input(type({ 'printOperation-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPrintOperationsPrintOperationId: t.procedure
    .input(type({ 'printOperation-id': 'string', body: MicrosoftGraphPrintOperationSchema }))
    .output(MicrosoftGraphPrintOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintPrinters: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'capabilities',
            'capabilities desc',
            'defaults',
            'defaults desc',
            'displayName',
            'displayName desc',
            'isAcceptingJobs',
            'isAcceptingJobs desc',
            'location',
            'location desc',
            'manufacturer',
            'manufacturer desc',
            'model',
            'model desc',
            'status',
            'status desc',
            'hasPhysicalDevice',
            'hasPhysicalDevice desc',
            'isShared',
            'isShared desc',
            'lastSeenDateTime',
            'lastSeenDateTime desc',
            'registeredDateTime',
            'registeredDateTime desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'capabilities',
            'defaults',
            'displayName',
            'isAcceptingJobs',
            'location',
            'manufacturer',
            'model',
            'status',
            'hasPhysicalDevice',
            'isShared',
            'lastSeenDateTime',
            'registeredDateTime',
            'jobs',
            'connectors',
            'shares',
            'taskTriggers',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'jobs' | 'connectors' | 'shares' | 'taskTriggers'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphPrinterCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrintPrinters: t.procedure
    .input(MicrosoftGraphPrinterSchema)
    .output(MicrosoftGraphPrinterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintPrintersCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrintPrintersMicrosoftGraphCreate: t.procedure
    .input(
      type({
        'certificateSigningRequest?': MicrosoftGraphPrintCertificateSigningRequestSchema,
        'connectorId?': 'string | null',
        'displayName?': 'string',
        'hasPhysicalDevice?': 'boolean | null',
        'manufacturer?': 'string',
        'model?': 'string',
        'physicalDeviceId?': 'string | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintPrintersPrinterId: t.procedure
    .input(
      type({
        'printer-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'capabilities',
            'defaults',
            'displayName',
            'isAcceptingJobs',
            'location',
            'manufacturer',
            'model',
            'status',
            'hasPhysicalDevice',
            'isShared',
            'lastSeenDateTime',
            'registeredDateTime',
            'jobs',
            'connectors',
            'shares',
            'taskTriggers',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'jobs' | 'connectors' | 'shares' | 'taskTriggers'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphPrinterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrintPrintersPrinterId: t.procedure.input(type({ 'printer-id': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPrintPrintersPrinterId: t.procedure
    .input(type({ 'printer-id': 'string', body: MicrosoftGraphPrinterSchema }))
    .output(MicrosoftGraphPrinterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintPrintersPrinterIdConnectors: t.procedure
    .input(
      type({
        'printer-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'appVersion' | 'appVersion desc' | 'displayName' | 'displayName desc' | 'fullyQualifiedDomainName' | 'fullyQualifiedDomainName desc' | 'location' | 'location desc' | 'operatingSystem' | 'operatingSystem desc' | 'registeredDateTime' | 'registeredDateTime desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'appVersion' | 'displayName' | 'fullyQualifiedDomainName' | 'location' | 'operatingSystem' | 'registeredDateTime'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphPrintConnectorCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintPrintersPrinterIdConnectorsCount: t.procedure
    .input(type({ 'printer-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintPrintersPrinterIdConnectorsPrintConnectorId: t.procedure
    .input(
      type({
        'printer-id': 'string',
        'printConnector-id': 'string',
        '$select?': type(
          "'id' | 'appVersion' | 'displayName' | 'fullyQualifiedDomainName' | 'location' | 'operatingSystem' | 'registeredDateTime'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphPrintConnectorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrintPrintersPrinterIdMicrosoftGraphRestoreFactoryDefaults: t.procedure
    .input(type({ 'printer-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintPrintersPrinterIdShares: t.procedure
    .input(
      type({
        'printer-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'capabilities',
            'capabilities desc',
            'defaults',
            'defaults desc',
            'displayName',
            'displayName desc',
            'isAcceptingJobs',
            'isAcceptingJobs desc',
            'location',
            'location desc',
            'manufacturer',
            'manufacturer desc',
            'model',
            'model desc',
            'status',
            'status desc',
            'allowAllUsers',
            'allowAllUsers desc',
            'createdDateTime',
            'createdDateTime desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'capabilities' | 'defaults' | 'displayName' | 'isAcceptingJobs' | 'location' | 'manufacturer' | 'model' | 'status' | 'allowAllUsers' | 'createdDateTime' | 'jobs' | 'allowedGroups' | 'allowedUsers' | 'printer'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'jobs' | 'allowedGroups' | 'allowedUsers' | 'printer'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphPrinterShareCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintPrintersPrinterIdSharesCount: t.procedure
    .input(type({ 'printer-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintPrintersPrinterIdSharesPrinterShareId: t.procedure
    .input(
      type({
        'printer-id': 'string',
        'printerShare-id': 'string',
        '$select?': type(
          "'id' | 'capabilities' | 'defaults' | 'displayName' | 'isAcceptingJobs' | 'location' | 'manufacturer' | 'model' | 'status' | 'allowAllUsers' | 'createdDateTime' | 'jobs' | 'allowedGroups' | 'allowedUsers' | 'printer'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'jobs' | 'allowedGroups' | 'allowedUsers' | 'printer'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphPrinterShareSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintPrintersPrinterIdTaskTriggers: t.procedure
    .input(
      type({
        'printer-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc' | 'event' | 'event desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'event' | 'definition'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'definition'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphPrintTaskTriggerCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrintPrintersPrinterIdTaskTriggers: t.procedure
    .input(type({ 'printer-id': 'string', body: MicrosoftGraphPrintTaskTriggerSchema }))
    .output(MicrosoftGraphPrintTaskTriggerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintPrintersPrinterIdTaskTriggersCount: t.procedure
    .input(type({ 'printer-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintPrintersPrinterIdTaskTriggersPrintTaskTriggerId: t.procedure
    .input(
      type({
        'printer-id': 'string',
        'printTaskTrigger-id': 'string',
        '$select?': type("'id' | 'event' | 'definition'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'definition'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphPrintTaskTriggerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrintPrintersPrinterIdTaskTriggersPrintTaskTriggerId: t.procedure
    .input(type({ 'printer-id': 'string', 'printTaskTrigger-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPrintPrintersPrinterIdTaskTriggersPrintTaskTriggerId: t.procedure
    .input(
      type({
        'printer-id': 'string',
        'printTaskTrigger-id': 'string',
        body: MicrosoftGraphPrintTaskTriggerSchema,
      }),
    )
    .output(MicrosoftGraphPrintTaskTriggerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintPrintersPrinterIdTaskTriggersPrintTaskTriggerIdDefinition: t.procedure
    .input(
      type({
        'printer-id': 'string',
        'printTaskTrigger-id': 'string',
        '$select?': type("'id' | 'createdBy' | 'displayName' | 'tasks'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'tasks'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphPrintTaskDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintServices: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'endpoints'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'endpoints'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphPrintServiceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrintServices: t.procedure
    .input(MicrosoftGraphPrintServiceSchema)
    .output(MicrosoftGraphPrintServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintServicesCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintServicesPrintServiceId: t.procedure
    .input(
      type({
        'printService-id': 'string',
        '$select?': type("'id' | 'endpoints'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'endpoints'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphPrintServiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrintServicesPrintServiceId: t.procedure
    .input(type({ 'printService-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPrintServicesPrintServiceId: t.procedure
    .input(type({ 'printService-id': 'string', body: MicrosoftGraphPrintServiceSchema }))
    .output(MicrosoftGraphPrintServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintServicesPrintServiceIdEndpoints: t.procedure
    .input(
      type({
        'printService-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'displayName' | 'displayName desc' | 'uri' | 'uri desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'displayName' | 'uri'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphPrintServiceEndpointCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrintServicesPrintServiceIdEndpoints: t.procedure
    .input(type({ 'printService-id': 'string', body: MicrosoftGraphPrintServiceEndpointSchema }))
    .output(MicrosoftGraphPrintServiceEndpointSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintServicesPrintServiceIdEndpointsCount: t.procedure
    .input(type({ 'printService-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintServicesPrintServiceIdEndpointsPrintServiceEndpointId: t.procedure
    .input(
      type({
        'printService-id': 'string',
        'printServiceEndpoint-id': 'string',
        '$select?': type("'id' | 'displayName' | 'uri'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphPrintServiceEndpointSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrintServicesPrintServiceIdEndpointsPrintServiceEndpointId: t.procedure
    .input(type({ 'printService-id': 'string', 'printServiceEndpoint-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPrintServicesPrintServiceIdEndpointsPrintServiceEndpointId: t.procedure
    .input(
      type({
        'printService-id': 'string',
        'printServiceEndpoint-id': 'string',
        body: MicrosoftGraphPrintServiceEndpointSchema,
      }),
    )
    .output(MicrosoftGraphPrintServiceEndpointSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintShares: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'capabilities',
            'capabilities desc',
            'defaults',
            'defaults desc',
            'displayName',
            'displayName desc',
            'isAcceptingJobs',
            'isAcceptingJobs desc',
            'location',
            'location desc',
            'manufacturer',
            'manufacturer desc',
            'model',
            'model desc',
            'status',
            'status desc',
            'allowAllUsers',
            'allowAllUsers desc',
            'createdDateTime',
            'createdDateTime desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'capabilities' | 'defaults' | 'displayName' | 'isAcceptingJobs' | 'location' | 'manufacturer' | 'model' | 'status' | 'allowAllUsers' | 'createdDateTime' | 'jobs' | 'allowedGroups' | 'allowedUsers' | 'printer'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'jobs' | 'allowedGroups' | 'allowedUsers' | 'printer'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphPrinterShareCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrintShares: t.procedure
    .input(MicrosoftGraphPrinterShareSchema)
    .output(MicrosoftGraphPrinterShareSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintSharesCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintSharesPrinterShareId: t.procedure
    .input(
      type({
        'printerShare-id': 'string',
        '$select?': type(
          "'id' | 'capabilities' | 'defaults' | 'displayName' | 'isAcceptingJobs' | 'location' | 'manufacturer' | 'model' | 'status' | 'allowAllUsers' | 'createdDateTime' | 'jobs' | 'allowedGroups' | 'allowedUsers' | 'printer'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'jobs' | 'allowedGroups' | 'allowedUsers' | 'printer'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphPrinterShareSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrintSharesPrinterShareId: t.procedure
    .input(type({ 'printerShare-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPrintSharesPrinterShareId: t.procedure
    .input(type({ 'printerShare-id': 'string', body: MicrosoftGraphPrinterShareSchema }))
    .output(MicrosoftGraphPrinterShareSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintSharesPrinterShareIdAllowedGroups: t.procedure
    .input(
      type({
        'printerShare-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'deletedDateTime',
            'deletedDateTime desc',
            'assignedLabels',
            'assignedLabels desc',
            'assignedLicenses',
            'assignedLicenses desc',
            'classification',
            'classification desc',
            'createdDateTime',
            'createdDateTime desc',
            'description',
            'description desc',
            'displayName',
            'displayName desc',
            'expirationDateTime',
            'expirationDateTime desc',
            'groupTypes',
            'groupTypes desc',
            'hasMembersWithLicenseErrors',
            'hasMembersWithLicenseErrors desc',
            'isAssignableToRole',
            'isAssignableToRole desc',
            'licenseProcessingState',
            'licenseProcessingState desc',
            'mail',
            'mail desc',
            'mailEnabled',
            'mailEnabled desc',
            'mailNickname',
            'mailNickname desc',
            'membershipRule',
            'membershipRule desc',
            'membershipRuleProcessingState',
            'membershipRuleProcessingState desc',
            'onPremisesDomainName',
            'onPremisesDomainName desc',
            'onPremisesLastSyncDateTime',
            'onPremisesLastSyncDateTime desc',
            'onPremisesNetBiosName',
            'onPremisesNetBiosName desc',
            'onPremisesProvisioningErrors',
            'onPremisesProvisioningErrors desc',
            'onPremisesSamAccountName',
            'onPremisesSamAccountName desc',
            'onPremisesSecurityIdentifier',
            'onPremisesSecurityIdentifier desc',
            'onPremisesSyncEnabled',
            'onPremisesSyncEnabled desc',
            'preferredDataLocation',
            'preferredDataLocation desc',
            'preferredLanguage',
            'preferredLanguage desc',
            'proxyAddresses',
            'proxyAddresses desc',
            'renewedDateTime',
            'renewedDateTime desc',
            'securityEnabled',
            'securityEnabled desc',
            'securityIdentifier',
            'securityIdentifier desc',
            'theme',
            'theme desc',
            'visibility',
            'visibility desc',
            'allowExternalSenders',
            'allowExternalSenders desc',
            'autoSubscribeNewMembers',
            'autoSubscribeNewMembers desc',
            'hideFromAddressLists',
            'hideFromAddressLists desc',
            'hideFromOutlookClients',
            'hideFromOutlookClients desc',
            'isSubscribedByMail',
            'isSubscribedByMail desc',
            'unseenCount',
            'unseenCount desc',
            'isArchived',
            'isArchived desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'deletedDateTime',
            'assignedLabels',
            'assignedLicenses',
            'classification',
            'createdDateTime',
            'description',
            'displayName',
            'expirationDateTime',
            'groupTypes',
            'hasMembersWithLicenseErrors',
            'isAssignableToRole',
            'licenseProcessingState',
            'mail',
            'mailEnabled',
            'mailNickname',
            'membershipRule',
            'membershipRuleProcessingState',
            'onPremisesDomainName',
            'onPremisesLastSyncDateTime',
            'onPremisesNetBiosName',
            'onPremisesProvisioningErrors',
            'onPremisesSamAccountName',
            'onPremisesSecurityIdentifier',
            'onPremisesSyncEnabled',
            'preferredDataLocation',
            'preferredLanguage',
            'proxyAddresses',
            'renewedDateTime',
            'securityEnabled',
            'securityIdentifier',
            'theme',
            'visibility',
            'allowExternalSenders',
            'autoSubscribeNewMembers',
            'hideFromAddressLists',
            'hideFromOutlookClients',
            'isSubscribedByMail',
            'unseenCount',
            'isArchived',
            'appRoleAssignments',
            'createdOnBehalfOf',
            'memberOf',
            'members',
            'membersWithLicenseErrors',
            'owners',
            'permissionGrants',
            'settings',
            'transitiveMemberOf',
            'transitiveMembers',
            'acceptedSenders',
            'calendar',
            'calendarView',
            'conversations',
            'events',
            'rejectedSenders',
            'threads',
            'drive',
            'drives',
            'sites',
            'extensions',
            'groupLifecyclePolicies',
            'planner',
            'onenote',
            'photo',
            'photos',
            'team',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          type.enumerated(
            '*',
            'appRoleAssignments',
            'createdOnBehalfOf',
            'memberOf',
            'members',
            'membersWithLicenseErrors',
            'owners',
            'permissionGrants',
            'settings',
            'transitiveMemberOf',
            'transitiveMembers',
            'acceptedSenders',
            'calendar',
            'calendarView',
            'conversations',
            'events',
            'rejectedSenders',
            'threads',
            'drive',
            'drives',
            'sites',
            'extensions',
            'groupLifecyclePolicies',
            'planner',
            'onenote',
            'photo',
            'photos',
            'team',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphGroupCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintSharesPrinterShareIdAllowedGroupsCount: t.procedure
    .input(type({ 'printerShare-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintSharesPrinterShareIdAllowedGroupsRef: t.procedure
    .input(
      type({
        'printerShare-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'deletedDateTime',
            'deletedDateTime desc',
            'assignedLabels',
            'assignedLabels desc',
            'assignedLicenses',
            'assignedLicenses desc',
            'classification',
            'classification desc',
            'createdDateTime',
            'createdDateTime desc',
            'description',
            'description desc',
            'displayName',
            'displayName desc',
            'expirationDateTime',
            'expirationDateTime desc',
            'groupTypes',
            'groupTypes desc',
            'hasMembersWithLicenseErrors',
            'hasMembersWithLicenseErrors desc',
            'isAssignableToRole',
            'isAssignableToRole desc',
            'licenseProcessingState',
            'licenseProcessingState desc',
            'mail',
            'mail desc',
            'mailEnabled',
            'mailEnabled desc',
            'mailNickname',
            'mailNickname desc',
            'membershipRule',
            'membershipRule desc',
            'membershipRuleProcessingState',
            'membershipRuleProcessingState desc',
            'onPremisesDomainName',
            'onPremisesDomainName desc',
            'onPremisesLastSyncDateTime',
            'onPremisesLastSyncDateTime desc',
            'onPremisesNetBiosName',
            'onPremisesNetBiosName desc',
            'onPremisesProvisioningErrors',
            'onPremisesProvisioningErrors desc',
            'onPremisesSamAccountName',
            'onPremisesSamAccountName desc',
            'onPremisesSecurityIdentifier',
            'onPremisesSecurityIdentifier desc',
            'onPremisesSyncEnabled',
            'onPremisesSyncEnabled desc',
            'preferredDataLocation',
            'preferredDataLocation desc',
            'preferredLanguage',
            'preferredLanguage desc',
            'proxyAddresses',
            'proxyAddresses desc',
            'renewedDateTime',
            'renewedDateTime desc',
            'securityEnabled',
            'securityEnabled desc',
            'securityIdentifier',
            'securityIdentifier desc',
            'theme',
            'theme desc',
            'visibility',
            'visibility desc',
            'allowExternalSenders',
            'allowExternalSenders desc',
            'autoSubscribeNewMembers',
            'autoSubscribeNewMembers desc',
            'hideFromAddressLists',
            'hideFromAddressLists desc',
            'hideFromOutlookClients',
            'hideFromOutlookClients desc',
            'isSubscribedByMail',
            'isSubscribedByMail desc',
            'unseenCount',
            'unseenCount desc',
            'isArchived',
            'isArchived desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(StringCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrintSharesPrinterShareIdAllowedGroupsRef: t.procedure
    .input(type({ 'printerShare-id': 'string', '@odata.id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrintSharesPrinterShareIdAllowedGroupsGroupIdRef: t.procedure
    .input(type({ 'printerShare-id': 'string', 'group-id': 'string', '@id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintSharesPrinterShareIdAllowedUsers: t.procedure
    .input(
      type({
        'printerShare-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'deletedDateTime',
            'deletedDateTime desc',
            'accountEnabled',
            'accountEnabled desc',
            'ageGroup',
            'ageGroup desc',
            'assignedLicenses',
            'assignedLicenses desc',
            'assignedPlans',
            'assignedPlans desc',
            'authorizationInfo',
            'authorizationInfo desc',
            'businessPhones',
            'businessPhones desc',
            'city',
            'city desc',
            'companyName',
            'companyName desc',
            'consentProvidedForMinor',
            'consentProvidedForMinor desc',
            'country',
            'country desc',
            'createdDateTime',
            'createdDateTime desc',
            'creationType',
            'creationType desc',
            'department',
            'department desc',
            'displayName',
            'displayName desc',
            'employeeHireDate',
            'employeeHireDate desc',
            'employeeId',
            'employeeId desc',
            'employeeLeaveDateTime',
            'employeeLeaveDateTime desc',
            'employeeOrgData',
            'employeeOrgData desc',
            'employeeType',
            'employeeType desc',
            'externalUserState',
            'externalUserState desc',
            'externalUserStateChangeDateTime',
            'externalUserStateChangeDateTime desc',
            'faxNumber',
            'faxNumber desc',
            'givenName',
            'givenName desc',
            'identities',
            'identities desc',
            'imAddresses',
            'imAddresses desc',
            'isResourceAccount',
            'isResourceAccount desc',
            'jobTitle',
            'jobTitle desc',
            'lastPasswordChangeDateTime',
            'lastPasswordChangeDateTime desc',
            'legalAgeGroupClassification',
            'legalAgeGroupClassification desc',
            'licenseAssignmentStates',
            'licenseAssignmentStates desc',
            'mail',
            'mail desc',
            'mailNickname',
            'mailNickname desc',
            'mobilePhone',
            'mobilePhone desc',
            'officeLocation',
            'officeLocation desc',
            'onPremisesDistinguishedName',
            'onPremisesDistinguishedName desc',
            'onPremisesDomainName',
            'onPremisesDomainName desc',
            'onPremisesExtensionAttributes',
            'onPremisesExtensionAttributes desc',
            'onPremisesImmutableId',
            'onPremisesImmutableId desc',
            'onPremisesLastSyncDateTime',
            'onPremisesLastSyncDateTime desc',
            'onPremisesProvisioningErrors',
            'onPremisesProvisioningErrors desc',
            'onPremisesSamAccountName',
            'onPremisesSamAccountName desc',
            'onPremisesSecurityIdentifier',
            'onPremisesSecurityIdentifier desc',
            'onPremisesSyncEnabled',
            'onPremisesSyncEnabled desc',
            'onPremisesUserPrincipalName',
            'onPremisesUserPrincipalName desc',
            'otherMails',
            'otherMails desc',
            'passwordPolicies',
            'passwordPolicies desc',
            'passwordProfile',
            'passwordProfile desc',
            'postalCode',
            'postalCode desc',
            'preferredDataLocation',
            'preferredDataLocation desc',
            'preferredLanguage',
            'preferredLanguage desc',
            'provisionedPlans',
            'provisionedPlans desc',
            'proxyAddresses',
            'proxyAddresses desc',
            'securityIdentifier',
            'securityIdentifier desc',
            'showInAddressList',
            'showInAddressList desc',
            'signInSessionsValidFromDateTime',
            'signInSessionsValidFromDateTime desc',
            'state',
            'state desc',
            'streetAddress',
            'streetAddress desc',
            'surname',
            'surname desc',
            'usageLocation',
            'usageLocation desc',
            'userPrincipalName',
            'userPrincipalName desc',
            'userType',
            'userType desc',
            'mailboxSettings',
            'mailboxSettings desc',
            'deviceEnrollmentLimit',
            'deviceEnrollmentLimit desc',
            'aboutMe',
            'aboutMe desc',
            'birthday',
            'birthday desc',
            'hireDate',
            'hireDate desc',
            'interests',
            'interests desc',
            'mySite',
            'mySite desc',
            'pastProjects',
            'pastProjects desc',
            'preferredName',
            'preferredName desc',
            'responsibilities',
            'responsibilities desc',
            'schools',
            'schools desc',
            'skills',
            'skills desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'deletedDateTime',
            'accountEnabled',
            'ageGroup',
            'assignedLicenses',
            'assignedPlans',
            'authorizationInfo',
            'businessPhones',
            'city',
            'companyName',
            'consentProvidedForMinor',
            'country',
            'createdDateTime',
            'creationType',
            'department',
            'displayName',
            'employeeHireDate',
            'employeeId',
            'employeeLeaveDateTime',
            'employeeOrgData',
            'employeeType',
            'externalUserState',
            'externalUserStateChangeDateTime',
            'faxNumber',
            'givenName',
            'identities',
            'imAddresses',
            'isResourceAccount',
            'jobTitle',
            'lastPasswordChangeDateTime',
            'legalAgeGroupClassification',
            'licenseAssignmentStates',
            'mail',
            'mailNickname',
            'mobilePhone',
            'officeLocation',
            'onPremisesDistinguishedName',
            'onPremisesDomainName',
            'onPremisesExtensionAttributes',
            'onPremisesImmutableId',
            'onPremisesLastSyncDateTime',
            'onPremisesProvisioningErrors',
            'onPremisesSamAccountName',
            'onPremisesSecurityIdentifier',
            'onPremisesSyncEnabled',
            'onPremisesUserPrincipalName',
            'otherMails',
            'passwordPolicies',
            'passwordProfile',
            'postalCode',
            'preferredDataLocation',
            'preferredLanguage',
            'provisionedPlans',
            'proxyAddresses',
            'securityIdentifier',
            'showInAddressList',
            'signInSessionsValidFromDateTime',
            'state',
            'streetAddress',
            'surname',
            'usageLocation',
            'userPrincipalName',
            'userType',
            'mailboxSettings',
            'deviceEnrollmentLimit',
            'aboutMe',
            'birthday',
            'hireDate',
            'interests',
            'mySite',
            'pastProjects',
            'preferredName',
            'responsibilities',
            'schools',
            'skills',
            'appRoleAssignments',
            'createdObjects',
            'directReports',
            'licenseDetails',
            'manager',
            'memberOf',
            'oauth2PermissionGrants',
            'ownedDevices',
            'ownedObjects',
            'registeredDevices',
            'scopedRoleMemberOf',
            'transitiveMemberOf',
            'calendar',
            'calendarGroups',
            'calendars',
            'calendarView',
            'contactFolders',
            'contacts',
            'events',
            'inferenceClassification',
            'mailFolders',
            'messages',
            'outlook',
            'people',
            'drive',
            'drives',
            'followedSites',
            'extensions',
            'agreementAcceptances',
            'managedDevices',
            'managedAppRegistrations',
            'deviceManagementTroubleshootingEvents',
            'planner',
            'insights',
            'settings',
            'onenote',
            'photo',
            'photos',
            'activities',
            'onlineMeetings',
            'presence',
            'authentication',
            'chats',
            'joinedTeams',
            'teamwork',
            'todo',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          type.enumerated(
            '*',
            'appRoleAssignments',
            'createdObjects',
            'directReports',
            'licenseDetails',
            'manager',
            'memberOf',
            'oauth2PermissionGrants',
            'ownedDevices',
            'ownedObjects',
            'registeredDevices',
            'scopedRoleMemberOf',
            'transitiveMemberOf',
            'calendar',
            'calendarGroups',
            'calendars',
            'calendarView',
            'contactFolders',
            'contacts',
            'events',
            'inferenceClassification',
            'mailFolders',
            'messages',
            'outlook',
            'people',
            'drive',
            'drives',
            'followedSites',
            'extensions',
            'agreementAcceptances',
            'managedDevices',
            'managedAppRegistrations',
            'deviceManagementTroubleshootingEvents',
            'planner',
            'insights',
            'settings',
            'onenote',
            'photo',
            'photos',
            'activities',
            'onlineMeetings',
            'presence',
            'authentication',
            'chats',
            'joinedTeams',
            'teamwork',
            'todo',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphUserCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintSharesPrinterShareIdAllowedUsersCount: t.procedure
    .input(type({ 'printerShare-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintSharesPrinterShareIdAllowedUsersRef: t.procedure
    .input(
      type({
        'printerShare-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'deletedDateTime',
            'deletedDateTime desc',
            'accountEnabled',
            'accountEnabled desc',
            'ageGroup',
            'ageGroup desc',
            'assignedLicenses',
            'assignedLicenses desc',
            'assignedPlans',
            'assignedPlans desc',
            'authorizationInfo',
            'authorizationInfo desc',
            'businessPhones',
            'businessPhones desc',
            'city',
            'city desc',
            'companyName',
            'companyName desc',
            'consentProvidedForMinor',
            'consentProvidedForMinor desc',
            'country',
            'country desc',
            'createdDateTime',
            'createdDateTime desc',
            'creationType',
            'creationType desc',
            'department',
            'department desc',
            'displayName',
            'displayName desc',
            'employeeHireDate',
            'employeeHireDate desc',
            'employeeId',
            'employeeId desc',
            'employeeLeaveDateTime',
            'employeeLeaveDateTime desc',
            'employeeOrgData',
            'employeeOrgData desc',
            'employeeType',
            'employeeType desc',
            'externalUserState',
            'externalUserState desc',
            'externalUserStateChangeDateTime',
            'externalUserStateChangeDateTime desc',
            'faxNumber',
            'faxNumber desc',
            'givenName',
            'givenName desc',
            'identities',
            'identities desc',
            'imAddresses',
            'imAddresses desc',
            'isResourceAccount',
            'isResourceAccount desc',
            'jobTitle',
            'jobTitle desc',
            'lastPasswordChangeDateTime',
            'lastPasswordChangeDateTime desc',
            'legalAgeGroupClassification',
            'legalAgeGroupClassification desc',
            'licenseAssignmentStates',
            'licenseAssignmentStates desc',
            'mail',
            'mail desc',
            'mailNickname',
            'mailNickname desc',
            'mobilePhone',
            'mobilePhone desc',
            'officeLocation',
            'officeLocation desc',
            'onPremisesDistinguishedName',
            'onPremisesDistinguishedName desc',
            'onPremisesDomainName',
            'onPremisesDomainName desc',
            'onPremisesExtensionAttributes',
            'onPremisesExtensionAttributes desc',
            'onPremisesImmutableId',
            'onPremisesImmutableId desc',
            'onPremisesLastSyncDateTime',
            'onPremisesLastSyncDateTime desc',
            'onPremisesProvisioningErrors',
            'onPremisesProvisioningErrors desc',
            'onPremisesSamAccountName',
            'onPremisesSamAccountName desc',
            'onPremisesSecurityIdentifier',
            'onPremisesSecurityIdentifier desc',
            'onPremisesSyncEnabled',
            'onPremisesSyncEnabled desc',
            'onPremisesUserPrincipalName',
            'onPremisesUserPrincipalName desc',
            'otherMails',
            'otherMails desc',
            'passwordPolicies',
            'passwordPolicies desc',
            'passwordProfile',
            'passwordProfile desc',
            'postalCode',
            'postalCode desc',
            'preferredDataLocation',
            'preferredDataLocation desc',
            'preferredLanguage',
            'preferredLanguage desc',
            'provisionedPlans',
            'provisionedPlans desc',
            'proxyAddresses',
            'proxyAddresses desc',
            'securityIdentifier',
            'securityIdentifier desc',
            'showInAddressList',
            'showInAddressList desc',
            'signInSessionsValidFromDateTime',
            'signInSessionsValidFromDateTime desc',
            'state',
            'state desc',
            'streetAddress',
            'streetAddress desc',
            'surname',
            'surname desc',
            'usageLocation',
            'usageLocation desc',
            'userPrincipalName',
            'userPrincipalName desc',
            'userType',
            'userType desc',
            'mailboxSettings',
            'mailboxSettings desc',
            'deviceEnrollmentLimit',
            'deviceEnrollmentLimit desc',
            'aboutMe',
            'aboutMe desc',
            'birthday',
            'birthday desc',
            'hireDate',
            'hireDate desc',
            'interests',
            'interests desc',
            'mySite',
            'mySite desc',
            'pastProjects',
            'pastProjects desc',
            'preferredName',
            'preferredName desc',
            'responsibilities',
            'responsibilities desc',
            'schools',
            'schools desc',
            'skills',
            'skills desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(StringCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrintSharesPrinterShareIdAllowedUsersRef: t.procedure
    .input(type({ 'printerShare-id': 'string', '@odata.id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrintSharesPrinterShareIdAllowedUsersUserIdRef: t.procedure
    .input(type({ 'printerShare-id': 'string', 'user-id': 'string', '@id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintSharesPrinterShareIdPrinter: t.procedure
    .input(
      type({
        'printerShare-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'capabilities',
            'defaults',
            'displayName',
            'isAcceptingJobs',
            'location',
            'manufacturer',
            'model',
            'status',
            'hasPhysicalDevice',
            'isShared',
            'lastSeenDateTime',
            'registeredDateTime',
            'jobs',
            'connectors',
            'shares',
            'taskTriggers',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'jobs' | 'connectors' | 'shares' | 'taskTriggers'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphPrinterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintTaskDefinitions: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'createdBy' | 'createdBy desc' | 'displayName' | 'displayName desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'createdBy' | 'displayName' | 'tasks'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'tasks'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphPrintTaskDefinitionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrintTaskDefinitions: t.procedure
    .input(MicrosoftGraphPrintTaskDefinitionSchema)
    .output(MicrosoftGraphPrintTaskDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintTaskDefinitionsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintTaskDefinitionsPrintTaskDefinitionId: t.procedure
    .input(
      type({
        'printTaskDefinition-id': 'string',
        '$select?': type("'id' | 'createdBy' | 'displayName' | 'tasks'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'tasks'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphPrintTaskDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrintTaskDefinitionsPrintTaskDefinitionId: t.procedure
    .input(type({ 'printTaskDefinition-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPrintTaskDefinitionsPrintTaskDefinitionId: t.procedure
    .input(
      type({ 'printTaskDefinition-id': 'string', body: MicrosoftGraphPrintTaskDefinitionSchema }),
    )
    .output(MicrosoftGraphPrintTaskDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintTaskDefinitionsPrintTaskDefinitionIdTasks: t.procedure
    .input(
      type({
        'printTaskDefinition-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'parentUrl' | 'parentUrl desc' | 'status' | 'status desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'parentUrl' | 'status' | 'definition' | 'trigger'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'definition' | 'trigger'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphPrintTaskCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrintTaskDefinitionsPrintTaskDefinitionIdTasks: t.procedure
    .input(type({ 'printTaskDefinition-id': 'string', body: MicrosoftGraphPrintTaskSchema }))
    .output(MicrosoftGraphPrintTaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintTaskDefinitionsPrintTaskDefinitionIdTasksCount: t.procedure
    .input(type({ 'printTaskDefinition-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintTaskDefinitionsPrintTaskDefinitionIdTasksPrintTaskId: t.procedure
    .input(
      type({
        'printTaskDefinition-id': 'string',
        'printTask-id': 'string',
        '$select?': type("'id' | 'parentUrl' | 'status' | 'definition' | 'trigger'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'definition' | 'trigger'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphPrintTaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrintTaskDefinitionsPrintTaskDefinitionIdTasksPrintTaskId: t.procedure
    .input(type({ 'printTaskDefinition-id': 'string', 'printTask-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPrintTaskDefinitionsPrintTaskDefinitionIdTasksPrintTaskId: t.procedure
    .input(
      type({
        'printTaskDefinition-id': 'string',
        'printTask-id': 'string',
        body: MicrosoftGraphPrintTaskSchema,
      }),
    )
    .output(MicrosoftGraphPrintTaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintTaskDefinitionsPrintTaskDefinitionIdTasksPrintTaskIdDefinition: t.procedure
    .input(
      type({
        'printTaskDefinition-id': 'string',
        'printTask-id': 'string',
        '$select?': type("'id' | 'createdBy' | 'displayName' | 'tasks'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'tasks'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphPrintTaskDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintTaskDefinitionsPrintTaskDefinitionIdTasksPrintTaskIdTrigger: t.procedure
    .input(
      type({
        'printTaskDefinition-id': 'string',
        'printTask-id': 'string',
        '$select?': type("'id' | 'event' | 'definition'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'definition'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphPrintTaskTriggerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
