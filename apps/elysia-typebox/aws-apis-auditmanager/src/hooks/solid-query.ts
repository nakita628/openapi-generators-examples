import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getAccountKey() {
  return ['account'] as const
}

export function getAssessmentFrameworkShareRequestsKey() {
  return ['assessmentFrameworkShareRequests'] as const
}

export function getAssessmentFrameworkShareRequestsRequestTypeKey() {
  return ['assessmentFrameworkShareRequests#requestType'] as const
}

export function getAssessmentFrameworksKey() {
  return ['assessmentFrameworks'] as const
}

export function getAssessmentFrameworksFrameworkTypeKey() {
  return ['assessmentFrameworks#frameworkType'] as const
}

export function getAssessmentReportsKey() {
  return ['assessmentReports'] as const
}

export function getAssessmentsKey() {
  return ['assessments'] as const
}

export function getControlsKey() {
  return ['controls'] as const
}

export function getControlsControlTypeKey() {
  return ['controls#controlType'] as const
}

export function getDataSourceKeywordsSourceKey() {
  return ['dataSourceKeywords#source'] as const
}

export function getDelegationsKey() {
  return ['delegations'] as const
}

export function getInsightsKey() {
  return ['insights'] as const
}

export function getNotificationsKey() {
  return ['notifications'] as const
}

export function getServicesKey() {
  return ['services'] as const
}

