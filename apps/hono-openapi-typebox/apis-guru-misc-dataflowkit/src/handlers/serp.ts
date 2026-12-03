import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { SerprequestSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const serpHandler = new Hono().post(
  '/serp',
  describeRoute({
    deprecated: false,
    description:
      'To crawl search engine result pages, you can use `/serp` endpoint. SERP collection service extracts a list of organic results, news, images, and more.  Specify configuration parameters, such as country or languages, to customize output SERP data.\nThe following search engines are supported\n\n- google\n- google-image\n- google-news\n- google-shopping\n- bing\n- duckduckgo\n- baidu\n- yandex\n\n\nGenerate ready-to-run code for your favorite language at [https://dataflowkit.com/serp](https://dataflowkit.com/serp)',
    operationId: 'serp',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: [
              {
                description_text:
                  'Dataflow kit visits the web on your behalf, processes Javascript driven pages in the cloud, return rendered HTML, capture screenshot or save as PDF. Dataflow Kit services. Headless Chrome as a service. We automate dynamic web content download using the Headless Chrome browser. ...',
                link_href: 'https://dataflowkit.com/',
                link_text: 'Turn Websites into structured data /Dataflow kit',
              },
              {
                description_text:
                  'Dataflow kit ("DFK") is a Web Scraping framework for Gophers. It extracts data from web pages, following the specified CSS Selectors. You can use it in many ways for data mining, data processing or archiving.',
                link_href: 'https://github.com/slotix/dataflowkit',
                link_text: 'GitHub - slotix/dataflowkit: Extract structured data from ...',
              },
              {
                description_text:
                  "The Department of Health - Abu Dhabi (DoH - Abu Dhabi) leverages the DataFlow Group's specialized Primary Source Verification (PSV) solutions to screen the credentials of professionals working within Abu Dhabi's healthcare sector. As the regulative body of the healthcare sector in Abu Dhabi, DoH - Abu Dhabi ensures excellence for the ...",
                link_href:
                  'https://corp.dataflowgroup.com/verification-services/start-your-verification/healthcare/department-of-health-abu-dhabi/',
                link_text: 'Department of Health - Abu Dhabi - Dataflow Group',
              },
              {
                description_text:
                  "Dataflow Kit was added by slotix in Apr 2020 and the latest update was made in May 2020. The list of alternatives was updated Apr 2020. It's possible to update the information on Dataflow Kit or report it as discontinued, duplicated or spam.",
                link_href: 'https://alternativeto.net/software/dataflow-kit/',
                link_text: 'Dataflow Kit Alternatives and Similar Websites and Apps ...',
              },
              {
                description_text:
                  'Dataflow Kit Reloaded. We are so excited to introduce a new, completely re-implemented Dataflow Kit. In particular, we supplement our legacy custom web scraper with more focused and more understandable web services for our users.',
                link_href: 'https://blog.dataflowkit.com/',
                link_text: 'Dataflow Kit Blog',
              },
              {
                description_text:
                  "The Dubai Health Authority (DHA) leverages the DataFlow Group's specialized Primary Source Verification (PSV) solutions to screen the credentials of professionals working within Dubai's healthcare sector. The DHA is led by a mission to ensure access to health services, maintain and enhance the quality of these services, improve the health ...",
                link_href:
                  'https://corp.dataflowgroup.com/verification-services/start-your-verification/healthcare/dubai-health-authority/',
                link_text: 'Dubai Health Authority - Dataflow Group',
              },
              {
                description_text:
                  'Dataflow Kit Reloaded. We are so excited to introduce a new, completely re-implemented Dataflow Kit. In particular, we supplement our legacy custom web scraper with more focused and more understandable web services for our users.',
                link_href: 'https://blog.dataflowkit.com/reloaded/',
                link_text: 'Dataflow Kit Reloaded.',
              },
              {
                description_text:
                  'The Dataflow Kit API allows embedding free COVID-19 live statistics web widget into sites. Methods provide data for the USA, Spain, or the World. Developers can access live statistics data through the DFK COVID-19 API for free. They can build widgets, mobile apps, or integrate them into other applications.',
                link_href: 'https://www.programmableweb.com/api/dataflow-kit-rest-api-v1',
                link_text: 'Dataflow Kit REST API v1 | ProgrammableWeb',
              },
              {
                description_text:
                  'Description. Dataflow kit is a Scraping framework for Gophers. DFK extracts structured data from web pages, following the specified extractors. It can be used in many ways for data mining, data processing or archiving.',
                link_href: 'https://go.libhunt.com/dataflowkit-alternatives',
                link_text: 'Dataflow kit Alternatives - Go Text Processing | LibHunt',
              },
              {
                description_text:
                  'Point, click and extract. Work on any interactive site Scrape a website behind a login form Extract data from multiple pages. Scrape infinite scrolled pages. Crawl details; Extract and follow lin',
                link_href: 'https://www.startupranking.com/dataflow-kit',
                link_text: 'Dataflow Kit - Fast extraction of structured data from ...',
              },
            ],
            schema: resolver(toStandardSchemaV1(Type.Object({}))),
          },
          'application/x-ndjson': {
            example:
              '{"description_text":"We offer Dataflow kit Proxies service to get around content download restrictions from specific websites or send requests through proxies to obtain country-specific versions of target websites. Just specify the target country from 100+ supported global locations to send your web/ SERPs scraping API requests.","link_href":"https://dataflowkit.com/","link_text":"Turn Websites into structured data /Dataflow kit"}\n{"description_text":"Dataflow kit. Dataflow kit (\\"DFK\\") is a Web Scraping framework for Gophers. It extracts data from web pages, following the specified CSS Selectors.","link_href":"https://github.com/slotix/dataflowkit","link_text":"GitHub - slotix/dataflowkit: Extract structured data from ..."}\n{"description_text":"The Department of Health - Abu Dhabi (DoH - Abu Dhabi) leverages the DataFlow Group\'s specialized Primary Source Verification (PSV) solutions to screen the credentials of professionals working within Abu Dhabi\'s healthcare sector. As the regulative body of the healthcare sector in Abu Dhabi, DoH - Abu Dhabi ensures excellence for the ...","link_href":"https://corp.dataflowgroup.com/verification-services/start-your-verification/healthcare/department-of-health-abu-dhabi/","link_text":"Department of Health - Abu Dhabi - Dataflow Group"}\n{"description_text":"Dataflow Kit Reloaded. We are so excited to introduce a new, completely re-implemented Dataflow Kit. In particular, we supplement our legacy custom web scraper with more focused and more understandable web services for our users.","link_href":"https://blog.dataflowkit.com/","link_text":"Dataflow Kit Blog"}\n{"description_text":"Coronavirus Developer Resource Center. COVID-19 APIs, SDKs, coverage, open source code and other related dev resources »","link_href":"https://www.programmableweb.com/api/dataflow-kit-covid-19-tracking","link_text":"Dataflow Kit COVID-19 Tracking API | ProgrammableWeb"}\n{"description_text":"Dataflow Kit Reloaded. We are so excited to introduce a new, completely re-implemented Dataflow Kit. In particular, we supplement our legacy custom web scraper with more focused and more understandable web services for our users.","link_href":"https://blog.dataflowkit.com/reloaded/","link_text":"Dataflow Kit Reloaded."}\n{"description_text":"The Dubai Health Authority (DHA) leverages the DataFlow Group\'s specialized Primary Source Verification (PSV) solutions to screen the credentials of professionals working within Dubai\'s healthcare sector. The DHA is led by a mission to ensure access to health services, maintain and enhance the quality of these services, improve the health ...","link_href":"https://corp.dataflowgroup.com/verification-services/start-your-verification/healthcare/dubai-health-authority/","link_text":"Dubai Health Authority - Dataflow Group"}\n{"description_text":"Dataflow Kit Extract information from web sites with a visual point-and-click toolkit. Turn websites into useful data. Automate data workflows on the web, process, and transform data at any scale.","link_href":"https://alternativeto.net/software/dataflow-kit/","link_text":"Dataflow Kit Alternatives and Similar Websites and Apps ..."}\n{"description_text":"The Dataflow Kit API allows embedding free COVID-19 live statistics web widget into sites. Developers can access live statistics data through the DFK COVID-19 API for free. They can build widgets, mobile apps, or integrate them into other applications.","link_href":"https://www.programmableweb.com/api/dataflow-kit-0","link_text":"Dataflow Kit API | ProgrammableWeb"}\n{"description_text":"Coronavirus info widgets. Embed free COVID-19 live statistics web widget into your site.","link_href":"https://covid-19.dataflowkit.com/","link_text":"COVID-19 Coronavirus live statistics"}\n',
          },
          'text/csv': {
            example:
              'link_href,link_text,description_text\nhttps://dataflowkit.com/,Turn Websites into structured data /Dataflow kit,"Dataflow kit visits the web on your behalf, processes Javascript driven pages in the cloud, return rendered HTML, capture screenshot or save as PDF. Dataflow Kit services. Headless Chrome as a service. We automate dynamic web content download using the Headless Chrome browser. ..."\nhttps://github.com/slotix/dataflowkit,GitHub - slotix/dataflowkit: Extract structured data from ...,"Dataflow kit (""DFK"") is a Web Scraping framework for Gophers. It extracts data from web pages, following the specified CSS Selectors. You can use it in many ways for data mining, data processing or archiving."\nhttps://corp.dataflowgroup.com/verification-services/start-your-verification/healthcare/department-of-health-abu-dhabi/,Department of Health - Abu Dhabi - Dataflow Group,"The Department of Health - Abu Dhabi (DoH - Abu Dhabi) leverages the DataFlow Group\'s specialized Primary Source Verification (PSV) solutions to screen the credentials of professionals working within Abu Dhabi\'s healthcare sector. As the regulative body of the healthcare sector in Abu Dhabi, DoH - Abu Dhabi ensures excellence for the ..."\nhttps://blog.dataflowkit.com/,Dataflow Kit Blog,"Dataflow Kit Reloaded. We are so excited to introduce a new, completely re-implemented Dataflow Kit. In particular, we supplement our legacy custom web scraper with more focused and more understandable web services for our users."\nhttps://www.programmableweb.com/api/dataflow-kit-covid-19-tracking,Dataflow Kit COVID-19 Tracking API | ProgrammableWeb,"Coronavirus Developer Resource Center. COVID-19 APIs, SDKs, coverage, open source code and other related dev resources »"\nhttps://blog.dataflowkit.com/reloaded/,Dataflow Kit Reloaded.,"Dataflow Kit Reloaded. We are so excited to introduce a new, completely re-implemented Dataflow Kit. In particular, we supplement our legacy custom web scraper with more focused and more understandable web services for our users."\nhttps://corp.dataflowgroup.com/verification-services/start-your-verification/healthcare/dubai-health-authority/,Dubai Health Authority - Dataflow Group,"The Dubai Health Authority (DHA) leverages the DataFlow Group\'s specialized Primary Source Verification (PSV) solutions to screen the credentials of professionals working within Dubai\'s healthcare sector. The DHA is led by a mission to ensure access to health services, maintain and enhance the quality of these services, improve the health ..."\nhttps://alternativeto.net/software/dataflow-kit/,Dataflow Kit Alternatives and Similar Websites and Apps ...,"Popular Alternatives to Dataflow Kit for Web, Windows, Mac, Linux, Software as a Service (SaaS) and more. Explore 25 websites and apps like Dataflow Kit, all suggested and ranked by the AlternativeTo user community."\nhttps://www.programmableweb.com/api/dataflow-kit-0,Dataflow Kit API | ProgrammableWeb,"The Dataflow Kit API allows embedding free COVID-19 live statistics web widget into sites. Developers can access live statistics data through the DFK COVID-19 API for free. They can build widgets, mobile apps, or integrate them into other applications."\nhttps://covid-19.dataflowkit.com/,COVID-19 Coronavirus live statistics,Coronavirus info widgets. Embed free COVID-19 live statistics web widget into your site.\n',
          },
        },
        description:
          'Returns data in the one of the follwing formats - JSON, JSON Lines, CSV, MS Excel, XML',
      },
      '400': {
        content: {
          'text/plain; charset=utf-8': {
            examples: {
              invalidURL: { summary: 'Invalid request URL', value: 'Invalid request URL' },
              noFields: { summary: 'No fields to scrape', value: 'No fields to scrape' },
            },
          },
        },
        description: 'Bad Request. Invalid payload specified.',
      },
      '401': {
        content: {
          'text/plain; charset=utf-8': {
            examples: {
              No_api: { summary: 'No API Key provided', value: 'No API Key provided' },
              invalid: { summary: 'Invalid API key', value: 'Invalid API key' },
            },
          },
        },
        description: 'Unauthorized. `api_key` parameter is missed or incorrect',
      },
      '500': {
        content: {
          'text/plain; charset=utf-8': {
            examples: {
              fetchFailed: { summary: 'Process fetch failed.', value: 'Process fetch failed.' },
              singleProcessFailed: {
                summary: 'Create single process failed',
                value: 'Create single process failed',
              },
            },
          },
        },
        description:
          "Internal Server Error is a very general HTTP status code that means something has gone wrong on the web site's server.",
      },
    },
    summary: 'Collect search results from search engines',
    tags: ['serp'],
  }),
  validator('json', toStandardSchemaV1(SerprequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