export function getSettingsKey() {
  return ['settings'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getPutAssessmentsAssessmentIdAssociateToAssessmentReportMutationKey() {
  return ['assessments', '/assessments/{assessmentId}/associateToAssessmentReport', 'PUT'] as const
}

export function getPutAssessmentsAssessmentIdAssociateToAssessmentReportMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.assessments>['associateToAssessmentReport']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.assessments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.assessments>['associateToAssessmentReport']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.assessments>['associateToAssessmentReport']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.assessments>['associateToAssessmentReport']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAssessmentsAssessmentIdAssociateToAssessmentReportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .assessments(params)
        .associateToAssessmentReport.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAssessmentsAssessmentIdAssociateToAssessmentReport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.assessments>['associateToAssessmentReport']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.assessments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.assessments>['associateToAssessmentReport']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.assessments>['associateToAssessmentReport']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.assessments>['associateToAssessmentReport']['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPutAssessmentsAssessmentIdAssociateToAssessmentReportMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutAssessmentsAssessmentIdBatchAssociateToAssessmentReportMutationKey() {
  return [
    'assessments',
    '/assessments/{assessmentId}/batchAssociateToAssessmentReport',
    'PUT',
  ] as const
}

export function getPutAssessmentsAssessmentIdBatchAssociateToAssessmentReportMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.assessments>['batchAssociateToAssessmentReport']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.assessments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.assessments>['batchAssociateToAssessmentReport']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.assessments>['batchAssociateToAssessmentReport']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.assessments>['batchAssociateToAssessmentReport']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAssessmentsAssessmentIdBatchAssociateToAssessmentReportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .assessments(params)
        .batchAssociateToAssessmentReport.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAssessmentsAssessmentIdBatchAssociateToAssessmentReport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.assessments>['batchAssociateToAssessmentReport']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.assessments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.assessments>['batchAssociateToAssessmentReport']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.assessments>['batchAssociateToAssessmentReport']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.assessments>['batchAssociateToAssessmentReport']['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPutAssessmentsAssessmentIdBatchAssociateToAssessmentReportMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutAssessmentsAssessmentIdDelegationsMutationKey() {
  return ['assessments', '/assessments/{assessmentId}/delegations', 'PUT'] as const
}

export function getPutAssessmentsAssessmentIdDelegationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessments>['delegations']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.assessments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.assessments>['delegations']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.assessments>['delegations']['put']>[0]
      options?: Parameters<ReturnType<typeof client.assessments>['delegations']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAssessmentsAssessmentIdDelegationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assessments(params).delegations.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAssessmentsAssessmentIdDelegations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessments>['delegations']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.assessments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assessments>['delegations']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.assessments>['delegations']['put']>[0]
            options?: Parameters<ReturnType<typeof client.assessments>['delegations']['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAssessmentsAssessmentIdDelegationsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAssessmentsAssessmentIdDelegationsMutationKey() {
  return ['assessments', '/assessments/{assessmentId}/delegations', 'POST'] as const
}

export function getPostAssessmentsAssessmentIdDelegationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessments>['delegations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.assessments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.assessments>['delegations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.assessments>['delegations']['post']>[0]
      options?: Parameters<ReturnType<typeof client.assessments>['delegations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssessmentsAssessmentIdDelegationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assessments(params).delegations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAssessmentsAssessmentIdDelegations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessments>['delegations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.assessments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assessments>['delegations']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.assessments>['delegations']['post']>[0]
            options?: Parameters<ReturnType<typeof client.assessments>['delegations']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAssessmentsAssessmentIdDelegationsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutAssessmentsAssessmentIdBatchDisassociateFromAssessmentReportMutationKey() {
  return [
    'assessments',
    '/assessments/{assessmentId}/batchDisassociateFromAssessmentReport',
    'PUT',
  ] as const
}

export function getPutAssessmentsAssessmentIdBatchDisassociateFromAssessmentReportMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.assessments>['batchDisassociateFromAssessmentReport']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.assessments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.assessments>['batchDisassociateFromAssessmentReport']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.assessments>['batchDisassociateFromAssessmentReport']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.assessments>['batchDisassociateFromAssessmentReport']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAssessmentsAssessmentIdBatchDisassociateFromAssessmentReportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .assessments(params)
        .batchDisassociateFromAssessmentReport.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAssessmentsAssessmentIdBatchDisassociateFromAssessmentReport<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.assessments>['batchDisassociateFromAssessmentReport']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.assessments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.assessments
                >['batchDisassociateFromAssessmentReport']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.assessments>['batchDisassociateFromAssessmentReport']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.assessments>['batchDisassociateFromAssessmentReport']['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPutAssessmentsAssessmentIdBatchDisassociateFromAssessmentReportMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAssessmentsAssessmentIdControlSetsControlSetIdControlsControlIdEvidenceMutationKey() {
  return [
    'assessments',
    '/assessments/{assessmentId}/controlSets/{controlSetId}/controls/{controlId}/evidence',
    'POST',
  ] as const
}

export function getPostAssessmentsAssessmentIdControlSetsControlSetIdControlsControlIdEvidenceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']
        >['evidence']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.assessments>[0],
  params2: Parameters<ReturnType<typeof client.assessments>['controlSets']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']
          >['evidence']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']
        >['evidence']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']
        >['evidence']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostAssessmentsAssessmentIdControlSetsControlSetIdControlsControlIdEvidenceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .assessments(params)
        .controlSets(params2)
        .controls(params3)
        .evidence.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAssessmentsAssessmentIdControlSetsControlSetIdControlsControlIdEvidence<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']
        >['evidence']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.assessments>[0],
  params2: () => Parameters<ReturnType<typeof client.assessments>['controlSets']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']
                >['evidence']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']
              >['evidence']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']
              >['evidence']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostAssessmentsAssessmentIdControlSetsControlSetIdControlsControlIdEvidenceMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAssessmentsQueryKey(options?: Parameters<typeof client.assessments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['assessments', '/assessments', keyArgs] as const
}

export function getAssessmentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.assessments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.assessments.get>>['error'], null>,
>(options?: Parameters<typeof client.assessments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.assessments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAssessmentsQueryKey>
  >({
    queryKey: getAssessmentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.assessments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAssessments<
  TData = Extract<Awaited<ReturnType<typeof client.assessments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.assessments.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.assessments.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAssessmentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.assessments.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAssessmentsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostAssessmentsMutationKey() {
  return ['assessments', '/assessments', 'POST'] as const
}

export function getPostAssessmentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.assessments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.assessments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.assessments.post>[0]
      options?: Parameters<typeof client.assessments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssessmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assessments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAssessments<
  TError = Exclude<Awaited<ReturnType<typeof client.assessments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.assessments.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.assessments.post>[0]
            options?: Parameters<typeof client.assessments.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAssessmentsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAssessmentFrameworksMutationKey() {
  return ['assessmentFrameworks', '/assessmentFrameworks', 'POST'] as const
}

export function getPostAssessmentFrameworksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.assessmentFrameworks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.assessmentFrameworks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.assessmentFrameworks.post>[0]
      options?: Parameters<typeof client.assessmentFrameworks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssessmentFrameworksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assessmentFrameworks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAssessmentFrameworks<
  TError = Exclude<Awaited<ReturnType<typeof client.assessmentFrameworks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.assessmentFrameworks.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.assessmentFrameworks.post>[0]
            options?: Parameters<typeof client.assessmentFrameworks.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAssessmentFrameworksMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAssessmentsAssessmentIdReportsMutationKey() {
  return ['assessments', '/assessments/{assessmentId}/reports', 'POST'] as const
}

export function getPostAssessmentsAssessmentIdReportsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessments>['reports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.assessments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.assessments>['reports']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.assessments>['reports']['post']>[0]
      options?: Parameters<ReturnType<typeof client.assessments>['reports']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssessmentsAssessmentIdReportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assessments(params).reports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAssessmentsAssessmentIdReports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessments>['reports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.assessments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assessments>['reports']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.assessments>['reports']['post']>[0]
            options?: Parameters<ReturnType<typeof client.assessments>['reports']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAssessmentsAssessmentIdReportsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostControlsMutationKey() {
  return ['controls', '/controls', 'POST'] as const
}

export function getPostControlsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.controls.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.controls.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.controls.post>[0]
      options?: Parameters<typeof client.controls.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostControlsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.controls.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostControls<
  TError = Exclude<Awaited<ReturnType<typeof client.controls.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.controls.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.controls.post>[0]
            options?: Parameters<typeof client.controls.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostControlsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAssessmentsAssessmentIdQueryKey(
  params: Parameters<typeof client.assessments>[0],
) {
  return ['assessments', '/assessments/{assessmentId}', params] as const
}

export function getAssessmentsAssessmentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assessments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assessments>[0],
  options?: Parameters<ReturnType<typeof client.assessments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.assessments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAssessmentsAssessmentIdQueryKey>
  >({
    queryKey: getAssessmentsAssessmentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .assessments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAssessmentsAssessmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assessments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessments>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.assessments>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assessments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAssessmentsAssessmentIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assessments>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAssessmentsAssessmentIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutAssessmentsAssessmentIdMutationKey() {
  return ['assessments', '/assessments/{assessmentId}', 'PUT'] as const
}

export function getPutAssessmentsAssessmentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessments>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.assessments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.assessments>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.assessments>['put']>[0]
      options?: Parameters<ReturnType<typeof client.assessments>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAssessmentsAssessmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assessments(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAssessmentsAssessmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessments>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.assessments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assessments>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.assessments>['put']>[0]
            options?: Parameters<ReturnType<typeof client.assessments>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAssessmentsAssessmentIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteAssessmentsAssessmentIdMutationKey() {
  return ['assessments', '/assessments/{assessmentId}', 'DELETE'] as const
}

export function getDeleteAssessmentsAssessmentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.assessments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.assessments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.assessments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.assessments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAssessmentsAssessmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assessments(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAssessmentsAssessmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.assessments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assessments>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.assessments>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.assessments>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAssessmentsAssessmentIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAssessmentFrameworksFrameworkIdQueryKey(
  params: Parameters<typeof client.assessmentFrameworks>[0],
) {
  return ['assessmentFrameworks', '/assessmentFrameworks/{frameworkId}', params] as const
}

export function getAssessmentFrameworksFrameworkIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assessmentFrameworks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessmentFrameworks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assessmentFrameworks>[0],
  options?: Parameters<ReturnType<typeof client.assessmentFrameworks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.assessmentFrameworks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAssessmentFrameworksFrameworkIdQueryKey>
  >({
    queryKey: getAssessmentFrameworksFrameworkIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .assessmentFrameworks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAssessmentFrameworksFrameworkId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assessmentFrameworks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessmentFrameworks>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.assessmentFrameworks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assessmentFrameworks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAssessmentFrameworksFrameworkIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assessmentFrameworks>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAssessmentFrameworksFrameworkIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutAssessmentFrameworksFrameworkIdMutationKey() {
  return ['assessmentFrameworks', '/assessmentFrameworks/{frameworkId}', 'PUT'] as const
}

export function getPutAssessmentFrameworksFrameworkIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessmentFrameworks>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.assessmentFrameworks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.assessmentFrameworks>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.assessmentFrameworks>['put']>[0]
      options?: Parameters<ReturnType<typeof client.assessmentFrameworks>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAssessmentFrameworksFrameworkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assessmentFrameworks(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAssessmentFrameworksFrameworkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessmentFrameworks>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.assessmentFrameworks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assessmentFrameworks>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.assessmentFrameworks>['put']>[0]
            options?: Parameters<ReturnType<typeof client.assessmentFrameworks>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAssessmentFrameworksFrameworkIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteAssessmentFrameworksFrameworkIdMutationKey() {
  return ['assessmentFrameworks', '/assessmentFrameworks/{frameworkId}', 'DELETE'] as const
}

export function getDeleteAssessmentFrameworksFrameworkIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessmentFrameworks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.assessmentFrameworks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.assessmentFrameworks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.assessmentFrameworks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.assessmentFrameworks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAssessmentFrameworksFrameworkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assessmentFrameworks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAssessmentFrameworksFrameworkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessmentFrameworks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.assessmentFrameworks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assessmentFrameworks>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.assessmentFrameworks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.assessmentFrameworks>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAssessmentFrameworksFrameworkIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteAssessmentsAssessmentIdReportsAssessmentReportIdMutationKey() {
  return [
    'assessments',
    '/assessments/{assessmentId}/reports/{assessmentReportId}',
    'DELETE',
  ] as const
}

export function getDeleteAssessmentsAssessmentIdReportsAssessmentReportIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.assessments>['reports']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.assessments>[0],
  params2: Parameters<ReturnType<typeof client.assessments>['reports']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.assessments>['reports']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.assessments>['reports']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.assessments>['reports']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAssessmentsAssessmentIdReportsAssessmentReportIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .assessments(params)
        .reports(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAssessmentsAssessmentIdReportsAssessmentReportId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.assessments>['reports']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.assessments>[0],
  params2: () => Parameters<ReturnType<typeof client.assessments>['reports']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.assessments>['reports']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.assessments>['reports']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.assessments>['reports']>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteAssessmentsAssessmentIdReportsAssessmentReportIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getControlsControlIdQueryKey(params: Parameters<typeof client.controls>[0]) {
  return ['controls', '/controls/{controlId}', params] as const
}

export function getControlsControlIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.controls>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.controls>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.controls>[0],
  options?: Parameters<ReturnType<typeof client.controls>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.controls>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getControlsControlIdQueryKey>
  >({
    queryKey: getControlsControlIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .controls(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createControlsControlId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.controls>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.controls>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.controls>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.controls>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getControlsControlIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.controls>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getControlsControlIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutControlsControlIdMutationKey() {
  return ['controls', '/controls/{controlId}', 'PUT'] as const
}

export function getPutControlsControlIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.controls>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.controls>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.controls>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.controls>['put']>[0]
      options?: Parameters<ReturnType<typeof client.controls>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutControlsControlIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.controls(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutControlsControlId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.controls>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.controls>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.controls>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.controls>['put']>[0]
            options?: Parameters<ReturnType<typeof client.controls>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutControlsControlIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteControlsControlIdMutationKey() {
  return ['controls', '/controls/{controlId}', 'DELETE'] as const
}

export function getDeleteControlsControlIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.controls>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.controls>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.controls>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.controls>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.controls>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteControlsControlIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.controls(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteControlsControlId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.controls>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.controls>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.controls>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.controls>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.controls>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteControlsControlIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAccountDeregisterAccountMutationKey() {
  return ['account', '/account/deregisterAccount', 'POST'] as const
}

export function getPostAccountDeregisterAccountMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.deregisterAccount.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.account.deregisterAccount.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.account.deregisterAccount.post>[0]
      options?: Parameters<typeof client.account.deregisterAccount.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountDeregisterAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.deregisterAccount.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAccountDeregisterAccount<
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.deregisterAccount.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.account.deregisterAccount.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.account.deregisterAccount.post>[0]
            options?: Parameters<typeof client.account.deregisterAccount.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountDeregisterAccountMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAccountDeregisterOrganizationAdminAccountMutationKey() {
  return ['account', '/account/deregisterOrganizationAdminAccount', 'POST'] as const
}

export function getPostAccountDeregisterOrganizationAdminAccountMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.deregisterOrganizationAdminAccount.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.account.deregisterOrganizationAdminAccount.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.account.deregisterOrganizationAdminAccount.post>[0]
      options?: Parameters<typeof client.account.deregisterOrganizationAdminAccount.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountDeregisterOrganizationAdminAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.deregisterOrganizationAdminAccount.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostAccountDeregisterOrganizationAdminAccount<
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.deregisterOrganizationAdminAccount.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.account.deregisterOrganizationAdminAccount.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.account.deregisterOrganizationAdminAccount.post>[0]
            options?: Parameters<typeof client.account.deregisterOrganizationAdminAccount.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountDeregisterOrganizationAdminAccountMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutAssessmentsAssessmentIdDisassociateFromAssessmentReportMutationKey() {
  return [
    'assessments',
    '/assessments/{assessmentId}/disassociateFromAssessmentReport',
    'PUT',
  ] as const
}

export function getPutAssessmentsAssessmentIdDisassociateFromAssessmentReportMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.assessments>['disassociateFromAssessmentReport']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.assessments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.assessments>['disassociateFromAssessmentReport']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.assessments>['disassociateFromAssessmentReport']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.assessments>['disassociateFromAssessmentReport']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAssessmentsAssessmentIdDisassociateFromAssessmentReportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .assessments(params)
        .disassociateFromAssessmentReport.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAssessmentsAssessmentIdDisassociateFromAssessmentReport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.assessments>['disassociateFromAssessmentReport']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.assessments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.assessments>['disassociateFromAssessmentReport']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.assessments>['disassociateFromAssessmentReport']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.assessments>['disassociateFromAssessmentReport']['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPutAssessmentsAssessmentIdDisassociateFromAssessmentReportMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAccountStatusQueryKey() {
  return ['account', '/account/status'] as const
}

export function getAccountStatusQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.account.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.status.get>>['error'], null>,
>(options?: Parameters<typeof client.account.status.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.account.status.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountStatusQueryKey>
  >({
    queryKey: getAccountStatusQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAccountStatus<
  TData = Extract<Awaited<ReturnType<typeof client.account.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.status.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.account.status.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAccountStatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.status.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAccountStatusQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAssessmentsAssessmentIdReportsAssessmentReportIdUrlQueryKey(
  params: Parameters<typeof client.assessments>[0],
  params2: Parameters<ReturnType<typeof client.assessments>['reports']>[0],
) {
  return [
    'assessments',
    '/assessments/{assessmentId}/reports/{assessmentReportId}/url',
    params,
    params2,
  ] as const
}

export function getAssessmentsAssessmentIdReportsAssessmentReportIdUrlQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.assessments>['reports']>['url']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.assessments>['reports']>['url']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.assessments>[0],
  params2: Parameters<ReturnType<typeof client.assessments>['reports']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.assessments>['reports']>['url']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.assessments>['reports']>['url']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAssessmentsAssessmentIdReportsAssessmentReportIdUrlQueryKey>
  >({
    queryKey: getAssessmentsAssessmentIdReportsAssessmentReportIdUrlQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .assessments(params)
        .reports(params2)
        .url.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAssessmentsAssessmentIdReportsAssessmentReportIdUrl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.assessments>['reports']>['url']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.assessments>['reports']>['url']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.assessments>[0],
  params2: () => Parameters<ReturnType<typeof client.assessments>['reports']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.assessments>['reports']>['url']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAssessmentsAssessmentIdReportsAssessmentReportIdUrlQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.assessments>['reports']>['url']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAssessmentsAssessmentIdReportsAssessmentReportIdUrlQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getAssessmentsAssessmentIdChangelogsQueryKey(
  params: Parameters<typeof client.assessments>[0],
  options?: Parameters<ReturnType<typeof client.assessments>['changelogs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['assessments', '/assessments/{assessmentId}/changelogs', params, keyArgs] as const
}

export function getAssessmentsAssessmentIdChangelogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assessments>['changelogs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessments>['changelogs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assessments>[0],
  options?: Parameters<ReturnType<typeof client.assessments>['changelogs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.assessments>['changelogs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAssessmentsAssessmentIdChangelogsQueryKey>
  >({
    queryKey: getAssessmentsAssessmentIdChangelogsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .assessments(params)
        .changelogs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAssessmentsAssessmentIdChangelogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assessments>['changelogs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessments>['changelogs']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.assessments>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assessments>['changelogs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAssessmentsAssessmentIdChangelogsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assessments>['changelogs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAssessmentsAssessmentIdChangelogsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDelegationsQueryKey(options?: Parameters<typeof client.delegations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['delegations', '/delegations', keyArgs] as const
}

export function getDelegationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.delegations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.delegations.get>>['error'], null>,
>(options?: Parameters<typeof client.delegations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.delegations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDelegationsQueryKey>
  >({
    queryKey: getDelegationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.delegations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDelegations<
  TData = Extract<Awaited<ReturnType<typeof client.delegations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.delegations.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.delegations.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDelegationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.delegations.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDelegationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdEvidenceEvidenceIdQueryKey(
  params: Parameters<typeof client.assessments>[0],
  params2: Parameters<ReturnType<typeof client.assessments>['controlSets']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
    >['evidence']
  >[0],
) {
  return [
    'assessments',
    '/assessments/{assessmentId}/controlSets/{controlSetId}/evidenceFolders/{evidenceFolderId}/evidence/{evidenceId}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdEvidenceEvidenceIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
          >['evidence']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
          >['evidence']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.assessments>[0],
  params2: Parameters<ReturnType<typeof client.assessments>['controlSets']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
    >['evidence']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
      >['evidence']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
            >['evidence']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdEvidenceEvidenceIdQueryKey
    >
  >({
    queryKey:
      getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdEvidenceEvidenceIdQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .assessments(params)
        .controlSets(params2)
        .evidenceFolders(params3)
        .evidence(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdEvidenceEvidenceId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
          >['evidence']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
          >['evidence']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.assessments>[0],
  params2: () => Parameters<ReturnType<typeof client.assessments>['controlSets']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
  >[0],
  params4: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
    >['evidence']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<typeof client.assessments>['controlSets']
                    >['evidenceFolders']
                  >['evidence']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdEvidenceEvidenceIdQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
        >['evidence']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdEvidenceEvidenceIdQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), params4(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdEvidenceQueryKey(
  params: Parameters<typeof client.assessments>[0],
  params2: Parameters<ReturnType<typeof client.assessments>['controlSets']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
    >['evidence']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'assessments',
    '/assessments/{assessmentId}/controlSets/{controlSetId}/evidenceFolders/{evidenceFolderId}/evidence',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdEvidenceQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
        >['evidence']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
        >['evidence']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.assessments>[0],
  params2: Parameters<ReturnType<typeof client.assessments>['controlSets']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
    >['evidence']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
          >['evidence']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdEvidenceQueryKey
    >
  >({
    queryKey:
      getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdEvidenceQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .assessments(params)
        .controlSets(params2)
        .evidenceFolders(params3)
        .evidence.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdEvidence<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
        >['evidence']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
        >['evidence']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.assessments>[0],
  params2: () => Parameters<ReturnType<typeof client.assessments>['controlSets']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.assessments>['controlSets']
                  >['evidenceFolders']
                >['evidence']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdEvidenceQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
      >['evidence']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdEvidenceQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdQueryKey(
  params: Parameters<typeof client.assessments>[0],
  params2: Parameters<ReturnType<typeof client.assessments>['controlSets']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
  >[0],
) {
  return [
    'assessments',
    '/assessments/{assessmentId}/controlSets/{controlSetId}/evidenceFolders/{evidenceFolderId}',
    params,
    params2,
    params3,
  ] as const
}

export function getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.assessments>[0],
  params2: Parameters<ReturnType<typeof client.assessments>['controlSets']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdQueryKey
    >
  >({
    queryKey:
      getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .assessments(params)
        .controlSets(params2)
        .evidenceFolders(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.assessments>[0],
  params2: () => Parameters<ReturnType<typeof client.assessments>['controlSets']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.assessments>['controlSets']
                  >['evidenceFolders']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAssessmentsAssessmentIdEvidenceFoldersQueryKey(
  params: Parameters<typeof client.assessments>[0],
  options?: Parameters<ReturnType<typeof client.assessments>['evidenceFolders']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['assessments', '/assessments/{assessmentId}/evidenceFolders', params, keyArgs] as const
}

export function getAssessmentsAssessmentIdEvidenceFoldersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assessments>['evidenceFolders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessments>['evidenceFolders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assessments>[0],
  options?: Parameters<ReturnType<typeof client.assessments>['evidenceFolders']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.assessments>['evidenceFolders']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAssessmentsAssessmentIdEvidenceFoldersQueryKey>
  >({
    queryKey: getAssessmentsAssessmentIdEvidenceFoldersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .assessments(params)
        .evidenceFolders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAssessmentsAssessmentIdEvidenceFolders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assessments>['evidenceFolders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessments>['evidenceFolders']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.assessments>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assessments>['evidenceFolders']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAssessmentsAssessmentIdEvidenceFoldersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assessments>['evidenceFolders']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAssessmentsAssessmentIdEvidenceFoldersQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getAssessmentsAssessmentIdEvidenceFoldersByAssessmentControlControlSetIdControlIdQueryKey(
  params: Parameters<typeof client.assessments>[0],
  params2: Parameters<
    ReturnType<typeof client.assessments>['evidenceFolders-by-assessment-control']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.assessments>['evidenceFolders-by-assessment-control']>
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.assessments>['evidenceFolders-by-assessment-control']>
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'assessments',
    '/assessments/{assessmentId}/evidenceFolders-by-assessment-control/{controlSetId}/{controlId}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getAssessmentsAssessmentIdEvidenceFoldersByAssessmentControlControlSetIdControlIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.assessments>['evidenceFolders-by-assessment-control']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.assessments>['evidenceFolders-by-assessment-control']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.assessments>[0],
  params2: Parameters<
    ReturnType<typeof client.assessments>['evidenceFolders-by-assessment-control']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.assessments>['evidenceFolders-by-assessment-control']>
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.assessments>['evidenceFolders-by-assessment-control']>
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.assessments>['evidenceFolders-by-assessment-control']
            >
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getAssessmentsAssessmentIdEvidenceFoldersByAssessmentControlControlSetIdControlIdQueryKey
    >
  >({
    queryKey:
      getAssessmentsAssessmentIdEvidenceFoldersByAssessmentControlControlSetIdControlIdQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .assessments(params)
        ['evidenceFolders-by-assessment-control'](params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAssessmentsAssessmentIdEvidenceFoldersByAssessmentControlControlSetIdControlId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.assessments>['evidenceFolders-by-assessment-control']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.assessments>['evidenceFolders-by-assessment-control']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.assessments>[0],
  params2: () => Parameters<
    ReturnType<typeof client.assessments>['evidenceFolders-by-assessment-control']
  >[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.assessments>['evidenceFolders-by-assessment-control']>
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.assessments>['evidenceFolders-by-assessment-control']
                  >
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getAssessmentsAssessmentIdEvidenceFoldersByAssessmentControlControlSetIdControlIdQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.assessments>['evidenceFolders-by-assessment-control']>
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAssessmentsAssessmentIdEvidenceFoldersByAssessmentControlControlSetIdControlIdQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getInsightsQueryKey() {
  return ['insights', '/insights'] as const
}

export function getInsightsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.insights.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.insights.get>>['error'], null>,
>(options?: Parameters<typeof client.insights.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.insights.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInsightsQueryKey>
  >({
    queryKey: getInsightsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.insights.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createInsights<
  TData = Extract<Awaited<ReturnType<typeof client.insights.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.insights.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.insights.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getInsightsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.insights.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getInsightsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getInsightsAssessmentsAssessmentIdQueryKey(
  params: Parameters<typeof client.insights.assessments>[0],
) {
  return ['insights', '/insights/assessments/{assessmentId}', params] as const
}

export function getInsightsAssessmentsAssessmentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.insights.assessments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.insights.assessments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.insights.assessments>[0],
  options?: Parameters<ReturnType<typeof client.insights.assessments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.insights.assessments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInsightsAssessmentsAssessmentIdQueryKey>
  >({
    queryKey: getInsightsAssessmentsAssessmentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.insights
        .assessments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInsightsAssessmentsAssessmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.insights.assessments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.insights.assessments>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.insights.assessments>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.insights.assessments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInsightsAssessmentsAssessmentIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.insights.assessments>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getInsightsAssessmentsAssessmentIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAccountOrganizationAdminAccountQueryKey() {
  return ['account', '/account/organizationAdminAccount'] as const
}

export function getAccountOrganizationAdminAccountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.organizationAdminAccount.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.organizationAdminAccount.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.account.organizationAdminAccount.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.account.organizationAdminAccount.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountOrganizationAdminAccountQueryKey>
  >({
    queryKey: getAccountOrganizationAdminAccountQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.organizationAdminAccount.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAccountOrganizationAdminAccount<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.organizationAdminAccount.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.organizationAdminAccount.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.account.organizationAdminAccount.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountOrganizationAdminAccountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.organizationAdminAccount.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountOrganizationAdminAccountQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getServicesQueryKey() {
  return ['services', '/services'] as const
}

export function getServicesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.services.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.services.get>>['error'], null>,
>(options?: Parameters<typeof client.services.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.services.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getServicesQueryKey>
  >({
    queryKey: getServicesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.services.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createServices<
  TData = Extract<Awaited<ReturnType<typeof client.services.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.services.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.services.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getServicesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.services.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getServicesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSettingsAttributeQueryKey(params: Parameters<typeof client.settings>[0]) {
  return ['settings', '/settings/{attribute}', params] as const
}

export function getSettingsAttributeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.settings>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.settings>[0],
  options?: Parameters<ReturnType<typeof client.settings>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.settings>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsAttributeQueryKey>
  >({
    queryKey: getSettingsAttributeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .settings(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSettingsAttribute<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.settings>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.settings>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.settings>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSettingsAttributeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.settings>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSettingsAttributeQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getInsightsControlsByAssessmentControlDomainIdAssessmentIdQueryKey(
  options: Parameters<
    (typeof client.insights)['controls-by-assessment#controlDomainId&assessmentId']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'insights',
    '/insights/controls-by-assessment#controlDomainId&assessmentId',
    keyArgs,
  ] as const
}

export function getInsightsControlsByAssessmentControlDomainIdAssessmentIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.insights)['controls-by-assessment#controlDomainId&assessmentId']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.insights)['controls-by-assessment#controlDomainId&assessmentId']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.insights)['controls-by-assessment#controlDomainId&assessmentId']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.insights)['controls-by-assessment#controlDomainId&assessmentId']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInsightsControlsByAssessmentControlDomainIdAssessmentIdQueryKey>
  >({
    queryKey: getInsightsControlsByAssessmentControlDomainIdAssessmentIdQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.insights[
        'controls-by-assessment#controlDomainId&assessmentId'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInsightsControlsByAssessmentControlDomainIdAssessmentId<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.insights)['controls-by-assessment#controlDomainId&assessmentId']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.insights)['controls-by-assessment#controlDomainId&assessmentId']['get']
      >
    >['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.insights)['controls-by-assessment#controlDomainId&assessmentId']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInsightsControlsByAssessmentControlDomainIdAssessmentIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.insights)['controls-by-assessment#controlDomainId&assessmentId']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getInsightsControlsByAssessmentControlDomainIdAssessmentIdQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getAssessmentFrameworkShareRequestsRequestTypeQueryKey(
  options: Parameters<(typeof client)['assessmentFrameworkShareRequests#requestType']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'assessmentFrameworkShareRequests#requestType',
    '/assessmentFrameworkShareRequests#requestType',
    keyArgs,
  ] as const
}

export function getAssessmentFrameworkShareRequestsRequestTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['assessmentFrameworkShareRequests#requestType']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['assessmentFrameworkShareRequests#requestType']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['assessmentFrameworkShareRequests#requestType']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['assessmentFrameworkShareRequests#requestType']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAssessmentFrameworkShareRequestsRequestTypeQueryKey>
  >({
    queryKey: getAssessmentFrameworkShareRequestsRequestTypeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['assessmentFrameworkShareRequests#requestType'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAssessmentFrameworkShareRequestsRequestType<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['assessmentFrameworkShareRequests#requestType']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['assessmentFrameworkShareRequests#requestType']['get']>
    >['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['assessmentFrameworkShareRequests#requestType']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAssessmentFrameworkShareRequestsRequestTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['assessmentFrameworkShareRequests#requestType']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAssessmentFrameworkShareRequestsRequestTypeQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAssessmentFrameworksFrameworkTypeQueryKey(
  options: Parameters<(typeof client)['assessmentFrameworks#frameworkType']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'assessmentFrameworks#frameworkType',
    '/assessmentFrameworks#frameworkType',
    keyArgs,
  ] as const
}

export function getAssessmentFrameworksFrameworkTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['assessmentFrameworks#frameworkType']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['assessmentFrameworks#frameworkType']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['assessmentFrameworks#frameworkType']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['assessmentFrameworks#frameworkType']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAssessmentFrameworksFrameworkTypeQueryKey>
  >({
    queryKey: getAssessmentFrameworksFrameworkTypeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['assessmentFrameworks#frameworkType'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAssessmentFrameworksFrameworkType<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['assessmentFrameworks#frameworkType']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['assessmentFrameworks#frameworkType']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['assessmentFrameworks#frameworkType']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAssessmentFrameworksFrameworkTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['assessmentFrameworks#frameworkType']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAssessmentFrameworksFrameworkTypeQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAssessmentReportsQueryKey(
  options?: Parameters<typeof client.assessmentReports.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['assessmentReports', '/assessmentReports', keyArgs] as const
}

export function getAssessmentReportsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.assessmentReports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.assessmentReports.get>>['error'], null>,
>(options?: Parameters<typeof client.assessmentReports.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.assessmentReports.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAssessmentReportsQueryKey>
  >({
    queryKey: getAssessmentReportsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.assessmentReports.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAssessmentReports<
  TData = Extract<
    Awaited<ReturnType<typeof client.assessmentReports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.assessmentReports.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.assessmentReports.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAssessmentReportsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.assessmentReports.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAssessmentReportsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getInsightsControlDomainsQueryKey(
  options?: Parameters<(typeof client.insights)['control-domains']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['insights', '/insights/control-domains', keyArgs] as const
}

export function getInsightsControlDomainsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.insights)['control-domains']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.insights)['control-domains']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.insights)['control-domains']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.insights)['control-domains']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInsightsControlDomainsQueryKey>
  >({
    queryKey: getInsightsControlDomainsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.insights['control-domains'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createInsightsControlDomains<
  TData = Extract<
    Awaited<ReturnType<(typeof client.insights)['control-domains']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.insights)['control-domains']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.insights)['control-domains']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInsightsControlDomainsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.insights)['control-domains']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getInsightsControlDomainsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getInsightsControlDomainsByAssessmentAssessmentIdQueryKey(
  options: Parameters<
    (typeof client.insights)['control-domains-by-assessment#assessmentId']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['insights', '/insights/control-domains-by-assessment#assessmentId', keyArgs] as const
}

export function getInsightsControlDomainsByAssessmentAssessmentIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.insights)['control-domains-by-assessment#assessmentId']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.insights)['control-domains-by-assessment#assessmentId']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.insights)['control-domains-by-assessment#assessmentId']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.insights)['control-domains-by-assessment#assessmentId']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInsightsControlDomainsByAssessmentAssessmentIdQueryKey>
  >({
    queryKey: getInsightsControlDomainsByAssessmentAssessmentIdQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.insights[
        'control-domains-by-assessment#assessmentId'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInsightsControlDomainsByAssessmentAssessmentId<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.insights)['control-domains-by-assessment#assessmentId']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.insights)['control-domains-by-assessment#assessmentId']['get']>
    >['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.insights)['control-domains-by-assessment#assessmentId']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInsightsControlDomainsByAssessmentAssessmentIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.insights)['control-domains-by-assessment#assessmentId']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getInsightsControlDomainsByAssessmentAssessmentIdQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getInsightsControlsControlDomainIdQueryKey(
  options: Parameters<(typeof client.insights)['controls#controlDomainId']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['insights', '/insights/controls#controlDomainId', keyArgs] as const
}

export function getInsightsControlsControlDomainIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.insights)['controls#controlDomainId']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.insights)['controls#controlDomainId']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.insights)['controls#controlDomainId']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.insights)['controls#controlDomainId']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInsightsControlsControlDomainIdQueryKey>
  >({
    queryKey: getInsightsControlsControlDomainIdQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.insights['controls#controlDomainId'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createInsightsControlsControlDomainId<
  TData = Extract<
    Awaited<ReturnType<(typeof client.insights)['controls#controlDomainId']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.insights)['controls#controlDomainId']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.insights)['controls#controlDomainId']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInsightsControlsControlDomainIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.insights)['controls#controlDomainId']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getInsightsControlsControlDomainIdQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getControlsControlTypeQueryKey(
  options: Parameters<(typeof client)['controls#controlType']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['controls#controlType', '/controls#controlType', keyArgs] as const
}

export function getControlsControlTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['controls#controlType']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['controls#controlType']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['controls#controlType']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['controls#controlType']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getControlsControlTypeQueryKey>
  >({
    queryKey: getControlsControlTypeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['controls#controlType'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createControlsControlType<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['controls#controlType']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['controls#controlType']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['controls#controlType']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getControlsControlTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['controls#controlType']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getControlsControlTypeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDataSourceKeywordsSourceQueryKey(
  options: Parameters<(typeof client)['dataSourceKeywords#source']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dataSourceKeywords#source', '/dataSourceKeywords#source', keyArgs] as const
}

export function getDataSourceKeywordsSourceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['dataSourceKeywords#source']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dataSourceKeywords#source']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['dataSourceKeywords#source']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['dataSourceKeywords#source']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDataSourceKeywordsSourceQueryKey>
  >({
    queryKey: getDataSourceKeywordsSourceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dataSourceKeywords#source'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDataSourceKeywordsSource<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['dataSourceKeywords#source']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dataSourceKeywords#source']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['dataSourceKeywords#source']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDataSourceKeywordsSourceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['dataSourceKeywords#source']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getDataSourceKeywordsSourceQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getNotificationsQueryKey(options?: Parameters<typeof client.notifications.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notifications', '/notifications', keyArgs] as const
}

export function getNotificationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.get>>['error'], null>,
>(options?: Parameters<typeof client.notifications.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationsQueryKey>
  >({
    queryKey: getNotificationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.notifications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createNotifications<
  TData = Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getNotificationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.notifications.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNotificationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getTagsResourceArnQueryKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{resourceArn}', params] as const
}

export function getTagsResourceArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagsResourceArnQueryKey>
  >({
    queryKey: getTagsResourceArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTagsResourceArnQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTagsResourceArnQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostTagsResourceArnMutationKey() {
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
}

export function getPostTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tags>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tags>['post']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tags>['post']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTagsResourceArnMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAccountRegisterAccountMutationKey() {
  return ['account', '/account/registerAccount', 'POST'] as const
}

export function getPostAccountRegisterAccountMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.registerAccount.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.account.registerAccount.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.account.registerAccount.post>[0]
      options?: Parameters<typeof client.account.registerAccount.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountRegisterAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.registerAccount.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAccountRegisterAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.account.registerAccount.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.account.registerAccount.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.account.registerAccount.post>[0]
            options?: Parameters<typeof client.account.registerAccount.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountRegisterAccountMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAccountRegisterOrganizationAdminAccountMutationKey() {
  return ['account', '/account/registerOrganizationAdminAccount', 'POST'] as const
}

export function getPostAccountRegisterOrganizationAdminAccountMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.registerOrganizationAdminAccount.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.account.registerOrganizationAdminAccount.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.account.registerOrganizationAdminAccount.post>[0]
      options?: Parameters<typeof client.account.registerOrganizationAdminAccount.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountRegisterOrganizationAdminAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.registerOrganizationAdminAccount.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostAccountRegisterOrganizationAdminAccount<
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.registerOrganizationAdminAccount.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.account.registerOrganizationAdminAccount.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.account.registerOrganizationAdminAccount.post>[0]
            options?: Parameters<typeof client.account.registerOrganizationAdminAccount.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountRegisterOrganizationAdminAccountMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAssessmentFrameworksFrameworkIdShareRequestsMutationKey() {
  return [
    'assessmentFrameworks',
    '/assessmentFrameworks/{frameworkId}/shareRequests',
    'POST',
  ] as const
}

export function getPostAssessmentFrameworksFrameworkIdShareRequestsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.assessmentFrameworks>['shareRequests']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.assessmentFrameworks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.assessmentFrameworks>['shareRequests']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.assessmentFrameworks>['shareRequests']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.assessmentFrameworks>['shareRequests']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssessmentFrameworksFrameworkIdShareRequestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .assessmentFrameworks(params)
        .shareRequests.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAssessmentFrameworksFrameworkIdShareRequests<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.assessmentFrameworks>['shareRequests']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.assessmentFrameworks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.assessmentFrameworks>['shareRequests']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.assessmentFrameworks>['shareRequests']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.assessmentFrameworks>['shareRequests']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAssessmentFrameworksFrameworkIdShareRequestsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutAssessmentsAssessmentIdControlSetsControlSetIdControlsControlIdMutationKey() {
  return [
    'assessments',
    '/assessments/{assessmentId}/controlSets/{controlSetId}/controls/{controlId}',
    'PUT',
  ] as const
}

export function getPutAssessmentsAssessmentIdControlSetsControlSetIdControlsControlIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.assessments>[0],
  params2: Parameters<ReturnType<typeof client.assessments>['controlSets']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAssessmentsAssessmentIdControlSetsControlSetIdControlsControlIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .assessments(params)
        .controlSets(params2)
        .controls(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAssessmentsAssessmentIdControlSetsControlSetIdControlsControlId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.assessments>[0],
  params2: () => Parameters<ReturnType<typeof client.assessments>['controlSets']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']
              >['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPutAssessmentsAssessmentIdControlSetsControlSetIdControlsControlIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutAssessmentsAssessmentIdControlSetsControlSetIdStatusMutationKey() {
  return [
    'assessments',
    '/assessments/{assessmentId}/controlSets/{controlSetId}/status',
    'PUT',
  ] as const
}

export function getPutAssessmentsAssessmentIdControlSetsControlSetIdStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.assessments>['controlSets']>['status']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.assessments>[0],
  params2: Parameters<ReturnType<typeof client.assessments>['controlSets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.assessments>['controlSets']>['status']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.assessments>['controlSets']>['status']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.assessments>['controlSets']>['status']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAssessmentsAssessmentIdControlSetsControlSetIdStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .assessments(params)
        .controlSets(params2)
        .status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAssessmentsAssessmentIdControlSetsControlSetIdStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.assessments>['controlSets']>['status']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.assessments>[0],
  params2: () => Parameters<ReturnType<typeof client.assessments>['controlSets']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.assessments>['controlSets']>['status']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.assessments>['controlSets']>['status']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.assessments>['controlSets']>['status']['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPutAssessmentsAssessmentIdControlSetsControlSetIdStatusMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutAssessmentFrameworkShareRequestsRequestIdMutationKey() {
  return [
    'assessmentFrameworkShareRequests',
    '/assessmentFrameworkShareRequests/{requestId}',
    'PUT',
  ] as const
}

export function getPutAssessmentFrameworkShareRequestsRequestIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessmentFrameworkShareRequests>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.assessmentFrameworkShareRequests>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.assessmentFrameworkShareRequests>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.assessmentFrameworkShareRequests>['put']>[0]
      options?: Parameters<ReturnType<typeof client.assessmentFrameworkShareRequests>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAssessmentFrameworkShareRequestsRequestIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .assessmentFrameworkShareRequests(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAssessmentFrameworkShareRequestsRequestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessmentFrameworkShareRequests>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.assessmentFrameworkShareRequests>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assessmentFrameworkShareRequests>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.assessmentFrameworkShareRequests>['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.assessmentFrameworkShareRequests>['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAssessmentFrameworkShareRequestsRequestIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutAssessmentsAssessmentIdStatusMutationKey() {
  return ['assessments', '/assessments/{assessmentId}/status', 'PUT'] as const
}

export function getPutAssessmentsAssessmentIdStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessments>['status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.assessments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.assessments>['status']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.assessments>['status']['put']>[0]
      options?: Parameters<ReturnType<typeof client.assessments>['status']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAssessmentsAssessmentIdStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assessments(params).status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAssessmentsAssessmentIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessments>['status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.assessments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assessments>['status']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.assessments>['status']['put']>[0]
            options?: Parameters<ReturnType<typeof client.assessments>['status']['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAssessmentsAssessmentIdStatusMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutSettingsMutationKey() {
  return ['settings', '/settings', 'PUT'] as const
}

export function getPutSettingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.settings.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.settings.put>[0]
      options?: Parameters<typeof client.settings.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.settings.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.settings.put>[0]
            options?: Parameters<typeof client.settings.put>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSettingsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAssessmentReportsIntegrityMutationKey() {
  return ['assessmentReports', '/assessmentReports/integrity', 'POST'] as const
}

export function getPostAssessmentReportsIntegrityMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.assessmentReports.integrity.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.assessmentReports.integrity.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.assessmentReports.integrity.post>[0]
      options?: Parameters<typeof client.assessmentReports.integrity.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssessmentReportsIntegrityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assessmentReports.integrity.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAssessmentReportsIntegrity<
  TError = Exclude<
    Awaited<ReturnType<typeof client.assessmentReports.integrity.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.assessmentReports.integrity.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.assessmentReports.integrity.post>[0]
            options?: Parameters<typeof client.assessmentReports.integrity.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAssessmentReportsIntegrityMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
